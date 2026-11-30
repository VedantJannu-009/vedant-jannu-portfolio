"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { RESUME_PATH, SITE } from "@/data/portfolio";
import { LiveClock, ModeToggle } from "./PolishLayer";

const NAV_ITEMS = [
  { href: "#about", label: "about" },
  { href: "#stack", label: "stack" },
  { href: "#work", label: "work" },
  { href: "#path", label: "path" },
  { href: "#services", label: "services" },
  { href: "#contact", label: "contact" },
];

const SECTION_IDS = ["top", ...NAV_ITEMS.map((item) => item.href.slice(1))];

export function TopBar() {
  const [activeSection, setActiveSection] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        if (current) {
          setActiveSection(current.target.id);
        }
      },
      { rootMargin: "-28% 0px -62% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openPalette = () => {
    window.dispatchEvent(new Event("portfolio:open-palette"));
  };

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <a className="topbar__brand" href="#top" aria-label="Vedant Jannu — top">
          <span className="topbar__brand-mark" aria-hidden="true">
            VJ
          </span>
          <span className="topbar__brand-text">
            <strong>{SITE.name}</strong>
            <span>{SITE.role}</span>
          </span>
        </a>

        <nav className="topbar__nav" aria-label="Portfolio sections">
          {NAV_ITEMS.map((item) => {
            const id = item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === id ? "is-active" : undefined}
                aria-current={activeSection === id ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
          <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
            resume ↗
          </a>
        </nav>

        <button
          type="button"
          className="topbar__menu"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="topbar-mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
          <span>menu</span>
        </button>

        <div className="topbar__meta">
          <span className="topbar__path" aria-live="polite">
            ~/portfolio/{activeSection === "top" ? "home" : activeSection}
          </span>
          <span className="topbar__status">
            <span className="topbar__status-dot" aria-hidden="true" />
            available
          </span>
          <LiveClock />
          <ModeToggle />
          <button
            type="button"
            className="topbar__palette"
            onClick={openPalette}
            aria-label="Open command palette (Command or Control K)"
          >
            <span>commands</span>
            <kbd>⌘K</kbd>
          </button>
          <a href={SITE.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="topbar-mobile-nav"
          className="topbar__mobile-nav"
          aria-label="Mobile portfolio navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href.slice(1) ? "is-active" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            resume ↗
          </a>
          <a href={SITE.github} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            GitHub
          </a>
        </nav>
      ) : null}
    </header>
  );
}
