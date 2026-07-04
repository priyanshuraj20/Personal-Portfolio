"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Stack", href: "#stack" },
  { name: "Profiles", href: "#profiles" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" }
];

export const NavBar: React.FC = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks.map(link => {
        const id = link.href.substring(1);
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          return {
            id,
            top: rect.top + window.scrollY - 100,
            bottom: rect.bottom + window.scrollY - 100
          };
        }
        return null;
      }).filter(Boolean) as { id: string; top: number; bottom: number }[];

      const scrollPos = window.scrollY;
      const current = sections.find(
        section => scrollPos >= section.top && scrollPos < section.bottom
      );

      if (current) {
        setActiveSection(current.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-zinc-900 bg-black/80 backdrop-blur-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="#home"
          className="flex items-center gap-2 text-xs font-bold tracking-widest text-white uppercase focus:outline-none"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"></span>
          Priyanshu Raj
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const id = link.href.substring(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-[10px] font-mono tracking-wider uppercase transition-colors duration-200 hover:text-zinc-100 ${
                  isActive ? "text-indigo-400 font-bold" : "text-zinc-500"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="public/Priyanshu_Raj_Resume.pdf"
            download="Priyanshu_Raj_Resume.pdf"
            className="group flex items-center gap-1 text-[10px] font-mono tracking-wider uppercase text-zinc-400 hover:text-white border border-zinc-800 px-3 py-1.5 rounded bg-zinc-950/40 transition-all duration-200"
          >
            Resume
            <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex md:hidden text-zinc-400 hover:text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Links */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-900 bg-black/95 backdrop-blur-lg px-6 py-6 absolute top-full left-0 right-0 flex flex-col gap-4 animate-fade-in shadow-2xl">
          {navLinks.map((link) => {
            const id = link.href.substring(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[11px] font-mono tracking-wider uppercase transition-colors duration-150 ${
                  isActive ? "text-indigo-400 font-bold" : "text-zinc-400"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <hr className="border-zinc-900 my-1" />
          <a
            href="public/Priyanshu_Raj_Resume.pdf"
            download="Priyanshu_Raj_Resume.pdf"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between text-xs font-mono tracking-wider uppercase text-zinc-200 bg-zinc-950 border border-zinc-900 p-3 rounded hover:border-indigo-500/30 transition-all duration-200"
          >
            <span>Download Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </a>
        </div>
      )}
    </nav>
  );
};
