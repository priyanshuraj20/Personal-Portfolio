"use client";

import React, { useEffect, useState } from "react";

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Disable trail cursor on mobile touch screens
    const isTouchDevice = 
      "ontouchstart" in window || 
      navigator.maxTouchPoints > 0;
      
    if (isTouchDevice) return;

    setVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") || 
        window.getComputedStyle(target).cursor === "pointer";
        
      setHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Smooth trail physics using requestAnimationFrame
  useEffect(() => {
    if (!visible) return;
    let reqId: number;

    const updateTrail = () => {
      setTrail((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        // Interpolation factor of 0.12 creates a smooth, eased trail effect
        return {
          x: prev.x + dx * 0.12,
          y: prev.y + dy * 0.12
        };
      });
      reqId = requestAnimationFrame(updateTrail);
    };

    reqId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(reqId);
  }, [position, visible]);

  if (!visible) return null;

  return (
    /* Trailing Ambient Spotlight Ring (following the native mouse pointer with fluid inertia) */
    <div
      className={`fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[9999] hidden md:block transition-all duration-300 ${
        hovered 
          ? "border-indigo-400 bg-indigo-500/15 shadow-[0_0_15px_rgba(99,102,241,0.25)] scale-125" 
          : "border-indigo-500/35 bg-indigo-500/5 shadow-[0_0_10px_rgba(99,102,241,0.08)] scale-100"
      }`}
      style={{
        transform: `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%)`
      }}
    />
  );
};
