"use client";

import { useState, type PointerEvent } from "react";

const highlights = [
  {
    number: "01",
    title: "Full Stack Development",
    description: "Building complete web applications from frontend to backend.",
  },
  {
    number: "02",
    title: "Responsive Interfaces",
    description: "Creating intuitive interfaces that work across devices.",
  },
  {
    number: "03",
    title: "Backend Engineering",
    description:
      "Developing REST APIs, server-side logic and database integrations.",
  },
  {
    number: "04",
    title: "AI-powered Solutions",
    description:
      "Exploring intelligent applications through AI and modern technologies.",
  },
];

export default function About() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: normX * 2, y: normY * 2 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Section introduction */}
        <div className="about-header">
          <span className="about-eyebrow">
            <span className="about-eyebrow-line" />
            01 / ABOUT ME
          </span>

          <h2 className="about-heading">
            More than just
            <span className="about-heading-accent"> writing code.</span>
          </h2>
        </div>

        {/* Main content: Orbs on left, Biography on right */}
        <div className="about-main">
          {/* Borderless Kinetic Tri-Color Orbs */}
          <div
            className="about-visual-wrapper"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={
              {
                "--px": tilt.x.toFixed(3),
                "--py": tilt.y.toFixed(3),
              } as React.CSSProperties
            }
            aria-hidden="true"
          >
            <div className="about-orb-stage">
              <div className="about-ambient-glow" />

              <div className="about-orbit-ring about-orbit-ring--outer">
                <span className="about-orbit-node about-orbit-node--lilac" />
              </div>

              <div className="about-orbit-ring about-orbit-ring--inner">
                <span className="about-orbit-node about-orbit-node--orange" />
              </div>

              <div className="about-orb about-orb--primary" />
              <div className="about-orb about-orb--secondary" />
              <div className="about-orb about-orb--core" />
            </div>
          </div>

          {/* Biography */}
          <div className="about-copy">
            <p className="about-intro">
              I&apos;m Vivek Vadher, a <span>Full Stack Developer</span>{" "}
              passionate about turning ideas into functional, scalable and
              meaningful digital experiences.
            </p>

            <p className="about-description">
              I work across the full stack — pairing clean, responsive interfaces
              with reliable APIs and scalable backend architecture.
            </p>

            <p className="about-description">
              My focus is writing maintainable code, learning continuously, and
              exploring how AI can make modern web apps smarter.
            </p>

            <div className="about-signature">
              <span className="about-signature-symbol">✳</span>
              <span>Curiosity drives the code.</span>
            </div>
          </div>
        </div>

        {/* Development highlights */}
        <div className="about-highlights">
          <div className="about-highlights-header">
            <span className="about-highlights-label">WHAT I BRING</span>

            <span className="about-highlights-caption">
              A few things that define my approach.
            </span>
          </div>

          <div className="about-highlights-grid">
            {highlights.map((item) => (
              <article className="about-highlight" key={item.number}>
                <span className="about-highlight-number">{item.number}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="about-highlight-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}