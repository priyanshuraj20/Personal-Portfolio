"use client";

import { useEffect, useState } from "react";

export function IntroSplash() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Lock body scroll while splash is active
    document.body.style.overflow = "hidden";

    // Stay visible comfortably for 3.2 seconds, then begin smooth fade-out
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 3200);

    // Completely unmount after fade transition completes (4.0 seconds total)
    const removeTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 4000);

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
    }, 450);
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
