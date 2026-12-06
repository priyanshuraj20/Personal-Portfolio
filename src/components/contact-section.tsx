"use client";

import { useState } from "react";
import { Check, Copy, Send, X } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export function ContactSection() {
  const [showForm, setShowForm] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "itzpriyanshudev@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="contact-cobalt-banner">
      {/* Paper Plane Illustration */}
      <svg
        className="hidden sm:block absolute top-10 right-10 w-16 h-16 opacity-95"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M58 6L6 28L26 36L58 6Z"
          fill="#ffffff"
          stroke="#141413"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M58 6L26 36L34 56L58 6Z"
          fill="#f5cb42"
          stroke="#141413"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M26 36L20 50L30 42"
          fill="#e36446"
          stroke="#141413"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      <span className="section-tag text-[var(--ink)]">06 &middot; say hi</span>

      <h2 className="contact-banner-title">
        Got an idea?
        <br />
        Let&apos;s build it.
      </h2>

      <p className="font-hand text-2xl text-white/90 mb-8">
        (open for SDE internships &amp; backend engineering roles)
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="neo-pill"
        >
          {showForm ? (
            <>
              <X size={15} /> Close form
            </>
          ) : (
            <>
              <Send size={15} /> Send a paper plane
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="contact-copy-pill"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? "Copied to clipboard!" : email}</span>
        </button>
      </div>

      {showForm && (
        <div className="contact-form-panel">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/10">
            <div>
              <h3 className="text-lg font-bold">Direct Email via Resend</h3>
              <p className="text-xs text-[var(--ink-muted)]">
                Delivered straight to my inbox &mdash; no third-party redirects.
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      )}
    </div>
  );
}
