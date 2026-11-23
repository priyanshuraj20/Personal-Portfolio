"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "About", href: "#about" },
  { name: "Work", href: "#projects" },
  { name: "Stack", href: "#skills" },
  { name: "Profiles", href: "#profiles" },
  { name: "Contact", href: "#contact" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          PRIYANSHU RAJ<span className="brand-dot">.</span>
        </a>

        <div className="desktop-nav">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/resume"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume <span>↗</span>
          </a>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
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
            className="mobile-nav-link mobile-resume"
            onClick={() => setOpen(false)}
          >
            View Resume ↗
          </a>
        </div>
      )}
    </header>
  );
}
