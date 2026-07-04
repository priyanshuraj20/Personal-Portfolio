"use client";

import React, { useRef, useEffect } from "react";
import { useMouseGlow } from "@/hooks/use-mouse-glow";

interface GlowContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const GlowContainer: React.FC<GlowContainerProps> = ({
  children,
  className = "",
  ...props
}) => {
  const glowRef = useMouseGlow<HTMLDivElement>();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transformStyle = "preserve-3d";
    card.style.willChange = "transform";
    card.style.transition = "transform 0.2s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s, box-shadow 0.3s";

    let bounds: DOMRect | null = null;

    const handleMouseEnter = () => {
      // Calculate and cache bounding rect once on enter, avoiding layout thrashing during movement
      bounds = card.getBoundingClientRect();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!bounds) return;
      
      const x = (e.clientX - bounds.left) / bounds.width - 0.5;
      const y = (e.clientY - bounds.top) / bounds.height - 0.5;
      
      // Maximum 4 degrees tilt as requested
      const rotY = x * 4;
      const rotX = -y * 4;
      
      card.style.transform = `perspective(1000px) rotateY(${rotY}deg) rotateX(${rotX}deg) translateY(-4px)`;
    };

    const handleMouseLeave = () => {
      bounds = null;
      card.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)";
    };

    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Merge refs
  const setMergedRefs = (element: HTMLDivElement | null) => {
    // @ts-ignore
    glowRef.current = element;
    // @ts-ignore
    cardRef.current = element;
  };

  return (
    <div
      ref={setMergedRefs}
      className={`glow-card glass-panel relative rounded-2xl overflow-hidden ${className}`}
      {...props}
    >
      <div 
        className="relative z-10 w-full h-full"
        style={{ transform: "translateZ(20px)" }}
      >
        {children}
      </div>
    </div>
  );
};
