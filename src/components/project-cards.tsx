"use client";

import { useState } from "react";
import { RotateCw, ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";

export interface ProjectItem {
  number: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  headerBg: string;
  headerText: string;
  stack: string[];
  flow: string[];
  highlights: { heading: string; detail: string }[];
  github: string;
  live: string;
}

const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    category: "multi-agent AI",
    title: "MoleculeIQ",
    tagline: "AI-powered pharmaceutical research & drug repurposing",
    description:
      "Normalizes drug/brand names via PubChem & openFDA, runs 5 specialized research agents in parallel via LangGraph + asyncio SSE, computes a zero-LLM 0–100 Opportunity Score, and exports ReportLab PDF/JSON dossiers.",
    headerBg: "#3b4eff",
    headerText: "#ffffff",
    stack: ["FastAPI", "LangGraph", "Gemini", "React + Vite", "Upstash Redis", "Supabase"],
    flow: ["drug query", "4-layer normalizer", "redis cache", "5-agent SSE", "0-100 score + PDF"],
    highlights: [
      {
        heading: "5-Agent LangGraph & Biomedical APIs",
        detail:
          "Executes ClinicalTrials.gov v2, Europe PMC, openFDA, PubChem Patents, and Open Targets/ChEMBL repurposing agents concurrently via LangGraph StateGraph & asyncio SSE.",
      },
      {
        heading: "Provenance Scoring, Caching & Auth",
        detail:
          "4-layer SynonymResolver rejects non-drugs; computes a deterministic 0–100 score, caches in Upstash Redis (24h TTL + memory fallback), and secures routes via Google OAuth 2.0 + HS256 JWT.",
      },
    ],
    github: "https://github.com/priyanshuraj20/MoleculeIq",
    live: "https://molecule-iq.vercel.app",
  },
  {
    number: "02",
    category: "distributed backend",
    title: "Rentora",
    tagline: "Peer-to-peer rental marketplace with escrow & voice search",
    description:
      "Full-stack P2P rental marketplace with Elasticsearch + MongoDB 2dsphere geo-search, Socket.IO chat, Razorpay escrow + 15s dynamic PIN handover, Gemini Vision condition checks, Sarvam AI voice search, and BullMQ workers.",
    headerBg: "#b7e04d",
    headerText: "#141413",
    stack: ["Node.js", "Express.js", "MongoDB", "Redis", "BullMQ", "Socket.IO", "Elasticsearch"],
    flow: ["geo / voice", "elasticsearch", "razorpay escrow", "15s PIN + vision", "bullmq workers"],
    highlights: [
      {
        heading: "Async Workers, Voice & Vision Escrow",
        detail:
          "BullMQ + Redis decouple booking transitions, OTP/emails, search sync, and media cleanup. Features Sarvam AI multilingual voice search, 15s dynamic handover PIN, and Gemini Vision condition inspection.",
      },
      {
        heading: "Security Hardening & Search Fallback",
        detail:
          "HTTP-Only JWT + Redis token blacklist, RBAC, double-submit CSRF, and Elasticsearch with MongoDB regex fallback; fixed cross-booking payment replay and IDOR vulnerabilities.",
      },
    ],
    github: "https://github.com/priyanshuraj20/Rentora",
    live: "https://rentora-sandy.vercel.app/",
  },
  {
    number: "03",
    category: "agentic workflow",
    title: "VyaparAI",
    tagline: "Agentic AI WhatsApp business ledger assistant",
    description:
      "Turns WhatsApp into a business ledger OS using an OpenRouter Agentic Planner, FastAPI, PostgreSQL, and Upstash Redis — supporting Hindi/Hinglish/English, handwritten bill OCR, voice notes, and undoable transactions.",
    headerBg: "#e36446",
    headerText: "#ffffff",
    stack: ["Python 3.12", "FastAPI", "PostgreSQL", "Upstash Redis", "OpenRouter", "Groq", "Docker"],
    flow: ["whatsapp", "meta cloud api", "fastapi", "agentic planner", "redis / postgres"],
    highlights: [
      {
        heading: "Multimodal Hinglish, OCR & Voice Notes",
        detail:
          "Parses natural Hinglish ledger commands, extracts items from photographed handwritten bills via OCR, and transcribes customer voice notes automatically.",
      },
      {
        heading: "Stateful Confirmation & Undo Engine",
        detail:
          "Stores ambiguous or pending confirmation context in Upstash Redis before committing ACID transactions to PostgreSQL, with instant transaction reversal on 'undo'.",
      },
    ],
    github: "https://github.com/priyanshuraj20/VyaparAi",
    live: "https://vyaparai-jge7.onrender.com/",
  },
  {
    number: "04",
    category: "real-time AI",
    title: "Voxa AI",
    tagline: "Sub-2s real-time speech translation & Chrome extension",
    description:
      "Captures live browser tab or mic audio via a Chrome MV3 Offscreen extension, streams 16kHz audio over WebSockets with RMS VAD to FastAPI, and chains Groq Whisper → Claude Sonnet 4 → Azure NMT → ElevenLabs TTS.",
    headerBg: "#f5cb42",
    headerText: "#141413",
    stack: ["FastAPI", "WebSockets + VAD", "Groq Whisper", "Claude Sonnet 4", "Azure NMT", "ElevenLabs"],
    flow: ["16kHz WS + VAD", "groq whisper", "claude correction", "azure NMT", "elevenlabs TTS"],
    highlights: [
      {
        heading: "WebSocket VAD & 12x Bandwidth Reduction",
        detail:
          "Downsamples 48kHz stereo tab audio to 16kHz Int16 mono; FastAPI RMS Voice Activity Detection triggers on natural pauses with dynamic mid-stream language switching.",
      },
      {
        heading: "SSE Streaming & PDF Audio Narration",
        detail:
          "REST pipeline streams 6-step progress via SSE, corrects ASR transcripts with Claude Sonnet 4, and translates uploaded PDFs into full chunked audio narration.",
      },
    ],
    github: "https://github.com/priyanshuraj20/Voxa-ai",
    live: "https://voxa-ai-two.vercel.app/",
  },
];

function ProjectFlipCard({ project }: { project: ProjectItem }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-card-container">
      <div className={`flip-card-inner ${flipped ? "is-flipped" : ""}`}>
        {/* FRONT */}
        <article className="flip-card-face">
          <div
            className="project-color-band"
            style={{ backgroundColor: project.headerBg, color: project.headerText }}
          >
            <span className="project-num-lg">{project.number}</span>
            <span className="project-cat-badge">{project.category}</span>
          </div>

          <div className="project-card-body">
            <h3 className="project-card-title">{project.title}</h3>
            <p className="project-card-tagline">{project.tagline}</p>
            <p className="project-card-desc">{project.description}</p>

            <div className="stack-pills-wrap">
              {project.stack.map((tech) => (
                <span key={tech} className="stack-pill-mini">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-black/10">
              <div className="flex items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                >
                  <GithubIcon size={14} /> Code
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                >
                  <ExternalLink size={13} /> Live
                </a>
              </div>

              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="flip-trigger-btn"
              >
                <RotateCw size={13} /> flip for architecture
              </button>
            </div>
          </div>
        </article>

        {/* BACK */}
        <article className="flip-card-face flip-card-back">
          <div className="flex items-center justify-between pb-3 border-b border-black/15">
            <h3 className="text-xl font-bold">{project.title}</h3>
            <span className="font-mono-code text-[10px] tracking-wider uppercase text-[var(--ink-muted)]">
              ARCHITECTURE + FLOW
            </span>
          </div>

          <div className="arch-scroll-box">
            <div className="arch-flow-box" aria-label={`${project.title} data flow`}>
              {project.flow.map((step, i) => (
                <div key={step} className="flex items-center gap-1.5">
                  <span
                    className="arch-flow-node"
                    style={
                      i === 0 || i === project.flow.length - 1
                        ? { backgroundColor: "var(--accent-amber)" }
                        : undefined
                    }
                  >
                    {step}
                  </span>
                  {i < project.flow.length - 1 && (
                    <ArrowRight size={11} className="text-[var(--ink-muted)]" />
                  )}
                </div>
              ))}
            </div>

            {project.highlights.map((item) => (
              <div key={item.heading}>
                <h4 className="text-sm font-bold mb-0.5">{item.heading}</h4>
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-black/15">
            <div className="flex items-center gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-pill !py-1.5 !px-3.5 !text-xs"
              >
                <GithubIcon size={13} /> Source
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-pill neo-pill-cobalt !py-1.5 !px-3.5 !text-xs"
              >
                <ExternalLink size={13} /> Demo
              </a>
            </div>

            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="flip-trigger-btn"
            >
              <RotateCw size={13} /> back
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

export function ProjectCards() {
  return (
    <div className="projects-grid-2col">
      {PROJECTS.map((project) => (
        <ProjectFlipCard key={project.number} project={project} />
      ))}
    </div>
  );
}
