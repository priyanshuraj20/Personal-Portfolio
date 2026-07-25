"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Film, Layers, AlertCircle } from "lucide-react";
import { GlowCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ProjectData {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  problem: string;
  solution: string;
  architecture: string[];
  githubUrl: string;
  liveUrl?: string;
  demoUrl?: string;
  isPrivate?: boolean;
}

const projects: ProjectData[] = [
  {
    id: "vyaparai",
    title: "VyaparAI",
    description: "Production-grade Agentic AI WhatsApp Business Ledger Assistant handling natural language, customer accounting, handwritten OCR bills, and voice notes.",
    image: "/vyaparai.png",
    tags: ["Agentic AI", "Python 3.12", "FastAPI", "PostgreSQL", "Upstash Redis", "Docker", "WhatsApp API", "Groq"],
    problem: "Small business owners struggle with manual accounting apps requiring tedious form filling, leading to record-keeping friction and untracked credit ledger balances.",
    solution: "Built a conversational WhatsApp assistant powered by an Agentic AI Planner tool-calling loop that handles Hinglish/English intent, parses handwritten OCR bills, transcribes Whisper voice notes, and manages temporary confirmation state in Upstash Redis.",
    architecture: [
      "FastAPI backend consuming Meta Cloud WhatsApp Webhooks, routing inputs to OpenRouter Agentic Planner for multi-step tool execution.",
      "PostgreSQL (SQLAlchemy + AsyncPG) as the immutable source of truth paired with Upstash Redis for temporary 5-min confirmation states & deduplication.",
      "Groq Llama 3.1 response refiner formatting structured business ledger cards, and OpenAI Whisper API processing audio voice commands."
    ],
    githubUrl: "https://github.com/priyanshuraj20/VyaparAi",
    liveUrl: "https://vyaparai-jgo7.onrender.com/",
    isPrivate: false
  },
  {
    id: "moleculeiq",
    title: "MoleculeIQ",
    description: "AI-powered pharmaceutical research intelligence platform accelerating drug repurposing discovery through autonomous agentic pipelines.",
    image: "/moleculeiq.png",
    tags: ["React 18", "FastAPI", "LangGraph", "Upstash Redis", "Supabase", "Google OAuth", "TailwindCSS"],
    problem: "Traditional pharmaceutical research requires manually searching fragmented databases across clinical trials, scientific literature, patent offices, and financial markets.",
    solution: "Deploys 4 autonomous AI research agents in parallel via LangGraph to synthesize multi-domain evidence into a 0–100 Commercial Opportunity Score, real-time SSE streams, PDF exports, and structured JSON reports.",
    architecture: [
      "FastAPI backend orchestrates a 4-agent LangGraph workflow for parallel clinical, scientific literature, patent landscape, and market analysis.",
      "Upstash Redis caching (24h TTL) and Server-Sent Events (SSE) deliver real-time agent progress streaming and low-latency cache hits.",
      "Google OAuth 2.0 & PyJWT authentication integrated with Supabase PostgreSQL for secure identity management."
    ],
    githubUrl: "https://github.com/priyanshuraj20/MoleculeIq",
    liveUrl: "https://molecule-iq.vercel.app",
    isPrivate: false
  },
  {
    id: "healthbridge",
    title: "HealthBridge",
    description: "A full-stack unified healthcare access & affordability platform connecting patients, hospitals, and telemedicine consults.",
    image: "/aiHealthcare.png",
    tags: ["React.js", "Express.js", "PostgreSQL", "Prisma", "VideoSDK", "Razorpay"],
    problem: "Patients frequently experience fragmented medical histories, lack of remote telemedicine portals, and non-transparent medical cost comparisons.",
    solution: "Developed an integrated healthcare coordinator with patient/doctor dashboards, WebRTC video consultations, secure digital prescriptions, and an eligibility check portal.",
    architecture: [
      "Express REST API serving role-based CRUD services for patients, doctors, and hospital administrators.",
      "Database schema built on PostgreSQL and managed via Prisma ORM for relational record handling.",
      "VideoSDK integrations handle real-time WebRTC channels, and Razorpay handles payments."
    ],
    githubUrl: "https://github.com/priyanshuraj20/HealthBridge-AI-powered-Healthcare-Access-Hospital-Management-Platform",
    liveUrl: "https://hospital-appointment-app-steel.vercel.app",
    demoUrl: "https://drive.google.com/file/d/1bmlLiMEdskNoVshI_fvixRYZtDu9yvU5/view?usp=drive_link",
    isPrivate: false
  },
  {
    id: "travelloop",
    title: "TravelLoop",
    description: "A collaborative multi-destination travel planner, itinerary scheduling, and expense manager.",
    image: "/travelloop.png",
    tags: ["Next.js", "Express.js", "MongoDB", "Node.js", "TailwindCSS"],
    problem: "Mapping complex travel routes and syncing schedules with budget tracking typically requires hopping between multiple apps.",
    solution: "Created an all-in-one trip planner that supports multi-day itinerary mapping, interactive maps, and budget tracking.",
    architecture: [
      "Next.js client syncing state updates with a Node/Express REST API.",
      "MongoDB database structure storing flexible daily itinerary records, costs, and collaborative travel lists."
    ],
    githubUrl: "https://github.com/priyanshuraj20/TravelLoop-Collaborative-Trip-Itinerary-Planner-Expense-Tracker",
    liveUrl: "https://travel-loop-beta.vercel.app/",
    demoUrl: "https://drive.google.com/file/d/1BLInizVVRW1weTKAKJhI_LMZP6vbv7GW/view?usp=drive_link",
    isPrivate: true
  },
  {
    id: "voxaai",
    title: "Voxa AI",
    description: "Real-time AI speech translation and document parsing platform with low-latency audio pipes.",
    image: "/voxaai.png",
    tags: ["Next.js", "FastAPI", "WebSockets", "Groq Whisper", "Azure Translator", "ElevenLabs"],
    problem: "Real-time audio translation and file transcription pipelines are difficult to run with low latencies on browsers.",
    solution: "Designed an asynchronous streaming system leveraging WebSockets to handle stream-to-text-to-voice pipelines concurrently.",
    architecture: [
      "FastAPI service implementing WebSockets and Server-Sent Events (SSE) for raw client audio parsing.",
      "Whisper API translates streaming audio chunks, feeding translation endpoints in real-time.",
      "Synthesized audio feedback utilizing ElevenLabs streams text-to-speech directly back to the listener."
    ],
    githubUrl: "https://github.com/priyanshuraj20",
    liveUrl: "https://voxa-ai-two.vercel.app/",
    demoUrl: "https://drive.google.com/file/d/1fnVjy_F1dfgKy0epVQU4JWQS-n90_xxx/view?usp=drive_link",
    isPrivate: true
  },
  {
    id: "dentwise",
    title: "DentWise",
    description: "Modern SaaS dashboard for digital dental clinic management, scheduling operations, and patient charting.",
    image: "/dentwise.png",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "TailwindCSS"],
    problem: "Dental practices struggle with disjointed administrative platforms for scheduling appointments and digitizing treatment reports.",
    solution: "Built a consolidated SaaS system supporting clinical calendar syncs, patient charts, treatment plans, and operational metrics.",
    architecture: [
      "React dashboard managing clinical workflows, doctor assignments, and appointment slots.",
      "Express.js backend utilizing MongoDB to store clinical records, treatments, and operational statistics."
    ],
    githubUrl: "https://github.com/priyanshuraj20",
    liveUrl: "https://www.dentwise.live/",
    demoUrl: undefined,
    isPrivate: true
  },
  {
    id: "ratelimiter",
    title: "Promise Them Nothing Twice",
    description: "Built for Trilogy Innovations' Internship Round (100% AI-Generated Codebase): A distributed Token Bucket rate limiter engineered entirely using AI agentic workflows (ChatGPT & Antigravity AI).",
    image: "/ratelimiter.png",
    tags: ["Java 21", "Spring Boot", "Redis 7", "Redis Lua", "100% AI Built", "Nginx", "Docker"],
    problem: "Assigned by Trilogy Innovations for their internship evaluation: Enforce deterministic per-customer API quotas across multi-instance Spring Boot nodes with dynamic batch windows, built 100% using AI capabilities.",
    solution: "Entire system architecture, atomic Redis Lua scripts, Spring Boot services, Nginx load balancer, and test harness were designed and implemented 100% through AI agents with documented session transcripts.",
    architecture: [
      "100% AI-Engineered Codebase for Trilogy Innovations' internship round, featuring complete session logs of prompt trajectories (ChatGPT & Antigravity AI).",
      "Nginx load balancer routing stateless HTTP requests across 3 Spring Boot nodes backed by atomic Redis Lua script evaluation.",
      "Java 21 virtual-thread load harness verifying multi-scenario quota boundaries (60 RPM, 300 RPM, 1200 RPM) across distributed nodes."
    ],
    githubUrl: "https://github.com/priyanshuraj20/ti-assignment-promise-them-nothin/tree/main/submissions/priyanshuraj20/promise-them-nothing-twice/",
    isPrivate: false
  }
];

export const Projects: React.FC = () => {
  const [activeTabs, setActiveTabs] = useState<Record<string, "overview" | "details" | "architecture">>(
    projects.reduce((acc, p) => ({ ...acc, [p.id]: "overview" }), {})
  );

  const setTab = (projectId: string, tab: "overview" | "details" | "architecture") => {
    setActiveTabs(prev => ({ ...prev, [projectId]: tab }));
  };

  return (
    <section id="projects" className="py-24 relative bg-transparent">
      <div className="max-w-5xl mx-auto px-6 w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
            02 / Featured Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-2">
            Selected Builds
          </h2>
          <p className="text-zinc-500 text-sm md:text-base mt-2 max-w-lg">
            Real products built to solve functional engineering bottlenecks, described truthfully.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project, index) => {
            const currentTab = activeTabs[project.id] || "overview";
            
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
              >
                <GlowCard className="flex flex-col h-full bg-zinc-950/20 border border-white/5 p-6 rounded-xl hover:border-white/10 transition-all duration-300 p-0">
                  {/* Project Image Panel */}
                  <div className="relative w-full h-[180px] rounded-lg overflow-hidden bg-zinc-900 border border-white/5 mb-6 flex items-center justify-center">
                    {project.image.endsWith(".svg") ? (
                      <div className="flex flex-col items-center gap-3 opacity-30 select-none">
                        <Layers className="w-10 h-10 text-zinc-400" />
                        <span className="text-[10px] font-mono tracking-wider">Itinerary SaaS Mockup</span>
                      </div>
                    ) : (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-w-768px) 100vw, 500px"
                        className="object-cover"
                      />
                    )}
                    {project.isPrivate && (
                      <div className="absolute top-3 right-3 bg-zinc-950/80 backdrop-blur-md border border-white/5 text-[9px] text-zinc-400 px-2 py-0.5 rounded font-mono uppercase tracking-wider">
                        Private Codebase
                      </div>
                    )}
                  </div>

                  {/* Info & Navigation Tabs */}
                  <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    
                    {/* Small tabs */}
                    <div className="flex items-center gap-1">
                      {(["overview", "details", "architecture"] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setTab(project.id, tab)}
                          className={`text-[10px] uppercase font-mono tracking-wider px-2 py-1 rounded transition-colors cursor-pointer ${
                            currentTab === tab
                              ? "bg-white/5 text-indigo-400 font-semibold"
                              : "text-zinc-500 hover:text-zinc-300"
                          }`}
                        >
                          {tab === "details" ? "Problem" : tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Content Pane with Framer Motion Switch */}
                  <div className="flex-grow mb-6 min-h-[140px] text-xs leading-relaxed text-zinc-400 overflow-hidden relative">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentTab}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="h-full"
                      >
                        {currentTab === "overview" && (
                          <div className="space-y-4">
                            <p className="text-zinc-300 leading-relaxed text-xs">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="bg-zinc-900 border border-white/5 text-zinc-400 px-2 py-0.5 rounded text-[10px] font-medium"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {currentTab === "details" && (
                          <div className="space-y-3">
                            <div>
                              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                                The Problem
                              </span>
                              <p className="text-zinc-300">
                                {project.problem}
                              </p>
                            </div>
                            <div>
                              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                                The Solution
                              </span>
                              <p className="text-zinc-300">
                                {project.solution}
                              </p>
                            </div>
                          </div>
                        )}

                        {currentTab === "architecture" && (
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                              System Architecture
                            </span>
                            <ul className="space-y-2">
                              {project.architecture.map((item, idx) => (
                                <li key={idx} className="flex gap-2 items-start text-zinc-300">
                                  <span className="text-indigo-400 font-bold font-mono mt-0.5">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Bottom CTA Row */}
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/5">
                    {/* GitHub Button */}
                    <Button
                      variant="secondary"
                      href={project.githubUrl}
                      external
                      className="!py-1.5 !text-[11px] flex gap-1.5 justify-center"
                      title={project.isPrivate ? "View profile (codebase is private)" : "View source code"}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>{project.isPrivate ? "Profile" : "Code"}</span>
                    </Button>

                    {/* Live Button */}
                    {project.liveUrl ? (
                      <Button
                        variant="primary"
                        href={project.liveUrl}
                        external
                        className="!py-1.5 !text-[11px] flex gap-1.5 justify-center"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live App</span>
                      </Button>
                    ) : (
                      <div className="flex items-center justify-center gap-1 rounded-lg border border-white/5 bg-zinc-950/30 text-zinc-600 cursor-not-allowed select-none text-[11px]" title="This live deployment is hosted inside a private secure server environment.">
                        <AlertCircle className="w-3 h-3 opacity-60" />
                        <span>Live Host</span>
                      </div>
                    )}

                    {/* Demo Button */}
                    {project.demoUrl ? (
                      <Button
                        variant="secondary"
                        href={project.demoUrl}
                        external
                        className="!py-1.5 !text-[11px] flex gap-1.5 justify-center"
                      >
                        <Film className="w-3.5 h-3.5" />
                        <span>Demo</span>
                      </Button>
                    ) : (
                      <div className="flex items-center justify-center gap-1 rounded-lg border border-white/5 bg-zinc-950/30 text-zinc-600 cursor-not-allowed select-none text-[11px]" title="No demo recording available. Contact for access.">
                        <Film className="w-3.5 h-3.5 opacity-40" />
                        <span>No Demo</span>
                      </div>
                    )}
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
