"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type PortfolioExperienceProps = {
  children: ReactNode;
};

/**
 * Wraps the existing portfolio page and restores scroll-based section reveals.
 * It does not own page content or import project/site data.
 */
export function PortfolioExperience({ children }: PortfolioExperienceProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // The hero already has its own entrance animation. Reveal the remaining
      // page sections as they enter the viewport, including on mobile.
      const sections = gsap.utils.toArray<HTMLElement>(
        "section[id]:not(#home):not([data-no-reveal])",
        root.current,
      );

      sections.forEach((section) => {
        const content = Array.from(section.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement,
        );

        if (!content.length) return;

        gsap.fromTo(
          content,
          {
            y: prefersReducedMotion ? 0 : 30,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: prefersReducedMotion ? 0.3 : 0.75,
            stagger: prefersReducedMotion ? 0 : 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // Recalculate trigger positions after responsive layout, images and fonts
      // have settled; this is especially important on narrow screens.
      const refreshFrame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      const refreshAfterLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", refreshAfterLoad, { once: true });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        cancelAnimationFrame(refreshFrame);
        window.removeEventListener("load", refreshAfterLoad);
      };
    },
    { scope: root, dependencies: [] },
  );

  return (
    <div ref={root} className="portfolio-experience">
      {children}
    </div>
  );
}
