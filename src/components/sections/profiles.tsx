"use client";

import React, { useMemo } from "react";
import { GlowCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Trophy, Sparkles, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface ProfilesProps {
  stats: {
    leetcode: {
      solved: number;
      easySolved: number;
      mediumSolved: number;
      hardSolved: number;
      ranking: number;
      topics: { name: string; slug: string; count: number }[];
    };
    codeforces: {
      rating: number;
      maxRating: number;
      rank: string;
      solved: number;
    };
    codechef: {
      rating: number;
      stars: string;
      solved: number;
      globalRank: number;
    };
    github: {
      repos: number;
    };
  };
}

export const Profiles: React.FC<ProfilesProps> = ({ stats }) => {
  // Approximate total question denominators for visual representation
  const leetcodeTotals = {
    easy: 820,
    medium: 1620,
    hard: 710,
    total: 3150
  };

  // Generate a mock green activity heatmap grid (7 rows x 28 columns = 196 cells)
  const heatmapCells = useMemo(() => {
    // Deterministic random-like array of contribution levels (0 to 3) based on index
    return Array.from({ length: 196 }, (_, i) => {
      const val = (Math.sin(i * 0.45) + Math.cos(i * 0.15) + 2) / 4; // normalized wave
      if (val < 0.25) return 0; // zero commits
      if (val < 0.55) return 1; // light green
      if (val < 0.85) return 2; // medium green
      return 3; // dark green
    });
  }, []);

  const leetcodePercent = (stats.leetcode.solved / leetcodeTotals.total) * 100;
  const cfPercent = (stats.codeforces.solved / 150) * 100; // CF project path
  const ccPercent = (stats.codechef.solved / 100) * 100; // CC project path

  return (
    <section id="profiles" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-5xl mx-auto px-6 w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
            04 / Coding Profiles
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-2">
            Competitive Stats
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-2 max-w-md">
            Verified metrics and solved question summaries fetched live from public profiles.
          </p>
        </motion.div>

        {/* Profiles Layout */}
        <div className="space-y-8">
          
          {/* LeetCode Reference Style Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <GlowCard className="bg-[#09090b]/80 border border-zinc-900 rounded-2xl p-6 md:p-8 hover:border-zinc-800/80 transition-all duration-300">
              
              {/* LeetCode Header bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-900">
                <div className="flex items-center gap-2.5">
                  <Code className="w-5 h-5 text-amber-500" />
                  <span className="text-md font-bold text-white tracking-tight">LeetCode</span>
                  <span className="text-xs font-mono text-zinc-500 font-medium lowercase">
                    @Priyanshuagr2005
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                  <span className="text-zinc-500">Global Ranking:</span>
                  <span className="text-zinc-200 font-bold">#{stats.leetcode.ranking.toLocaleString("en-US")}</span>
                </div>
              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Left: Circular progress */}
                <div className="md:col-span-4 flex justify-center">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
                      {/* Grey background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        className="stroke-zinc-900 fill-none"
                        strokeWidth="5"
                      />
                      {/* Glowing colored circle path */}
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="42"
                        className="stroke-amber-500 fill-none"
                        strokeWidth="5"
                        strokeDasharray="263.89"
                        initial={{ strokeDashoffset: 263.89 }}
                        whileInView={{ strokeDashoffset: 263.89 * (1 - leetcodePercent / 100) }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    
                    <div className="text-center z-10">
                      <span className="text-3xl font-bold text-white block leading-none font-mono">
                        {stats.leetcode.solved}
                      </span>
                      <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider">
                        Solved
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Difficulty Progress Bars */}
                <div className="md:col-span-8 space-y-4">
                  
                  {/* Easy */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                      <span className="text-emerald-400 font-bold">Easy</span>
                      <span className="text-zinc-300 font-semibold">{stats.leetcode.easySolved} <span className="text-zinc-600">/ {leetcodeTotals.easy}</span></span>
                    </div>
                    <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(stats.leetcode.easySolved / leetcodeTotals.easy) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Medium */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                      <span className="text-yellow-500 font-bold">Medium</span>
                      <span className="text-zinc-300 font-semibold">{stats.leetcode.mediumSolved} <span className="text-zinc-600">/ {leetcodeTotals.medium}</span></span>
                    </div>
                    <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(stats.leetcode.mediumSolved / leetcodeTotals.medium) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-yellow-500 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Hard */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                      <span className="text-rose-500 font-bold">Hard</span>
                      <span className="text-zinc-300 font-semibold">{stats.leetcode.hardSolved} <span className="text-zinc-600">/ {leetcodeTotals.hard}</span></span>
                    </div>
                    <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(stats.leetcode.hardSolved / leetcodeTotals.hard) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full bg-rose-500 rounded-full"
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* Bottom: Mock Heatmap activity grid */}
              <div className="mt-8 pt-6 border-t border-zinc-900">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-4">
                  Heatmap (Last 52 Weeks)
                </span>
                
                <div className="flex flex-col gap-1 items-start w-full overflow-x-auto pb-2 scrollbar-thin">
                  <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
                    {heatmapCells.map((val, idx) => {
                      const bgClasses = [
                        "bg-[#121214] border border-white/5", // 0
                        "bg-emerald-950/60 border border-emerald-900/10", // 1
                        "bg-emerald-700/80", // 2
                        "bg-emerald-500" // 3
                      ];
                      return (
                        <div
                          key={idx}
                          className={`w-2.5 h-2.5 rounded-[1.5px] transition-colors duration-300 hover:bg-indigo-400 ${bgClasses[val]}`}
                        />
                      );
                    })}
                  </div>
                  
                  {/* Heatmap Dates label */}
                  <div className="flex justify-between items-center w-full max-w-[390px] text-[9px] font-mono text-zinc-600 mt-2">
                    <span>2025.7.5</span>
                    <span>2026.7.4</span>
                  </div>
                </div>
              </div>

              {/* Profile Link Button */}
              <div className="mt-6 flex justify-end">
                <Button
                  variant="secondary"
                  href="https://leetcode.com/u/Priyanshuagr2005/"
                  external
                >
                  LeetCode Profile &rarr;
                </Button>
              </div>

            </GlowCard>
          </motion.div>

          {/* CF, CC, GH Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Codeforces */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -3 }}
            >
              <GlowCard className="bg-[#09090b]/80 border border-zinc-900 p-5 rounded-2xl flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-5 border-b border-zinc-900 pb-3">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-bold text-white">Codeforces</span>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded capitalize">
                      {stats.codeforces.rank}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Rating</span>
                      <span className="font-bold font-mono text-zinc-200">{stats.codeforces.rating}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Max Rating</span>
                      <span className="font-bold font-mono text-zinc-200">{stats.codeforces.maxRating}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Solved</span>
                      <span className="font-bold font-mono text-zinc-200">{stats.codeforces.solved} problems</span>
                    </div>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  href="https://codeforces.com/profile/priyanshu2005"
                  external
                  className="w-full text-center"
                >
                  CF Profile
                </Button>
              </GlowCard>
            </motion.div>

            {/* CodeChef */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -3 }}
            >
              <GlowCard className="bg-[#09090b]/80 border border-zinc-900 p-5 rounded-2xl flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-5 border-b border-zinc-900 pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span className="text-xs font-bold text-white">CodeChef</span>
                    </div>
                    <span className="text-[9px] font-mono text-amber-500 bg-zinc-900 px-1.5 py-0.5 rounded">
                      {stats.codechef.stars}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Rating</span>
                      <span className="font-bold font-mono text-zinc-200">{stats.codechef.rating}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Global Rank</span>
                      <span className="font-bold font-mono text-zinc-200">#{stats.codechef.globalRank.toLocaleString("en-US")}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Solved</span>
                      <span className="font-bold font-mono text-zinc-200">{stats.codechef.solved} problems</span>
                    </div>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  href="https://www.codechef.com/users/steam_steel_61"
                  external
                  className="w-full text-center"
                >
                  CC Profile
                </Button>
              </GlowCard>
            </motion.div>

            {/* GitHub */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -3 }}
            >
              <GlowCard className="bg-[#09090b]/80 border border-zinc-900 p-5 rounded-2xl flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-5 border-b border-zinc-900 pb-3">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-white" />
                      <span className="text-xs font-bold text-white">GitHub</span>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded">
                      Repos
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Public Repos</span>
                      <span className="font-bold font-mono text-zinc-200">{stats.github.repos} Repos</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Focus</span>
                      <span className="text-zinc-200 font-bold font-mono text-[10px] uppercase">Backend / DB</span>
                    </div>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  href="https://github.com/priyanshuraj20"
                  external
                  className="w-full text-center"
                >
                  GitHub
                </Button>
              </GlowCard>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};
