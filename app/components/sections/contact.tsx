"use client";

import { useState } from "react";
import ContactForm from "./contact-form";

const contactInfo = [
  {
    icon: "✉",
    title: "Email",
    value: "vivekvadher.vv@gmail.com",
    href: "mailto:vivekvadher.vv@gmail.com",
    copyable: true,
  },
  {
    icon: "↗",
    title: "Phone",
    value: "+91 9099711475",
    href: "tel:+919099711475",
    copyable: false,
  },
  {
    icon: "⌖",
    title: "Location",
    value: "Gujarat, India",
    href: null,
    copyable: false,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-container">
        {/* Section Heading */}
        <div className="contact-heading">
          <div className="contact-header-top">
            <span className="contact-eyebrow">
              <span className="contact-eyebrow-line" />
              04 / GET IN TOUCH
            </span>

            <span className="contact-availability">
              <span className="contact-availability-dot" />
              Open to roles &amp; freelance
            </span>
          </div>

          <div className="contact-heading-wrapper">
            <h2 id="contact-heading">
              Let&apos;s build
              <span> something together.</span>
            </h2>

            <p className="contact-intro">
              Whether you have an opportunity, a project idea, or simply want
              to connect, I&apos;m always open to discussing new ideas,
              collaborations, and exciting software development opportunities.
            </p>
          </div>
        </div>

        {/* Asymmetric 5/7 Bento Grid */}
        <div className="contact-grid">
          {/* Left 5-Col Info Panel */}
          <div className="contact-info-panel">
            <span className="contact-panel-beam" aria-hidden="true" />

            <div className="contact-panel-header">
              <span className="contact-panel-label">CONTACT INFORMATION</span>
              <span className="contact-response-badge">⚡ &lt; 24h reply</span>
            </div>

            <h3>Reach out directly</h3>

            <p>
              I typically respond within 24 hours. Feel free to use the form or
              contact me directly.
            </p>

            <div className="contact-info-list">
              {contactInfo.map((item) => (
                <div className="contact-info-item" key={item.title}>
                  <span className="contact-info-icon" aria-hidden="true">
                    {item.icon}
                  </span>

                  <div className="contact-info-content">
                    <span>{item.title}</span>

                    {item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>

                  {item.copyable && (
                    <button
                      type="button"
                      className={`contact-copy-btn ${copied ? "is-copied" : ""}`}
                      onClick={() => handleCopyEmail(item.value)}
                      aria-label="Copy email address"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/Vivekvadher1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                GitHub <span>↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/vivek-vadher-97886b1a9"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                LinkedIn <span>↗</span>
              </a>
            </div>
          </div>

          {/* Right 7-Col Form Panel */}
          <div className="contact-form-panel">
            <span
              className="contact-panel-beam contact-panel-beam--alt"
              aria-hidden="true"
            />
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}