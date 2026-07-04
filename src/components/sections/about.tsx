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
            Why I build backend systems
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Natural Bio */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-zinc-400 text-sm md:text-base leading-relaxed"
          >
            <p>
              I started my programming journey by solving algorithms on paper, translating logic into Java, and exploring data structures. What kept me hooked was not just syntax, but the satisfaction of seeing a system holding real data and solving concrete problems correctly.
            </p>
            <p>
              That's why I gravitated towards backend-focused full-stack development. I enjoy the layer of software where correctness, structure, and database integrity matter. Every application I work on is an opportunity to design REST APIs, handle database queries, and integrate robust external dependencies.
            </p>
            <p>
              Rather than just following tutorials, I focus on building functional projects that resolve specific needs. Whether it's healthcare clinic coordination, translations, or travel routing, I ensure the underlying data flows are structured and API endpoints are reliable.
            </p>
            <p>
              I am currently a Computer Science undergraduate student at Parul University. I spend my time daily writing Java DSA solutions, studying core computer science fundamentals, and building full-stack applications using Node.js, Express, PostgreSQL, and Next.js.
            </p>
          </motion.div>

          {/* Right Column: Fact List Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <GlowCard className="bg-zinc-950/40 border border-white/5 p-6 rounded-xl">
              <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider mb-5 font-mono">
                Academic & Profile Facts
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Education</span>
                  <span className="text-xs text-zinc-300 text-right">Parul University</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Degree</span>
                  <span className="text-xs text-zinc-300 text-right">Bachelor of Computer Science</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Timeline</span>
                  <span className="text-xs text-zinc-300 text-right">May 2024 – Present</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">CGPA</span>
                  <span className="text-xs text-zinc-300 text-right">8.72 / 10.00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Primary Focus</span>
                  <span className="text-xs text-zinc-300 text-right">Backend & APIs</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-500 font-medium">Coursework</span>
                  <span className="text-xs text-zinc-300 text-right max-w-[200px] leading-normal">
                    DSA, OOP, DBMS, Operating Systems
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-zinc-500 font-medium">Based In</span>
                  <span className="text-xs text-zinc-300 text-right">India</span>
                </div>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
