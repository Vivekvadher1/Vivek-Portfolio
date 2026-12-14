"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

let firstLoad = true;

/** When you move to another page, the new page slides in from a soft blur. */
export default function Template({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (firstLoad) {
                firstLoad = false;
                return;
            } // the very first load has its own hero entrance
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            gsap.fromTo(
                ref.current,
                { autoAlpha: 0, x: 36, filter: "blur(8px)" },
                {
                    autoAlpha: 1,
                    x: 0,
                    filter: "blur(0px)",
                    duration: 0.7,
                    ease: "power3.out",
                    clearProps: "transform,filter,opacity,visibility",
                },
            );
        },
        { scope: ref },
    );

    return (
        <div ref={ref} id="mo-page" className="mo-page">
            {children}
        </div>
    );
}
