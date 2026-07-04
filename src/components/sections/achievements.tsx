"use client";

import React from "react";
import Image from "next/image";
import { GlowCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Calendar, Sparkles, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

interface Milestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  icon: React.ReactNode;
  tags: string[];
}

const milestones: Milestone[] = [
  {
    year: "2026",
    title: "Algorithm Mastery & Academic Focus",
    subtitle: "Parul University Academic Progress",
    description: "Maintained a 8.72 CPI in Computer Science and surpassed a milestone of 600+ solved algorithmic problems in Java DSA. Focused heavily on relational databases (SQL) and operating systems concepts.",
    icon: <GraduationCap className="w-4 h-4 text-indigo-400" />,
    tags: ["Java DSA", "OS / DBMS", "8.72 CPI"]
  },
  {
    year: "2025",
    title: "Podium Contest Finish — 3rd Rank",
    subtitle: "Enginow Coding Competition (Unstop)",
    description: "Secured 3rd Rank globally out of hundreds of participants in a fast-paced algorithmic programming contest. Developed optimal solutions utilizing complex graph algorithms and hash maps.",
    image: "/achievement_unstop.png",
    icon: <Trophy className="w-4 h-4 text-amber-400" />,
    tags: ["Competitive Programming", "Algorithms", "Unstop Podium"]
  },
  {
    year: "2024",
    title: "National Hackathon Finalist Collaborations",
    subtitle: "Smart India Hackathon & Odoo Hackathon",
    description: "Collaborated in teams to deliver production-ready software solutions under strict 36-hour timelines. Personally spearheaded PostgreSQL database modeling and Express.js backend REST API integrations.",
    image: "/achievement_hackathon.png",
    icon: <Sparkles className="w-4 h-4 text-teal-400" />,
    tags: ["Hackathons", "REST APIs", "Team Collaboration"]
  }
];

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-4xl mx-auto px-6 w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
            05 / Chronology
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-2">
            Timeline Milestones
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-2">
            Verified competitive milestones and software engineering project credentials.
          </p>
        </motion.div>

        {/* Timeline Path */}
        <div className="relative border-l border-zinc-900 ml-4 md:ml-32 space-y-12">
          {milestones.map((mil, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-6 md:pl-8 group"
            >
              {/* Year Tag Left Side (Desktop Only) */}
              <div className="absolute right-full mr-8 top-1.5 hidden md:flex items-center gap-1.5 text-zinc-500 text-sm font-mono font-bold group-hover:text-indigo-400 transition-colors">
                <Calendar className="w-3.5 h-3.5" />
                <span>{mil.year}</span>
              </div>

              {/* Glowing node point on the timeline line */}
              <div className="absolute -left-[9.5px] top-1.5 w-4.5 h-4.5 rounded-full border border-zinc-800 bg-[#000000] flex items-center justify-center group-hover:border-indigo-500 group-hover:shadow-[0_0_8px_#6366f1] transition-all">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-indigo-500 transition-colors" />
              </div>

              {/* Year Label for Mobile View */}
              <div className="flex items-center gap-1 text-[10px] font-mono text-indigo-400 font-bold mb-1 md:hidden">
                <Calendar className="w-3 h-3" />
                <span>{mil.year}</span>
              </div>

              {/* Milestone Details Card */}
              <GlowCard className="bg-[#09090b]/40 border border-zinc-900/60 p-6 rounded-xl hover:border-zinc-800 transition-all duration-300">
                <div className="flex items-center gap-2 mb-3">
                  {mil.icon}
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    {mil.subtitle}
                  </span>
                </div>

                <h3 className="text-md font-bold text-white tracking-tight mb-3 group-hover:text-indigo-400 transition-colors">
                  {mil.title}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed mb-5">
                  {mil.description}
                </p>

                {/* Tags list */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {mil.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono text-zinc-500 bg-zinc-950 border border-zinc-900 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Inline Screenshot panel (only if image exists) */}
                {mil.image && (
                  <div className="relative w-full h-[180px] sm:h-[220px] rounded-lg overflow-hidden border border-zinc-900 bg-zinc-950 mt-4">
                    <Image
                      src={mil.image}
                      alt={mil.title}
                      fill
                      sizes="(max-w-768px) 100vw, 600px"
                      className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                )}
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
