"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

function buildSinePath(
    baseY: number,
    amp1: number,
    amp2: number,
    phase: number,
    steps = 72
) {
    const startX = -120;
    const endX = 1560;
    const span = endX - startX;
    const points: string[] = [];

    for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = startX + u * span;
        const angle1 = u * Math.PI * 4.2 + phase;
        const angle2 = u * Math.PI * 2.0 - phase * 0.55;
        const y =
            baseY +
            Math.sin(angle1) * amp1 +
            Math.cos(angle2) * amp2;

        points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }

    return points.join(" ");
}

export default function HeroWaves() {
    const containerRef = useRef<HTMLDivElement>(null);

    const strandCount = 12;
    const strands = Array.from({ length: strandCount }, (_, i) => {
        const t = i / (strandCount - 1);
        const offset = (t - 0.5) * 128; // wider vertical breathing room across strands
        const isOrange = i % 3 === 1;

        return {
            key: i,
            d: buildSinePath(
                275 + offset,
                22 + Math.sin(t * Math.PI) * 18,
                26 + (1 - Math.abs(t - 0.5) * 1.1) * 18,
                t * 1.65
            ),
            stroke: isOrange
                ? "url(#hero-wave-orange-strand)"
                : "url(#hero-wave-lilac-strand)",
            strokeWidth: i % 3 === 0 ? 1.3 : 0.85,
            opacity: (0.22 + Math.sin(t * Math.PI) * 0.42).toFixed(2),
        };
    });

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            const paths = gsap.utils.toArray<SVGPathElement>(".hero-wave-strand");

            paths.forEach((path, index) => {
                const direction = index % 2 === 0 ? 1 : -1;
                const ampY = 9 + (index % 4) * 3;

                gsap.to(path, {
                    y: direction * ampY,
                    duration: 4.2 + (index % 5) * 0.5,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: index * 0.11,
                });
            });

            gsap.to(".hero-wave-sweep--lilac", {
                y: -12,
                duration: 5.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            gsap.to(".hero-wave-sweep--orange", {
                y: 13,
                duration: 6.6,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        }, el);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="hero-waves" aria-hidden="true">
            <svg
                className="hero-waves__svg"
                viewBox="0 0 1440 760"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <linearGradient
                        id="hero-wave-lilac-strand"
                        x1="0%"
                        y1="50%"
                        x2="100%"
                        y2="50%"
                    >
                        <stop offset="0%" stopColor="#B875F5" stopOpacity="0.18" />
                        <stop offset="35%" stopColor="#D9ADFF" stopOpacity="0.88" />
                        <stop offset="72%" stopColor="#B875F5" stopOpacity="0.68" />
                        <stop offset="100%" stopColor="#FF7044" stopOpacity="0.28" />
                    </linearGradient>

                    <linearGradient
                        id="hero-wave-orange-strand"
                        x1="0%"
                        y1="50%"
                        x2="100%"
                        y2="50%"
                    >
                        <stop offset="0%" stopColor="#FF7044" stopOpacity="0.12" />
                        <stop offset="45%" stopColor="#FF7044" stopOpacity="0.75" />
                        <stop offset="80%" stopColor="#D9ADFF" stopOpacity="0.58" />
                        <stop offset="100%" stopColor="#FF7044" stopOpacity="0.32" />
                    </linearGradient>
                </defs>

                <g className="hero-waves__group hero-waves__group--primary">
                    {strands.map((s) => (
                        <path
                            key={s.key}
                            className="hero-wave-strand"
                            d={s.d}
                            stroke={s.stroke}
                            strokeWidth={s.strokeWidth}
                            strokeOpacity={s.opacity}
                        />
                    ))}
                </g>

                <g className="hero-waves__group hero-waves__group--secondary">
                    <path
                        className="hero-wave-sweep hero-wave-sweep--lilac"
                        d={buildSinePath(285, 28, 32, 0.5)}
                        stroke="url(#hero-wave-lilac-strand)"
                        strokeWidth="1.4"
                        strokeOpacity="0.55"
                    />
                    <path
                        className="hero-wave-sweep hero-wave-sweep--orange"
                        d={buildSinePath(265, 26, 30, 2.2)}
                        stroke="url(#hero-wave-orange-strand)"
                        strokeWidth="1.25"
                        strokeOpacity="0.48"
                    />
                </g>
            </svg>
        </div>
    );
}