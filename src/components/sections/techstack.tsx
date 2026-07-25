"use client";

import React, { useState } from "react";
import { GlowCard } from "@/components/ui/card";
import { motion } from "framer-motion";

interface Skill {
  name: string;
  category: "languages" | "frontend" | "backend" | "tools";
  color: string;
  svg: React.ReactNode;
}

const skills: Skill[] = [
  {
    name: "Java",
    category: "languages",
    color: "hover:text-[#e76f00] hover:border-[#e76f00]/30 hover:bg-[#e76f00]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Steam paths */}
        <path d="M14.382 5.92c-.37-.872-1.127-1.464-1.127-1.464s.229.897.026 1.488c-.287.838-1.077 1.636-.576 2.656.326.666 1.139.92 1.341 1.64.204.724-.237 1.46-.237 1.46s.69-1.076.286-1.87c-.443-.872-1.096-1.282-1.096-2.148 0-.86.974-1.346 1.383-1.762z" fill="#f89820" />
        <path d="M11.516 3.12c-.287-.872-.943-1.464-.943-1.464s.17.897.013 1.488c-.235.838-.88 1.636-.459 2.656.262.666.924.92 1.09 1.64.164.724-.197 1.46-.197 1.46s.562-1.076.233-1.87c-.36-.872-.897-1.282-.897-2.148 0-.86.794-1.346 1.14-1.762z" fill="#ea2d2e" />
        {/* Coffee cup base */}
        <path d="M6.096 15.352c-.655 0-1.127.185-1.428.55-.262.32-.34.723-.236 1.185.197.876.996 1.48 1.942 1.48.656 0 1.128-.184 1.429-.548.263-.32.34-.724.237-1.186-.197-.876-.997-1.48-1.944-1.48z" fill="#007396"/>
        <path d="M19.923 14.125c-.213-.674-.693-1.139-1.298-1.442-.605-.304-1.3-.42-1.956-.42H7.2c-.656 0-1.35.116-1.956.42-.605.303-1.085.768-1.298 1.442-.236.75-.122 1.554.27 2.196.393.642.996 1.107 1.652 1.41a6.666 6.666 0 003.336.545c1.139 0 2.279-.116 3.398-.242a20.082 20.082 0 005.155.086c.656-.058 1.3-.237 1.833-.538.534-.304.996-.768 1.226-1.41a3.02 3.02 0 00.107-2.196v-.06z" fill="#007396"/>
      </svg>
    )
  },
  {
    name: "Python",
    category: "languages",
    color: "hover:text-[#3776ab] hover:border-[#3776ab]/30 hover:bg-[#3776ab]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M11.916 0C5.69 0 6.074 2.7 6.074 2.7l.006 2.793h5.928v.838H3.774S0 5.86 0 12.115c0 6.255 3.3.6 6.002 6.002h3.582v-2.855s-.19-3.4 3.342-3.4h5.71s3.15.06 3.15-3.09V6.074S22.25 0 11.916 0zm-3.09 1.84a1.08 1.08 0 1 1 0 2.16 1.08 1.08 0 0 1 0-2.16z" fill="#3776AB"/>
        <path d="M12.084 24c6.226 0 5.842-2.7 5.842-2.7l-.006-2.793h-5.928v-.838h8.232S24 18.14 24 11.885c0-6.255-3.3-.6-6.002-6.002h-3.582v2.855s.19 3.4-3.342 3.4h-5.71s-3.15-.06-3.15 3.09v2.793S1.75 24 12.084 24zm3.09-1.84a1.08 1.08 0 1 1 0-2.16 1.08 1.08 0 0 1 0 2.16z" fill="#FFD43B"/>
      </svg>
    )
  },
  {
    name: "JavaScript",
    category: "languages",
    color: "hover:text-[#f7df1e] hover:border-[#f7df1e]/30 hover:bg-[#f7df1e]/5",
    svg: (
      <svg className="w-6.5 h-6.5 rounded-[4px] overflow-hidden transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="2" fill="#F7DF1E"/>
        <path d="M12.162 14.216c.38.193.924.417 1.67.67.92.308 1.611.646 2.072 1.015.461.368.808.83 1.042 1.385.234.556.35 1.218.35 1.988 0 1.25-.443 2.217-1.327 2.905-.884.688-2.057 1.032-3.52 1.032-1.282 0-2.36-.26-3.234-.78v-2.274c.954.67 1.979 1.004 3.076 1.004.72 0 1.284-.153 1.69-.459.406-.306.61-.758.61-1.356 0-.39-.104-.707-.312-.953-.208-.246-.503-.463-.884-.652-.38-.188-.938-.403-1.67-.643-.884-.29-1.554-.606-2.011-.947a3.523 3.523 0 0 1-1.206-1.564c-.267-.615-.4-1.312-.4-2.09 0-1.173.418-2.096 1.253-2.77C13.535 5.815 14.6 5.5 16.05 5.5c1.176 0 2.203.228 3.08.683v2.18c-.894-.572-1.84-.858-2.842-.858-.646 0-1.157.142-1.533.427-.376.285-.564.685-.564 1.2 0 .338.093.619.278.843.185.224.462.433.83.627z" fill="black"/>
        <path d="M9.8 12.162h2.362v7.027H9.8v-7.027z" fill="black"/>
      </svg>
    )
  },
  {
    name: "React",
    category: "frontend",
    color: "hover:text-[#61dafb] hover:border-[#61dafb]/30 hover:bg-[#61dafb]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  },
  {
    name: "Next.js",
    category: "frontend",
    color: "hover:text-white hover:border-white/30 hover:bg-white/5",
    svg: (
      <svg className="w-6.5 h-6.5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="12" fill="black" stroke="white" strokeWidth="1.2"/>
        <path d="M18.244 20.04L9.123 8.4H7.2v8.4h1.72V10.74l7.984 10.14c.488-.36.936-.78 1.34-1.24zM15.48 8.4h1.72v5.28h-1.72V8.4z" fill="white"/>
      </svg>
    )
  },
  {
    name: "TailwindCSS",
    category: "frontend",
    color: "hover:text-[#38bdf8] hover:border-[#38bdf8]/30 hover:bg-[#38bdf8]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19 12.001 19c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" fill="#38BDF8" />
      </svg>
    )
  },
  {
    name: "FastAPI",
    category: "backend",
    color: "hover:text-[#009688] hover:border-[#009688]/30 hover:bg-[#009688]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm.82 5.06l4.64 6.96h-3.84l.84 6.92-4.64-6.96h3.84l-.84-6.92z" fill="#009688"/>
      </svg>
    )
  },
  {
    name: "Node.js",
    category: "backend",
    color: "hover:text-[#339933] hover:border-[#339933]/30 hover:bg-[#339933]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5c-2.48 0-4.5-2.02-4.5-4.5s2.02-4.5 4.5-4.5 4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5zm0-7c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5zm5.5 2.5c0 3.03-2.47 5.5-5.5 5.5s-5.5-2.47-5.5-5.5 2.47-5.5 5.5-5.5 5.5 2.47 5.5 5.5z" fill="#339933" />
      </svg>
    )
  },
  {
    name: "Express.js",
    category: "backend",
    color: "hover:text-zinc-200 hover:border-zinc-200/30 hover:bg-zinc-200/5",
    svg: (
      <span className="text-[9px] px-2 py-0.5 border border-zinc-700 bg-zinc-950 font-mono font-bold tracking-tight transition-transform duration-300 group-hover:scale-110 uppercase text-zinc-300 rounded-[3px]">
        Express
      </span>
    )
  },
  {
    name: "Upstash Redis",
    category: "backend",
    color: "hover:text-[#dc382d] hover:border-[#dc382d]/30 hover:bg-[#dc382d]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M22.7 14.3l-10-5.8c-.4-.2-.9-.2-1.3 0l-10 5.8c-.4.2-.7.7-.7 1.2v3.7c0 .5.3.9.7 1.2l10 5.8c.2.1.4.2.7.2.2 0 .4-.1.7-.2l10-5.8c.4-.2.7-.7.7-1.2v-3.7c0-.5-.3-.9-.7-1.2z" fill="#DC382D"/>
        <path d="M12 2.3L2 8.1l10 5.8 10-5.8-10-5.8z" fill="#A41E11"/>
      </svg>
    )
  },
  {
    name: "Supabase",
    category: "backend",
    color: "hover:text-[#3ecf8e] hover:border-[#3ecf8e]/30 hover:bg-[#3ecf8e]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.35 21.75c-.56.66-1.63.26-1.63-.6v-8.15h8.21c.88 0 1.34 1.05.74 1.7L13.35 21.75z" fill="#3ECF8E" />
        <path d="M10.65 2.25c.56-.66 1.63-.26 1.63.6v8.15H4.07c-.88 0-1.34-1.05-.74-1.7L10.65 2.25z" fill="#3ECF8E" fillOpacity="0.7" />
      </svg>
    )
  },
  {
    name: "MongoDB",
    category: "backend",
    color: "hover:text-[#47a248] hover:border-[#47a248]/30 hover:bg-[#47a248]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        {/* Detailed leaf paths */}
        <path d="M12 1.5c-3.15 4.55-5.5 8.75-5.5 11.5 0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5c0-2.75-2.35-6.95-5.5-11.5zm0 15.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#47A248" />
        <path d="M12 1.5v15.5c.8-.8 1.5-2 1.5-3.5 0-2-.7-4.5-1.5-12z" fill="#589636" />
      </svg>
    )
  },
  {
    name: "PostgreSQL",
    category: "backend",
    color: "hover:text-[#4169e1] hover:border-[#4169e1]/30 hover:bg-[#4169e1]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.5 14.5h-5v-1h5v1zm0-2h-5v-1h5v1zm1.5-2h-6.5v-1H16v1zm0-2h-6.5v-1H16v1z" fill="#4169E1" />
      </svg>
    )
  },
  {
    name: "Prisma ORM",
    category: "backend",
    color: "hover:text-indigo-400 hover:border-indigo-400/30 hover:bg-indigo-400/5",
    svg: (
      <svg className="w-6.5 h-6.5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.69l5.66 9.8L12 21.31l-5.66-8.82L12 2.69M12 0L3.79 12.83 12 24l8.21-11.17L12 0z" fill="#0C344B" />
        <path d="M12 2.69L6.34 12.49 12 21.31v-18.62z" fill="#16A34A" />
      </svg>
    )
  },
  {
    name: "Docker",
    category: "tools",
    color: "hover:text-[#2496ed] hover:border-[#2496ed]/30 hover:bg-[#2496ed]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185m-2.954-5.43h2.118a.185.185 0 00.186-.186V3.575a.185.185 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m0 2.716h2.118a.185.185 0 00.186-.186V6.29a.185.185 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.955 2.714h2.119a.186.186 0 00.185-.185V9.006a.185.185 0 00-.185-.186H8.074a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185m0-2.715h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H8.074a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m0-2.716h2.119a.186.186 0 00.185-.186V3.575a.186.186 0 00-.185-.185H8.074a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.955 5.431h2.119a.186.186 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185m0-2.715h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.119a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.954 2.715h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.165a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185M.016 12.441c.148 1.764 1.096 3.197 2.658 4.225 1.76 1.157 3.978 1.626 6.07 1.626 5.42 0 10.158-3.056 12.016-7.854.218-.046.433-.102.646-.17 1.341-.43 2.215-1.464 2.594-2.723-1.026.068-1.99-.214-2.738-.767-.34-.251-.606-.572-.816-.94-.882.26-1.802.39-2.748.39H.016z" fill="#2496ED"/>
      </svg>
    )
  },
  {
    name: "LangChain",
    category: "tools",
    color: "hover:text-[#1cbf78] hover:border-[#1cbf78]/30 hover:bg-[#1cbf78]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" stroke="#1CBF78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    name: "LangGraph",
    category: "tools",
    color: "hover:text-[#f97316] hover:border-[#f97316]/30 hover:bg-[#f97316]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="12" r="3" fill="#F97316"/>
        <circle cx="19" cy="6" r="3" fill="#F97316"/>
        <circle cx="19" cy="18" r="3" fill="#F97316"/>
        <path d="M7.8 10.6l8.4-3.2M7.8 13.4l8.4 3.2" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    name: "Git",
    category: "tools",
    color: "hover:text-[#f05032] hover:border-[#f05032]/30 hover:bg-[#f05032]/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M23.384 11.41L12.59.616a1.686 1.686 0 0 0-2.384 0l-1.84 1.84 3.498 3.498a3.14 3.14 0 0 1 3.513.565c.9.882 1.085 2.193.565 3.255l3.49 3.49c1.062-.52 2.373-.335 3.255.565a3.143 3.143 0 0 1 0 4.436c-1.226 1.225-3.21 1.225-4.436 0a3.143 3.143 0 0 1-.565-3.513l-3.49-3.49a3.14 3.14 0 0 1-3.255-.565 3.14 3.14 0 0 1-.565-3.255L8.47 6.467l-6.096 6.097a1.686 1.686 0 0 0 0 2.384l10.794 10.794c.658.658 1.726.658 2.384 0l10.794-10.794a1.686 1.686 0 0 0 0-2.384v.003z" fill="#F05032" />
      </svg>
    )
  },
  {
    name: "GitHub",
    category: "tools",
    color: "hover:text-white hover:border-white/30 hover:bg-white/5",
    svg: (
      <svg className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fill="#E6EDF3" />
      </svg>
    )
  },
  {
    name: "Vercel",
    category: "tools",
    color: "hover:text-white hover:border-white/30 hover:bg-white/5",
    svg: (
      <svg className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path d="M24 22.525H0L12 1.475l12 21.05z" fill="white" />
      </svg>
    )
  }
];

export const TechStack: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "languages" | "frontend" | "backend" | "tools">("all");

  const filteredSkills = skills.filter(
    (skill) => filter === "all" || skill.category === filter
  );

  const categories = [
    { id: "all", name: "All Stack" },
    { id: "languages", name: "Languages" },
    { id: "frontend", name: "Frontend" },
    { id: "backend", name: "Backend / DB" },
    { id: "tools", name: "Tools & Deploy" }
  ] as const;

  return (
    <section id="stack" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
            03 / Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-2 font-sans">
            What I build with
          </h2>
          <p className="text-zinc-500 text-sm md:text-base mt-2 max-w-lg font-sans">
            Technologies I have actually used in development. No buzzwords, no exaggerations.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center gap-2 mb-8 border-b border-white/5 pb-4"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`text-xs font-mono px-3.5 py-1.5 rounded-lg border transition-all duration-200 cursor-pointer ${
                filter === cat.id
                  ? "bg-zinc-100 text-zinc-950 border-white/10"
                  : "bg-zinc-950/20 text-zinc-400 border-white/5 hover:text-zinc-200 hover:border-white/10"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 5) * 0.05 }}
              whileHover={{ scale: 1.03 }}
            >
              <GlowCard
                className={`group flex flex-col items-center justify-center p-6 text-center bg-zinc-950/20 border border-white/5 rounded-xl transition-all duration-300 text-zinc-400 ${skill.color}`}
              >
                {/* Icons are styled in their original brand colors directly */}
                <div className="mb-3.5 flex items-center justify-center min-h-[32px]">
                  {skill.svg}
                </div>
                <span className="text-xs font-semibold text-zinc-300 group-hover:text-zinc-100 transition-colors font-sans">
                  {skill.name}
                </span>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
