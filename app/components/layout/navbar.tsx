
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "./theme-provider";

const navigation = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

const resumePath = "/Resume/Vivek_Vadher_Resume.pdf";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [headerHidden, setHeaderHidden] = useState(false);

  const lastScrollY = useRef(0);

  // Track the active homepage section.
  useEffect(() => {
    if (pathname !== "/") return;

    const observedSections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (!observedSections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    );

    observedSections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  // Hide or reveal the header based on scroll direction.
  useEffect(() => {
    const handleScroll = () => {
      if (menuOpen) {
        setHeaderHidden(false);
        lastScrollY.current = window.scrollY;
        return;
      }

      const currentY = Math.max(window.scrollY, 0);
      const delta = currentY - lastScrollY.current;

      if (currentY <= 80) {
        setHeaderHidden(false);
      } else if (delta > 6) {
        setHeaderHidden(true);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }

      lastScrollY.current = currentY;
    };

    lastScrollY.current = window.scrollY;

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  // Lock background scrolling while mobile navigation is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setHeaderHidden(false);
  };

  return (
    <>
      <header
        className={`site-header ${
          headerHidden && !menuOpen ? "is-hidden" : ""
        }`}
      >
        <div className="header-shell">
          <Link
            href="/"
            className="header-logo"
            aria-label="Vivek Vadher home"
            onClick={closeMenu}
          >
            <span className="header-logo-mark">V</span>

            <span className="header-logo-name">
              Vivek
              <span className="header-logo-pulse" aria-hidden="true" />
            </span>
          </Link>

          <nav className="desktop-navigation" aria-label="Primary navigation">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`navigation-link ${
                  activeSection === item.id && pathname === "/"
                    ? "is-active"
                    : ""
                }`}
                aria-current={
                  activeSection === item.id && pathname === "/"
                    ? "location"
                    : undefined
                }
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? (
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="theme-icon"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="theme-icon"
                >
                  <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
                </svg>
              )}
            </button>

            <a
              href={resumePath}
              className="resume-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Resume</span>
              <span className="resume-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <button
              type="button"
              className={`mobile-menu-toggle ${
                menuOpen ? "is-open" : ""
              }`}
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-navigation-overlay ${
          menuOpen ? "is-open" : ""
        }`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-navigation" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={`mobile-navigation-link ${
                activeSection === item.id && pathname === "/"
                  ? "is-active"
                  : ""
              }`}
              style={{ "--nav-index": index } as React.CSSProperties}
            >
              <span>{item.label}</span>
              <span className="mobile-link-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}

          <a
            href={resumePath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
            className="mobile-resume-link"
          >
            Download Resume <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <div className="mobile-navigation-footer">
          <span>Vivek Vadher</span>
          <span>Full Stack Developer</span>
        </div>
      </div>
    </>
  );
}
