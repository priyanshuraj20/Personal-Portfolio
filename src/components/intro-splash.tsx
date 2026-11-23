"use client";

import { useEffect, useState } from "react";

export function IntroSplash() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Check if user already saw the intro in this browser tab session
    const seen = sessionStorage.getItem("intro_seen_priyanshu");
    if (seen) {
      setVisible(false);
      return;
    }

    // Lock body scroll while splash is active
    document.body.style.overflow = "hidden";

    // Auto fade-out after 2.2 seconds
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 2200);

    // Completely unmount after fade transition completes (2.8s)
    const removeTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
      sessionStorage.setItem("intro_seen_priyanshu", "true");
    }, 2800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const handleSkip = () => {
    setFading(true);
    setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
      sessionStorage.setItem("intro_seen_priyanshu", "true");
    }, 400);
  };

  if (!visible) return null;

  return (
    <div
      className={`intro-overlay ${fading ? "intro-fading" : ""}`}
      aria-label="Welcome screen"
      role="dialog"
      aria-modal="true"
    >
      <div className="intro-center">
        <h1 className="intro-signature">Priyanshu Raj</h1>
        <p className="intro-quote">
          &ldquo;As long as I live, there are infinite possibilities.&rdquo;
        </p>
        <span className="intro-subtext">SOFTWARE ENGINEER &middot; BACKEND ARCHITECT</span>
      </div>

      <button
        type="button"
        className="intro-skip-button"
        onClick={handleSkip}
        aria-label="Skip introductory screen"
      >
        SKIP INTRO
      </button>
    </div>
  );
}
