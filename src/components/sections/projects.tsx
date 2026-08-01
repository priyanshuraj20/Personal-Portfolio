"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Film, Layers, AlertCircle, MapPin, Search, MessageSquare, CreditCard, Cpu, Shield, Zap, Bell } from "lucide-react";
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

interface FeatureHighlight {
  icon: React.ElementType;
  label: string;
}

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
  features?: FeatureHighlight[];
}

const projects: ProjectData[] = [
  {
    id: "rentora",
    title: "Rentora",
    description: "Production-grade peer-to-peer rental marketplace with location-aware geo-search, real-time WebSocket chat, Razorpay payments, Elasticsearch with zero-downtime MongoDB fallback, BullMQ async job queues, and enterprise JWT + CSRF security.",
    image: "/rentora.png",
    tags: ["Node.js", "TypeScript", "React 18", "MongoDB", "Redis", "Socket.io", "Elasticsearch", "BullMQ", "Razorpay", "Cloudinary"],
    problem: "Peer-to-peer rental platforms lack production-grade infrastructure — no location-aware discovery, no real-time communication between owners and renters, fragile payment flows without server-side amount validation, and no resilient search with graceful degradation.",
    solution: "Engineered a full-stack P2P rental marketplace with MongoDB 2dsphere geo-queries and Haversine distance calculations, JWT-authenticated Socket.io chat rooms per booking, server-side Razorpay order creation with HMAC SHA256 signature verification, Elasticsearch fuzzy search with automatic MongoDB regex fallback, and BullMQ background workers for email delivery, search index sync, and automated booking state transitions.",
    architecture: [
      "Express.js + TypeScript backend with Controller → Service → Model separation, centralized pricing engine (server calculates all amounts — client never sends prices), and Zod schema validation on every route.",
      "MongoDB with 2dsphere spatial indexing for $geoWithin $centerSphere geo-queries, Redis-backed refresh token blacklist + BullMQ job broker, and Elasticsearch v8 for fuzzy full-text search with automatic MongoDB regex fallback.",
      "JWT Access Token (15 min) + Refresh Token (7 days) in HTTP-Only cookies, Double CSRF protection with timing-safe comparison, role-based middleware guards (Guest/Renter/Owner/Admin), and express-rate-limit on auth endpoints.",
      "Socket.io v4 real-time gateway with JWT-authenticated WebSocket connections, room-based chat isolation per booking, live notification delivery with unread badge counts, and BullMQ workers auto-transitioning booking states (PENDING → APPROVED → CONFIRMED → ONGOING → COMPLETED)."
    ],
    features: [
      { icon: MapPin, label: "Geo-Search" },
      { icon: Search, label: "Elasticsearch" },
      { icon: MessageSquare, label: "Real-Time Chat" },
      { icon: CreditCard, label: "Razorpay Pay" },
      { icon: Cpu, label: "BullMQ Jobs" },
      { icon: Shield, label: "JWT + CSRF" },
      { icon: Zap, label: "Zero-Downtime" },
      { icon: Bell, label: "Live Notifications" },
    ],
    githubUrl: "https://github.com/priyanshuraj20/Rentora",
    liveUrl: "https://rentora-sandy.vercel.app/",
    isPrivate: false
  },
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
    image: "/healthbridge.png",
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

/* ─── Tab Content Component ──────────────────────────────────────── */
const TabContent: React.FC<{
  currentTab: string;
  project: ProjectData;
  isFeatured?: boolean;
}> = ({ currentTab, project, isFeatured }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={currentTab}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="h-full"
    >
      {currentTab === "overview" && (
        <div className="space-y-4">
          <p className={`text-zinc-300 leading-relaxed ${isFeatured ? "text-sm" : "text-xs"}`}>
            {project.description}
          </p>

          {/* Feature highlight pills — only for featured project */}
          {isFeatured && project.features && (
            <div className="grid grid-cols-2 gap-2 mt-3">
              {project.features.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.label}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-amber-950/20 border border-amber-800/15 group/feat hover:bg-amber-950/30 hover:border-amber-700/25 transition-all duration-300"
                  >
                    <div className="flex items-center justify-center w-6 h-6 rounded-md bg-gradient-to-br from-amber-500/20 to-orange-600/10 group-hover/feat:from-amber-500/30 group-hover/feat:to-orange-600/20 transition-all duration-300">
                      <Icon className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <span className="text-[11px] font-medium text-zinc-300 group-hover/feat:text-white transition-colors">{f.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-white/[0.04] border border-white/[0.06] text-zinc-400 px-2.5 py-1 rounded-md text-[10px] font-medium tracking-wide hover:bg-white/[0.08] hover:text-zinc-300 hover:border-white/[0.12] transition-all duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {currentTab === "details" && (
        <div className="space-y-4">
          <div>
            <span className="text-[9px] font-mono text-amber-500/70 uppercase tracking-[0.2em] block mb-1.5">
              The Problem
            </span>
            <p className={`text-zinc-300 leading-relaxed ${isFeatured ? "text-sm" : "text-xs"}`}>
              {project.problem}
            </p>
          </div>
          <div>
            <span className="text-[9px] font-mono text-amber-500/70 uppercase tracking-[0.2em] block mb-1.5">
              The Solution
            </span>
            <p className={`text-zinc-300 leading-relaxed ${isFeatured ? "text-sm" : "text-xs"}`}>
              {project.solution}
            </p>
          </div>
        </div>
      )}

      {currentTab === "architecture" && (
        <div className="space-y-2">
          <span className="text-[9px] font-mono text-amber-500/70 uppercase tracking-[0.2em] block mb-2">
            System Architecture
          </span>
          <ul className="space-y-2.5">
            {project.architecture.map((item, idx) => (
              <li key={idx} className={`flex gap-2.5 items-start text-zinc-300 ${isFeatured ? "text-sm" : "text-xs"}`}>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 mt-1.5 shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  </AnimatePresence>
);

/* ─── Navigation Tabs Component ──────────────────────────────────── */
const NavTabs: React.FC<{
  projectId: string;
  currentTab: string;
  onTabChange: (projectId: string, tab: "overview" | "details" | "architecture") => void;
}> = ({ projectId, currentTab, onTabChange }) => (
  <div className="flex items-center gap-0.5 relative">
    {(["overview", "details", "architecture"] as const).map((tab) => (
      <button
        key={tab}
        onClick={() => onTabChange(projectId, tab)}
        className={`relative text-[10px] uppercase font-mono tracking-wider px-3 py-1.5 rounded-md transition-all duration-300 cursor-pointer ${
          currentTab === tab
            ? "text-amber-400 font-semibold"
            : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        {currentTab === tab && (
          <motion.div
            layoutId={`tab-bg-${projectId}`}
            className="absolute inset-0 rounded-md bg-amber-500/[0.08] border border-amber-500/[0.12]"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
        <span className="relative z-10">{tab === "details" ? "Problem" : tab}</span>
      </button>
    ))}
  </div>
);

/* ─── Action Buttons Component ───────────────────────────────────── */
const ActionButtons: React.FC<{
  project: ProjectData;
  isFeatured?: boolean;
}> = ({ project, isFeatured }) => (
  <div className={`flex items-center gap-2.5 ${isFeatured ? "pt-5" : "pt-4"} border-t border-white/[0.06]`}>
    {/* GitHub */}
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-mono uppercase tracking-wider bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-300"
      title={project.isPrivate ? "View profile (codebase is private)" : "View source code"}
    >
      <GithubIcon className="w-3.5 h-3.5" />
      <span>{project.isPrivate ? "Profile" : "Code"}</span>
    </a>

    {/* Live */}
    {project.liveUrl ? (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-mono uppercase tracking-wider bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold shadow-[0_0_20px_rgba(217,119,6,0.15)] hover:shadow-[0_0_30px_rgba(217,119,6,0.25)] hover:from-amber-500 hover:to-orange-500 transition-all duration-300"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        <span>Live App</span>
      </a>
    ) : (
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-mono uppercase tracking-wider bg-zinc-950/50 text-zinc-600 border border-white/[0.04] cursor-not-allowed select-none" title="This live deployment is hosted inside a private secure server environment.">
        <AlertCircle className="w-3 h-3 opacity-60" />
        <span>Live Host</span>
      </div>
    )}

    {/* Demo */}
    {project.demoUrl ? (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-mono uppercase tracking-wider bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-300"
      >
        <Film className="w-3.5 h-3.5" />
        <span>Demo</span>
      </a>
    ) : !project.liveUrl ? null : null}
    {!project.demoUrl && !project.liveUrl ? null : !project.demoUrl && project.liveUrl ? null : null}
  </div>
);

/* ─── Featured Hero Card (First Project) ─────────────────────────── */
const FeaturedCard: React.FC<{
  project: ProjectData;
  currentTab: string;
  onTabChange: (projectId: string, tab: "overview" | "details" | "architecture") => void;
}> = ({ project, currentTab, onTabChange }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="col-span-full mb-8"
  >
    <div className="group relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0c0d12]/80 backdrop-blur-xl hover:border-amber-500/25 transition-all duration-500 shadow-[0_8px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_16px_60px_rgba(217,119,6,0.08)]">
      {/* Ambient glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-amber-500/[0.05] to-orange-600/[0.02] rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-orange-500/[0.03] to-amber-500/[0.01] rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="p-6 lg:p-8 flex flex-col gap-6">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 text-[10px] font-bold uppercase tracking-widest text-white shadow-[0_2px_12px_rgba(217,119,6,0.3)]">
                ★ Featured Project
              </span>
              <span className="text-[11px] font-mono text-amber-500/70 uppercase tracking-wider">
                Full-Stack Marketplace
              </span>
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
              {project.title}
            </h3>
          </div>

          <NavTabs projectId={project.id} currentTab={currentTab} onTabChange={onTabChange} />
        </div>

        {/* Content & Browser Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Browser Window Mockup */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl group/mockup">
            {/* Browser Top Bar */}
            <div className="flex items-center justify-between px-3.5 py-2.5 bg-zinc-900/90 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="px-3 py-0.5 rounded-md bg-zinc-950/80 border border-white/5 text-[10px] font-mono text-zinc-400 truncate max-w-[240px] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                rentora-sandy.vercel.app
              </div>
              <div className="w-8" />
            </div>

            {/* Screenshot Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-top transition-transform duration-700 group-hover/mockup:scale-[1.02]"
                priority
              />
            </div>
          </div>

          {/* Right Details Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full min-h-[340px]">
            <div className="text-sm leading-relaxed text-zinc-400">
              <TabContent currentTab={currentTab} project={project} isFeatured />
            </div>

            <ActionButtons project={project} isFeatured />
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

/* ─── Standard Project Card ──────────────────────────────────────── */
const ProjectCard: React.FC<{
  project: ProjectData;
  index: number;
  currentTab: string;
  onTabChange: (projectId: string, tab: "overview" | "details" | "architecture") => void;
}> = ({ project, index, currentTab, onTabChange }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    className="group/card"
  >
    <div className="relative flex flex-col h-full rounded-xl overflow-hidden border border-white/[0.06] bg-[#0c0d12]/60 backdrop-blur-xl hover:border-amber-500/15 transition-all duration-500 shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_40px_rgba(217,119,6,0.06)]">
      {/* Corner glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br from-amber-500/[0.03] to-transparent rounded-full blur-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Browser Frame Image */}
      <div className="relative w-full overflow-hidden border-b border-white/[0.06] bg-zinc-950">
        {/* Mini Browser Bar */}
        <div className="flex items-center justify-between px-3 py-1.5 bg-zinc-900/80 border-b border-white/5">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-rose-500/70" />
            <div className="w-2 h-2 rounded-full bg-amber-500/70" />
            <div className="w-2 h-2 rounded-full bg-emerald-500/70" />
          </div>
          {project.isPrivate && (
            <div className="px-2 py-0.5 rounded bg-zinc-950 border border-white/[0.08] text-[9px] text-zinc-400 font-mono uppercase tracking-wider">
              Private
            </div>
          )}
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {project.image.endsWith(".svg") ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 opacity-30 select-none bg-zinc-900/50">
              <Layers className="w-10 h-10 text-zinc-400" />
              <span className="text-[10px] font-mono tracking-wider">SaaS Mockup</span>
            </div>
          ) : (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover object-top transition-transform duration-700 group-hover/card:scale-[1.03]"
            />
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-grow p-5">
        {/* Title + Tabs Row */}
        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.05]">
          <h3 className="text-lg font-bold text-white tracking-tight">
            {project.title}
          </h3>
          <NavTabs projectId={project.id} currentTab={currentTab} onTabChange={onTabChange} />
        </div>

        {/* Tab Content */}
        <div className="flex-grow mb-5 min-h-[140px] text-xs leading-relaxed text-zinc-400 overflow-hidden">
          <TabContent currentTab={currentTab} project={project} />
        </div>

        {/* Bottom CTA Row */}
        <ActionButtons project={project} />
      </div>
    </div>
  </motion.div>
);

/* ─── Main Projects Section ──────────────────────────────────────── */
export const Projects: React.FC = () => {
  const [activeTabs, setActiveTabs] = useState<Record<string, "overview" | "details" | "architecture">>(
    projects.reduce((acc, p) => ({ ...acc, [p.id]: "overview" }), {})
  );

  const setTab = (projectId: string, tab: "overview" | "details" | "architecture") => {
    setActiveTabs(prev => ({ ...prev, [projectId]: tab }));
  };

  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <section id="projects" className="py-24 relative bg-transparent">
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-amber-500/80 tracking-widest uppercase">
            02 / Featured Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-2">
            Selected Builds
          </h2>
          <p className="text-zinc-500 text-sm md:text-base mt-2 max-w-lg">
            Real products built to solve functional engineering bottlenecks, described truthfully.
          </p>
        </motion.div>

        {/* Featured Hero Card */}
        <FeaturedCard
          project={featuredProject}
          currentTab={activeTabs[featuredProject.id] || "overview"}
          onTabChange={setTab}
        />

        {/* Other Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {otherProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              currentTab={activeTabs[project.id] || "overview"}
              onTabChange={setTab}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
