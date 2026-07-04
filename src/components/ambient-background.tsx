"use client";

import React, { useEffect, useRef, useState } from "react";

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glow: string;
}

interface FluidParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleVisibilityChange = () => {
      setActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Combined background stars & fluid mouse trail loop
  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let fluidParticles: FluidParticle[] = [];
    let lastMouse = { x: -1000, y: -1000 };

    const colors = [
      "rgba(129, 140, 248, 0.4)",  // Indigo
      "rgba(192, 132, 252, 0.4)",  // Purple
      "rgba(251, 113, 133, 0.4)",  // Rose
      "rgba(251, 146, 60, 0.35)"   // Amber/Orange
    ];

    const glows = [
      "rgba(129, 140, 248, 0.08)",
      "rgba(192, 132, 252, 0.08)",
      "rgba(251, 113, 133, 0.08)",
      "rgba(251, 146, 60, 0.06)"
    ];

    const fluidColors = [
      "rgba(99, 102, 241, 1)",   // Indigo
      "rgba(168, 85, 247, 1)",   // Purple
      "rgba(244, 63, 94, 1)",    // Rose
      "rgba(249, 115, 22, 1)"     // Orange
    ];

    const initCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      const count = 35;
      stars = Array.from({ length: count }, () => {
        const colorIndex = Math.floor(Math.random() * colors.length);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          radius: Math.random() * 1.2 + 0.6,
          color: colors[colorIndex],
          glow: glows[colorIndex]
        };
      });
    };

    initCanvas();
    window.addEventListener("resize", initCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      if (lastMouse.x !== -1000 && lastMouse.y !== -1000) {
        const dx = mouseX - lastMouse.x;
        const dy = mouseY - lastMouse.y;
        const speed = Math.hypot(dx, dy);

        if (speed > 1) {
          const spawnCount = Math.min(3, Math.floor(speed / 4) + 1);
          for (let k = 0; k < spawnCount; k++) {
            fluidParticles.push({
              x: mouseX + (Math.random() - 0.5) * 10,
              y: mouseY + (Math.random() - 0.5) * 10,
              vx: dx * 0.08 + (Math.random() - 0.5) * 0.4,
              vy: dy * 0.08 + (Math.random() - 0.5) * 0.4,
              radius: Math.random() * 8 + 4,
              maxRadius: Math.random() * 40 + 45,
              alpha: 0.45,
              color: fluidColors[Math.floor(Math.random() * fluidColors.length)]
            });
          }
        }
      }
      lastMouse = { x: mouseX, y: mouseY };
    };

    window.addEventListener("mousemove", handleMouseMove);

    const draw = () => {
      if (!active) {
        animationFrameId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Draw background stars
      stars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = s.glow;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * 3.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Fluid Particles
      ctx.globalCompositeOperation = "screen";
      
      fluidParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.vy *= 0.95;
        
        p.radius += (p.maxRadius - p.radius) * 0.06;
        p.alpha -= 0.009;

        if (p.alpha <= 0) return;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, p.color.replace(", 1)", `, ${p.alpha})`));
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalCompositeOperation = "source-over";

      fluidParticles = fluidParticles.filter((p) => p.alpha > 0);
      if (fluidParticles.length > 180) fluidParticles.shift();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", initCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active, mounted]);

  // Prevent SSR rendering to completely avoid hydration mismatches
  if (!mounted) return null;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#030307]">
      
      {/* 1. Star & Fluid trail Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-70" />

      {/* 2. Aurora Gradient Blobs */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute -top-[15%] -left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px] animate-aurora-1" />
        <div className="absolute -bottom-[15%] -right-[10%] w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[130px] animate-aurora-2" />
      </div>

      {/* 3. Floating Light Orbs */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute w-40 h-40 rounded-full bg-indigo-400/5 blur-[80px] left-[15%] top-[25%]" />
        <div className="absolute w-52 h-52 rounded-full bg-purple-400/5 blur-[90px] right-[20%] top-[45%]" />
      </div>

      {/* 4. Animated Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] animate-grid-drift" />

      {/* 5. Floating Noise (Faint paper grain texture) */}
      <div
        className="absolute inset-0 opacity-[0.012] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

    </div>
  );
};
