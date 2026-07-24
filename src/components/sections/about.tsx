"use client";

import React from "react";
import { GlowCard } from "@/components/ui/card";
import { motion } from "framer-motion";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
            01 / About Me
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-2">
            Engineering complete systems from first principles.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Natural Bio */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-zinc-400 text-sm md:text-base leading-relaxed font-sans"
          >
            <p>
              I am a Computer Science undergraduate focused on software engineering, system architecture, and building production-grade applications. My foundation is rooted in daily problem-solving—having solved over <strong className="text-zinc-200 font-semibold">600+ algorithmic problems in Java</strong> to develop strong spatial-temporal reasoning, memory management intuition, and algorithmic rigor.
            </p>
            <p>
              I don't view software development through the narrow lens of a single tier. Instead, I approach engineering holistically: taking an idea from data schema design and API contracts down to responsive frontend interfaces, secure authentication, external API integrations, and cloud deployment. Whether designing a distributed rate limiter or multi-agent research pipeline, I care about predictable behavior under load and clean system boundaries.
            </p>
            <p>
              My curiosity lies in how complex systems operate beneath the surface. I invest heavily in fundamental computer science primitives—Database Management Systems (DBMS), Operating Systems, Computer Networks, Object-Oriented Programming (OOP), and Low-Level Design (LLD)—because understanding these fundamentals enables me to write cleaner, more resilient software.
            </p>
            <p>
              For me, technologies like AI agents, Redis caches, or serverless functions are execution tools to solve real engineering bottlenecks, not shortcuts. I aim to contribute to product-driven engineering teams as a Software Engineering Intern.
            </p>
          </motion.div>

          {/* Right Column: Engineering Facts Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <GlowCard className="bg-zinc-950/40 border border-white/5 p-6 rounded-xl">
              <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider mb-5 font-mono">
                Engineering & Academic Facts
              </h3>
              
              <div className="space-y-4 font-sans">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Education</span>
                  <span className="text-xs text-zinc-300 text-right font-mono">Parul University</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Degree</span>
                  <span className="text-xs text-zinc-300 text-right">B.Tech Computer Science</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Primary Language</span>
                  <span className="text-xs text-zinc-300 text-right font-mono text-indigo-400 font-semibold">Java (600+ DSA Solved)</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Academic CGPA</span>
                  <span className="text-xs text-zinc-300 text-right font-mono">8.72 / 10.00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Core Primitives</span>
                  <span className="text-xs text-zinc-300 text-right font-mono">DBMS, OS, Networks, LLD</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Engineering Scope</span>
                  <span className="text-xs text-zinc-300 text-right">End-to-End Full Stack</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-zinc-500 font-medium">Target Role</span>
                  <span className="text-xs text-zinc-200 text-right font-semibold">Software Engineering Intern</span>
                </div>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
