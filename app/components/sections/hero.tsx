"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

import HeroArtwork from "./hero-artwork";
import HeroWaves from "./hero-waves";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = heroRef.current;

    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      timeline.fromTo(
        ".hero-waves",
        {
          autoAlpha: 0,
        },
        {
          autoAlpha: 1,
          duration: 1.2,
          ease: "power2.out",
        },
        0
      );

      timeline.fromTo(
        ".hero__eyebrow",
        {
          y: 20,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
        },
        0.1
      );

      timeline.fromTo(
        ".hero__title-line",
        {
          yPercent: 110,
          autoAlpha: 0,
          filter: "blur(12px)",
        },
        {
          yPercent: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 1.2,
          stagger: 0.18,
          clearProps: "filter",
        },
        "-=0.45"
      );

      timeline.fromTo(
        ".hero__description",
        {
          y: 25,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
        },
        "-=0.65"
      );

      timeline.fromTo(
        ".hero__actions",
        {
          y: 20,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
        },
        "-=0.55"
      );

      timeline.fromTo(
        ".hero__meta",
        {
          y: 15,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
        },
        "-=0.45"
      );

      timeline.fromTo(
        ".hero-artwork",
        {
          scale: 0.85,
          autoAlpha: 0,
          rotation: -8,
        },
        {
          scale: 1,
          autoAlpha: 1,
          rotation: 0,
          duration: 1.5,
          ease: "power3.out",
        },
        "-=1.7"
      );

      // Continuous geometric motion pinned to the SVG center (300, 300)

      gsap.to(".hero-orbit--outer", {
        rotation: 360,
        svgOrigin: "300 300",
        duration: 70,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-orbit--inner", {
        rotation: -360,
        svgOrigin: "300 300",
        duration: 45,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-core", {
        scale: 1.045,
        svgOrigin: "300 300",
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, element);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero section"
      id="home"
      aria-labelledby="hero-title"
    >
      <HeroWaves />

      <div className="hero__container container">
        {/* Left Content */}

        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__status-dot" />
            <span>OPEN FOR OPPORTUNITIES</span>
            <span className="hero__eyebrow-divider">/</span>
            <span>FULL STACK DEVELOPER</span>
          </div>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-mask">
              <span className="hero__title-line">Building</span>
            </span>

            <span className="hero__title-mask">
              <span className="hero__title-line">digital</span>
            </span>

            <span className="hero__title-mask">
              <span className="hero__title-line">
                <span className="hero__title-accent">experiences.</span>
              </span>
            </span>
          </h1>

          <p className="hero__description">
            I&apos;m Vivek, a Full Stack Developer crafting scalable web
            applications with clean architecture and thoughtful user
            experiences.
          </p>

          <div className="hero__actions">
            <a
              href="#projects"
              className="hero__button hero__button--primary"
            >
              <span>Explore my work</span>
              <span className="hero__button-icon">↗</span>
            </a>

            <a
              href="mailto:vivekvadher.vv@gmail.com"
              className="hero__button hero__button--secondary"
            >
              Let&apos;s connect
              <span className="hero__button-arrow">↗</span>
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <span className="hero__meta-label">FOCUS</span>
              <span>Web & AI Engineering</span>
            </div>

            <div className="hero__meta-divider" />

            <div className="hero__meta-item">
              <span className="hero__meta-label">APPROACH</span>
              <span>Design / Build / Refine</span>
            </div>

            <div className="hero__meta-divider" />

            <div className="hero__meta-item">
              <span className="hero__meta-label">SHIPPED</span>
              <span>
                <span data-count="3">3</span> projects &amp; counting
              </span>
            </div>
          </div>
        </div>

        {/* Right Artwork */}

        <div className="hero__visual">
          <HeroArtwork />
        </div>
      </div>

      {/* Bottom Section Marker */}

      <div className="hero__bottom container">
        <span>SCROLL TO EXPLORE</span>

        <div className="hero__scroll-line">
          <span />
        </div>

        <span className="hero__bottom-index">01 — 06</span>
      </div>
    </section>
  );
}