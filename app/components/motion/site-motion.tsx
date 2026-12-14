"use client";

import { useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Elements that tilt and glow under the pointer. Value = max tilt in degrees on a small card (large cards get less). */
const CARDS =
    ".about-highlight, .skills-card, .project-card, .experience-card-content, .contact-info-panel, .contact-form-panel, .project-detail-block";
const BUTTONS =
    ".hero__button, .project-github-link, .project-detail-github, .contact-submit, .footer-btn, .resume-link, .project-back-link";
const MAGNETIC =
    ".hero__button--primary, .project-detail-github, .contact-submit, .footer-btn--primary";
const HEADINGS =
    ".about-heading, .skills-heading, #projects-heading, #experience-heading, #contact-heading, .project-detail-footer h2";
const FADE_UP = [
    ".about-eyebrow",
    ".skills-eyebrow",
    ".projects-eyebrow",
    ".experience-eyebrow",
    ".contact-header-top",
    ".about-copy > *",
    ".about-highlights-header",
    ".skills-intro",
    ".projects-intro",
    ".experience-heading > p",
    ".contact-intro",
    ".skills-footer",
    ".experience-footer",
].join(", ");
const REVEAL_CARDS =
    ".about-highlight, .skills-card, .project-card, .experience-card, .contact-grid > *, .project-detail-block, .project-detail-footer";

const prefersReduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hasTargets = (targets: unknown): boolean => {
    if (!targets) return false;
    if (Array.isArray(targets) || targets instanceof NodeList || targets instanceof HTMLCollection) {
        return targets.length > 0;
    }
    return true;
};

/**
 * One place for the whole site's motion. It finds elements by class name, so the section
 * components stay unchanged. Phones and touch screens get shorter, lighter versions.
 */
export function SiteMotion() {
    const pathname = usePathname();
    const router = useRouter();
    const bar = useRef<HTMLDivElement>(null);

    // Smooth exit before moving to another page (the new page animates itself in: see app/template.tsx)
    useGSAP(() => {
        const onClick = (e: MouseEvent) => {
            if (
                e.defaultPrevented ||
                e.button !== 0 ||
                e.metaKey ||
                e.ctrlKey ||
                e.shiftKey ||
                e.altKey
            )
                return;
            const a = (e.target as Element).closest(
                "a[href]",
            ) as HTMLAnchorElement | null;
            if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
            const url = new URL(a.href, location.href);
            if (
                url.origin !== location.origin ||
                url.pathname === location.pathname ||
                /\.pdf$/i.test(url.pathname)
            )
                return;
            const page = document.getElementById("mo-page");
            if (!page || prefersReduced()) return;
            e.preventDefault();
            e.stopPropagation();
            gsap.to(page, {
                autoAlpha: 0,
                x: -36,
                filter: "blur(8px)",
                duration: 0.4,
                ease: "power2.in",
                onComplete: () => router.push(url.pathname + url.search + url.hash),
            });
        };
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);

    useGSAP(
        () => {
            if (prefersReduced()) return;
            const mm = gsap.matchMedia();

            mm.add(
                {
                    fine: "(hover: hover) and (pointer: fine)",
                    lite: "(max-width: 767px), (pointer: coarse)",
                },
                (ctx) => {
                    const { fine, lite } = ctx.conditions as {
                        fine: boolean;
                        lite: boolean;
                    };
                    const cleanups: Array<() => void> = [];
                    const k = lite ? 0.65 : 1; // shorter motion on phones
                    const dist = lite ? 20 : 34;

                    /* Scroll progress bar */
                    if (bar.current) {
                        gsap.set(bar.current, { scaleX: 0 });
                        gsap.to(bar.current, {
                            scaleX: 1,
                            ease: "none",
                            scrollTrigger: { start: 0, end: "max", scrub: 0.3 }, // "max" = bottom of the page (the <html> is h-full, so it cannot be the trigger)
                        });
                    }

                    /* Headings rise out from behind a line */
                    let stopped = false; // set on cleanup so a late font-ready callback cannot run after a re-run (dev Strict Mode)
                    cleanups.push(() => {
                        stopped = true;
                    });
                    const headings = gsap.utils.toArray<HTMLElement>(HEADINGS);
                    if (headings.length > 0) {
                        document.fonts?.ready.then(() => {
                            if (stopped) return;
                            ctx.add(() =>
                                headings.forEach((h) => {
                                    if (!h.isConnected || !h.textContent?.trim()) return;
                                    SplitText.create(h, {
                                        type: "lines",
                                        mask: "lines",
                                        autoSplit: true,
                                        onSplit: (self) => {
                                            if (!hasTargets(self.lines)) return;
                                            // leave room under each line so descenders (g, y, p) are not clipped by the mask
                                            self.masks?.forEach((m) => {
                                                const el = m as HTMLElement;
                                                el.style.paddingBottom = "0.16em";
                                                el.style.marginBottom = "-0.16em";
                                            });
                                            return gsap.from(self.lines, {
                                                yPercent: 115,
                                                duration: 0.95 * k,
                                                stagger: 0.1,
                                                ease: "power4.out",
                                                scrollTrigger: {
                                                    trigger: h,
                                                    start: "top 88%",
                                                    once: true,
                                                },
                                            });
                                        },
                                    });
                                }),
                            );
                        });
                    }

                    /* Text and cards arrive one after another as they scroll into view */
                    const reveal = (
                        selector: string,
                        opts: {
                            y: number;
                            duration: number;
                            stagger: number;
                            each?: (el: HTMLElement) => void;
                        },
                    ) => {
                        const els = gsap.utils.toArray<HTMLElement>(selector);
                        if (!els.length) return;
                        gsap.set(els, { autoAlpha: 0, y: opts.y });
                        ScrollTrigger.batch(els, {
                            start: "top 90%",
                            once: true,
                            onEnter: (batch) => {
                                if (!hasTargets(batch)) return;
                                gsap.to(batch, {
                                    autoAlpha: 1,
                                    y: 0,
                                    duration: opts.duration,
                                    stagger: opts.stagger,
                                    ease: "power3.out",
                                    clearProps: "transform,opacity,visibility",
                                });
                                if (opts.each) (batch as HTMLElement[]).forEach(opts.each);
                            },
                        });
                    };
                    reveal(FADE_UP, { y: dist * 0.6, duration: 0.8 * k, stagger: 0.1 });
                    reveal(REVEAL_CARDS, {
                        y: dist * 1.2,
                        duration: 0.9 * k,
                        stagger: 0.12,
                    });

                    /* Skill tags pop in one by one inside their card */
                    const skillCards = gsap.utils.toArray<HTMLElement>(".skills-card");
                    const tags = gsap.utils.toArray<HTMLElement>(".skills-tag");
                    if (tags.length > 0 && skillCards.length > 0) {
                        gsap.set(tags, { autoAlpha: 0, scale: 0.82 });
                        ScrollTrigger.batch(skillCards, {
                            start: "top 85%",
                            once: true,
                            onEnter: (cards) =>
                                (cards as HTMLElement[]).forEach((card, i) => {
                                    const cardTags = card.querySelectorAll(".skills-tag");
                                    if (!cardTags.length) return;
                                    gsap.to(cardTags, {
                                        autoAlpha: 1,
                                        scale: 1,
                                        duration: 0.5 * k,
                                        delay: 0.3 + i * 0.1,
                                        stagger: 0.05,
                                        ease: "back.out(2)",
                                        clearProps: "transform,opacity,visibility",
                                    });
                                }),
                        });
                    }

                    /* Experience: the line draws itself, each marker pops when the line reaches it */
                    const timeline = document.querySelector<HTMLElement>(
                        ".experience-timeline",
                    );
                    if (timeline) {
                        gsap.set(timeline, { "--draw": 0 });
                        gsap.to(timeline, {
                            "--draw": 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: timeline,
                                start: "top 72%",
                                end: "bottom 62%",
                                scrub: 0.6,
                            },
                        });
                        const markers = gsap.utils.toArray<HTMLElement>(
                            ".experience-timeline-marker",
                        );
                        if (markers.length > 0) {
                            gsap.set(markers, { scale: 0 });
                            markers.forEach((m) =>
                                gsap.to(m, {
                                    scale: 1,
                                    duration: 0.6,
                                    ease: "back.out(2.4)",
                                    clearProps: "transform",
                                    scrollTrigger: { trigger: m, start: "top 72%", once: true },
                                }),
                            );
                        }
                    }

                    /* Numbers count up */
                    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
                        const end = Number(el.dataset.count);
                        if (Number.isNaN(end)) return;
                        const o = { v: 0 };
                        el.textContent = "0";
                        gsap.to(o, {
                            v: end,
                            duration: 1.4,
                            ease: "power2.out",
                            delay: 1.2,
                            snap: { v: 1 },
                            scrollTrigger: { trigger: el, start: "top 98%", once: true },
                            onUpdate: () => {
                                el.textContent = String(o.v);
                            },
                        });
                    });

                    /* Depth: things move at different speeds while you scroll */
                    const scrub = (
                        target: string,
                        vars: gsap.TweenVars,
                        trigger = target,
                        start = "top bottom",
                    ) => {
                        if (!document.querySelector(target) || !document.querySelector(trigger)) {
                            return;
                        }
                        gsap.to(target, {
                            ease: "none",
                            ...vars,
                            scrollTrigger: { trigger, start, end: "bottom top", scrub: true },
                        });
                    };
                    scrub(
                        ".hero__visual",
                        { yPercent: lite ? -6 : -14 },
                        ".hero",
                        "top top",
                    );
                    scrub(
                        ".hero__content",
                        { y: lite ? -30 : -70, opacity: 0.2 },
                        ".hero",
                        "top top",
                    );
                    scrub(
                        ".about-visual-wrapper",
                        { yPercent: lite ? -5 : -10 },
                        ".about-section",
                    );

                    /* Cards: glow follows the cursor or finger. Mouse also tilts, touch presses in. */
                    gsap.utils.toArray<HTMLElement>(CARDS).forEach((card) => {
                        if (getComputedStyle(card).position === "static")
                            card.style.position = "relative";
                        const glow = document.createElement("span");
                        glow.className = "mo-glow";
                        glow.setAttribute("aria-hidden", "true");
                        card.appendChild(glow);

                        const move = (e: PointerEvent) => {
                            const r = card.getBoundingClientRect();
                            if (!r.width || !r.height) return;
                            const px = (e.clientX - r.left) / r.width,
                                py = (e.clientY - r.top) / r.height;
                            card.style.setProperty("--gx", `${px * 100}%`);
                            card.style.setProperty("--gy", `${py * 100}%`);
                            card.style.setProperty("--go", "1");
                            if (e.pointerType === "mouse" && fine) {
                                const max = r.width > 520 ? 2.2 : 5;
                                card.classList.add("mo-tilt");
                                gsap.to(card, {
                                    "--rx": `${((0.5 - py) * 2 * max).toFixed(2)}deg`,
                                    "--ry": `${((px - 0.5) * 2 * max).toFixed(2)}deg`,
                                    duration: 0.4,
                                    ease: "power3.out",
                                    overwrite: "auto",
                                });
                            }
                        };
                        const down = (e: PointerEvent) => {
                            move(e);
                            if (e.pointerType !== "mouse") card.classList.add("mo-press");
                        };
                        const reset = () => {
                            card.style.setProperty("--go", "0");
                            card.classList.remove("mo-press");
                            if (card.classList.contains("mo-tilt")) {
                                gsap.to(card, {
                                    "--rx": "0deg",
                                    "--ry": "0deg",
                                    duration: 0.5,
                                    ease: "power3.out",
                                    overwrite: "auto",
                                    onComplete: () => card.classList.remove("mo-tilt"),
                                });
                            }
                        };
                        card.addEventListener("pointermove", move);
                        card.addEventListener("pointerdown", down);
                        card.addEventListener("pointerup", reset);
                        card.addEventListener("pointerleave", reset);
                        card.addEventListener("pointercancel", reset);
                        cleanups.push(() => {
                            card.removeEventListener("pointermove", move);
                            card.removeEventListener("pointerdown", down);
                            card.removeEventListener("pointerup", reset);
                            card.removeEventListener("pointerleave", reset);
                            card.removeEventListener("pointercancel", reset);
                            glow.remove();
                            card.classList.remove("mo-tilt", "mo-press");
                        });
                    });

                    /* Buttons: ripple on press everywhere, the main ones also lean toward the mouse */
                    gsap.utils.toArray<HTMLElement>(BUTTONS).forEach((btn) => {
                        if (getComputedStyle(btn).position === "static")
                            btn.style.position = "relative";
                        const prevOverflow = btn.style.overflow;
                        btn.style.overflow = "hidden";
                        const magnetic = btn.matches(MAGNETIC) && fine;
                        if (magnetic) btn.classList.add("mo-mag");

                        const down = (e: PointerEvent) => {
                            const r = btn.getBoundingClientRect();
                            const d = Math.max(r.width, r.height) * 2;
                            const s = document.createElement("span");
                            s.className = "mo-ripple";
                            s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
                            btn.appendChild(s);
                            setTimeout(() => s.remove(), 700);
                        };
                        const move = (e: PointerEvent) => {
                            if (!magnetic || e.pointerType !== "mouse") return;
                            const r = btn.getBoundingClientRect();
                            gsap.to(btn, {
                                "--mx": `${(e.clientX - r.left - r.width / 2) * 0.22}px`,
                                "--my": `${(e.clientY - r.top - r.height / 2) * 0.32}px`,
                                duration: 0.4,
                                ease: "power3.out",
                                overwrite: "auto",
                            });
                        };
                        const leave = () => {
                            if (magnetic)
                                gsap.to(btn, {
                                    "--mx": "0px",
                                    "--my": "0px",
                                    duration: 0.6,
                                    ease: "elastic.out(1,0.5)",
                                    overwrite: "auto",
                                });
                        };
                        btn.addEventListener("pointerdown", down);
                        btn.addEventListener("pointermove", move);
                        btn.addEventListener("pointerleave", leave);
                        cleanups.push(() => {
                            btn.removeEventListener("pointerdown", down);
                            btn.removeEventListener("pointermove", move);
                            btn.removeEventListener("pointerleave", leave);
                            btn.style.overflow = prevOverflow;
                            btn.classList.remove("mo-mag");
                            btn.querySelectorAll(".mo-ripple").forEach((n) => n.remove());
                        });
                    });

                    /* Navbar: one underline slides between the links */
                    const nav = document.querySelector<HTMLElement>(
                        ".desktop-navigation",
                    );
                    if (nav && fine) {
                        nav.classList.add("mo-slide");
                        const ind = document.createElement("span");
                        ind.className = "mo-nav-ind";
                        ind.setAttribute("aria-hidden", "true");
                        nav.appendChild(ind);
                        const links = Array.from(
                            nav.querySelectorAll<HTMLElement>(".navigation-link"),
                        );
                        const place = (el: HTMLElement | null, instant = false) => {
                            if (!el) {
                                gsap.to(ind, { autoAlpha: 0, duration: 0.25 });
                                return;
                            }
                            const nr = nav.getBoundingClientRect(),
                                r = el.getBoundingClientRect();
                            gsap.to(ind, {
                                x: r.left - nr.left,
                                width: r.width,
                                autoAlpha: 1,
                                duration: instant ? 0 : 0.45,
                                ease: "power3.out",
                                overwrite: "auto",
                            });
                        };
                        const active = () =>
                            nav.querySelector<HTMLElement>(".navigation-link.is-active");
                        const enter = (l: HTMLElement) => () => place(l);
                        const handlers = links.map((l) => {
                            const h = enter(l);
                            l.addEventListener("pointerenter", h);
                            l.addEventListener("focus", h);
                            return h;
                        });
                        const leave = () => place(active());
                        nav.addEventListener("pointerleave", leave);
                        const mo = new MutationObserver(() => {
                            if (!nav.matches(":hover")) place(active());
                        });
                        mo.observe(nav, {
                            attributes: true,
                            subtree: true,
                            attributeFilter: ["class"],
                        });
                        place(active(), true);
                        cleanups.push(() => {
                            links.forEach((l, i) => {
                                l.removeEventListener("pointerenter", handlers[i]);
                                l.removeEventListener("focus", handlers[i]);
                            });
                            nav.removeEventListener("pointerleave", leave);
                            mo.disconnect();
                            ind.remove();
                            nav.classList.remove("mo-slide");
                        });
                    }

                    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
                    return () => {
                        cancelAnimationFrame(refresh);
                        cleanups.forEach((c) => c());
                    };
                },
            );

            return () => mm.revert();
        },
        { dependencies: [pathname] },
    );

    return <div ref={bar} aria-hidden className="mo-progress" />;
}