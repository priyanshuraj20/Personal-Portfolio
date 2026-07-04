"use client";

import React, { useEffect } from "react";
import ImageElement from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface HeroProps {
  leetcodeSolved: number;
}

export const Hero: React.FC<HeroProps> = ({ leetcodeSolved }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 120, mass: 0.8 };
  
  // Parallax backdrop glow positioning
  const glowX = useSpring(
    useTransform(
      mouseX, 
      [0, typeof window !== "undefined" ? window.innerWidth : 1920], 
      [-25, 25]
    ), 
    springConfig
  );
  
  const glowY = useSpring(
    useTransform(
      mouseY, 
      [0, typeof window !== "undefined" ? window.innerHeight : 1080], 
      [-25, 25]
    ), 
    springConfig
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-transparent"
    >
      {/* Parallax background glows (subtle extra layer specifically for Hero content) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="absolute top-[15%] left-[20%] w-[450px] h-[450px] rounded-full bg-indigo-500/10 blur-[120px]"
        />
        <motion.div
          style={{ x: useTransform(glowX, (v) => -v), y: useTransform(glowY, (v) => -v) }}
          className="absolute bottom-[15%] right-[15%] w-[480px] h-[480px] rounded-full bg-purple-500/10 blur-[130px]"
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left: Huge Name & Sub-Header Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8 flex flex-col items-start gap-5 text-center lg:text-left"
        >
          {/* SDE Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-900 bg-zinc-950/60 backdrop-blur-md text-[10px] text-indigo-400 font-mono tracking-wider uppercase mx-auto lg:mx-0"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500"></span>
            </span>
            Active SDE Track
          </motion.div>

          {/* Large Name & Glowing Colored Text Highlights */}
          <div className="space-y-3">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="text-xs font-mono tracking-widest uppercase text-indigo-400 block font-bold"
            >
              Software Engineer
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-white leading-none mx-auto lg:mx-0 font-sans"
            >
              Priyanshu Raj
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mt-3 leading-[1.15] font-sans"
            >
              Building{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                systems
              </span>{" "}
              &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400">
                full-stack products
              </span>
              .
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-lg mx-auto lg:mx-0 font-sans"
          >
            Computer Science student at Parul University. Focused on backend-leaning systems architecture, Java data structures and algorithms, and developing robust web applications.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-4 w-full lg:w-auto"
          >
            <Button variant="primary" href="#projects">
              <span>Explore Builds</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              href="public/Priyanshu_Raj_Resume.pdf"
              external
            >
              <Download className="w-4 h-4 text-zinc-400" />
              <span>Resume PDF</span>
            </Button>
            <Button variant="ghost" href="mailto:itzpriyanshudev@gmail.com">
              <Mail className="w-4 h-4 text-zinc-400" />
              <span>Contact</span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Right: Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex justify-center"
        >
          <div className="relative group select-none">
            {/* Multi-colored glowing gradient backdrop halo behind the profile image */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/25 via-rose-500/15 to-purple-500/25 opacity-0 group-hover:opacity-100 blur-[30px] transition-all duration-700 scale-90 group-hover:scale-115 pointer-events-none animate-pulse-dot" />

            <div className="relative w-64 h-64 md:w-72 md:h-72 overflow-hidden rounded-full border border-zinc-900 group-hover:border-indigo-500/40 transition-all duration-700 z-10 shadow-2xl">
              <ImageElement
                src="/profile.jpg"
                alt="Priyanshu Raj"
                fill
                sizes="(max-w-768px) 100vw, 300px"
                className="object-cover transition-transform duration-700 hover:scale-105"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Grid fade bottom */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#030305] to-transparent pointer-events-none" />
    </section>
  );
};
