
"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import CurrentYear from "./current-year";

const footerLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Vivekvadher1",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vivek-vadher-97886b1a9",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:vivekvadher.vv@gmail.com",
    external: false,
  },
  {
    label: "Resume",
    href: "/Resume/Vivek_Vadher_Resume.pdf",
    external: true,
  },
];

export default function Footer() {
  const [spotlight, setSpotlight] = useState({
    x: 50,
    y: 50,
    active: false,
  });

  const handleWordmarkMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setSpotlight({ x, y, active: true });
  };

  const handleWordmarkLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <footer className="site-footer">
      <div className="footer-horizon" aria-hidden="true">
        <div className="footer-horizon-line" />
        <div className="footer-horizon-glow" />
      </div>

      <div className="footer-inner">
        <div className="footer-cta-block">
          <p className="footer-status">
            <span className="footer-status-dot" aria-hidden="true" />
            OPEN FOR OPPORTUNITIES · FULL STACK &amp; AI
          </p>

          <h2 className="footer-cta-heading">
            Have an idea?
            <span className="footer-cta-accent"> Let&apos;s build it.</span>
          </h2>

          <div className="footer-actions">
            <Link href="/#contact" className="footer-btn footer-btn--primary">
              Contact me <span aria-hidden="true">↗</span>
            </Link>

            <a
              href="/Resume/Vivek_Vadher_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-btn footer-btn--secondary"
            >
              Resume <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div
          className="footer-wordmark-stage"
          onPointerMove={handleWordmarkMove}
          onPointerLeave={handleWordmarkLeave}
          style={
            {
              "--mx": `${spotlight.x}%`,
              "--my": `${spotlight.y}%`,
              "--spot-opacity": spotlight.active ? "1" : "0",
            } as React.CSSProperties
          }
          aria-hidden="true"
        >
          <span className="footer-wordmark footer-wordmark--base">
            Vivek.vv
          </span>
          <span className="footer-wordmark footer-wordmark--lit">
            Vivek.vv
          </span>
        </div>

        <div className="footer-bottom">
          <Link href="/" className="footer-logo" aria-label="Vivek Vadher home">
            <span className="footer-logo-mark">V</span>
            <span className="footer-logo-name">
              Vivek<sup>VV</sup>
            </span>
          </Link>

          <nav className="footer-links" aria-label="Footer links">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="footer-link"
                {...(link.external &&
                !link.href.startsWith("/Resume/")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>

          <p className="footer-copyright">
            © <CurrentYear /> Vivek Vadher. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}
