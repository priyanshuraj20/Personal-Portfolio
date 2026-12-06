"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { id: "explore", name: "Brief", href: "#explore" },
  { id: "metrics", name: "Metrics", href: "#metrics" },
  { id: "work", name: "Work", href: "#work" },
  { id: "toolbox", name: "Toolbox", href: "#toolbox" },
  { id: "certifications", name: "Certs", href: "#certifications" },
  { id: "contact", name: "Contact", href: "#contact" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("explore");

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id);
        if (el && el.offsetTop <= scrollY) {
          setActive(links[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a
          className="brand-monogram"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="Priyanshu Raj home"
        >
          PR
        </a>

        <div className="desktop-nav-pill">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive ? "nav-link-active" : ""}`}
              >
                {isActive && <span className="nav-dot" aria-hidden="true" />}
                {link.name}
              </a>
            );
          })}
        </div>

        <a
          className="neo-pill neo-pill-cobalt desktop-resume-cta"
          href="/resume"
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume ↗
        </a>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-navigation" className="mobile-nav">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="/resume"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-pill neo-pill-cobalt"
            onClick={() => setOpen(false)}
          >
            View Resume ↗
          </a>
        </div>
      )}
    </header>
  );
}
