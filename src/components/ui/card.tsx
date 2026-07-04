"use client";

import React from "react";
import { useMouseGlow } from "@/hooks/use-mouse-glow";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <div
      className={`glass-panel rounded-xl p-6 transition-all duration-300 border border-white/5 hover:border-white/10 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const GlowCard: React.FC<CardProps> = ({
  children,
  className = "",
  ...props
}) => {
  const glowRef = useMouseGlow<HTMLDivElement>();

  return (
    <div
      ref={glowRef}
      className={`glow-card glass-panel rounded-xl p-6 transition-all duration-300 border border-white/5 hover:border-white/10 ${className}`}
      {...props}
    >
      {/* Glow wrapper content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
