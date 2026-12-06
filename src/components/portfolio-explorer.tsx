"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUp, RotateCcw } from "lucide-react";
import type { PortfolioStats } from "@/lib/stats";

interface Message {
  role: "bot" | "user";
  text: string;
  routeNode: string;
}

const INITIAL_MESSAGE: Message = {
  role: "bot",
  routeNode: "router",
  text: "Hi! I'm Priyanshu's instant portfolio guide (deterministic local router — zero API keys or fluff). Tap any topic below or ask about MoleculeIQ, Rentora, his 1000+ DSA problems, certifications, or tech stack.",
};

const QUICK_PROMPTS = [
  { id: "moleculeiq", label: "Tell me about MoleculeIQ" },
  { id: "rentora", label: "What did he build in Rentora?" },
  { id: "metrics", label: "What are his coding stats & achievements?" },
  { id: "stack", label: "What's his tech stack?" },
  { id: "contact", label: "How do I reach him?" },
];

const NODES = ["you", "router", "projects", "metrics", "stack", "contact"] as const;

export function PortfolioExplorer({ stats }: { stats: PortfolioStats }) {
  const [activeNode, setActiveNode] = useState<string>("router");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = messagesRef.current;
    if (!el || messages.length <= 1) return;
    requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
  }, [messages]);

  function resolveAnswer(raw: string): { node: string; answer: string } {
    const q = raw.toLowerCase();

    if (q.includes("molecule")) {
      return {
        node: "projects",
        answer:
          "MoleculeIQ is an AI-Powered Molecule Research Platform (FastAPI, LangGraph, Gemini, React + Vite, Upstash Redis, Supabase). It runs a parallel 5-agent asyncio pipeline fetching clinical trials, papers, FDA approvals, patents, and repurposing data with live SSE updates, PubChem/openFDA drug normalization, a zero-LLM 0–100 Opportunity Score, ReportLab PDF/JSON reports, and Google OAuth 2.0 + JWT auth.",
      };
    }

    if (q.includes("rentora")) {
      return {
        node: "projects",
        answer:
          "Rentora is a P2P Rental Marketplace (Node.js, Express.js, React + Vite, MongoDB 2dsphere, Redis, BullMQ, Socket.IO, Elasticsearch). It features Razorpay escrow with a 15s dynamic PIN handover, Gemini Vision condition inspection, Sarvam AI multilingual voice search, JWT + Redis token blacklisting, RBAC, CSRF, and fixes for payment replay & IDOR.",
      };
    }

    if (q.includes("vyapar")) {
      return {
        node: "projects",
        answer:
          "VyaparAI is an Agentic AI WhatsApp Business Ledger Assistant built with Python 3.12, FastAPI, PostgreSQL, Upstash Redis, Meta Cloud API, OpenRouter Planner, Groq, and Docker. It parses Hinglish ledger commands, handwritten OCR bills, and voice notes, with Redis confirmation state and instant 'undo' transaction reversal.",
      };
    }

    if (q.includes("voxa")) {
      return {
        node: "projects",
        answer:
          "Voxa AI is a real-time speech translation platform with a Chrome MV3 Offscreen extension. It streams 16kHz audio over WebSockets with RMS Voice Activity Detection to FastAPI, chaining Groq Whisper Large-v3 → Claude Sonnet 4 → Azure NMT → ElevenLabs TTS in under 2 seconds, plus SSE progress and PDF audio narration.",
      };
    }

    if (q.includes("built") || q.includes("project") || q.includes("work")) {
      return {
        node: "projects",
        answer:
          "Priyanshu's flagship systems: (01) MoleculeIQ — parallel 5-agent drug research platform, (02) Rentora — P2P rental marketplace with Elasticsearch, BullMQ & Sarvam AI voice search, (03) VyaparAI — WhatsApp business ledger AI, and (04) Voxa AI — live speech translation. Flip any card in section 03 for its architecture!",
      };
    }

    if (
      q.includes("stat") ||
      q.includes("rating") ||
      q.includes("leetcode") ||
      q.includes("codechef") ||
      q.includes("codeforces") ||
      q.includes("github") ||
      q.includes("dsa") ||
      q.includes("achieve") ||
      q.includes("flipkart") ||
      q.includes("cgpa") ||
      q.includes("education") ||
      q.includes("parul")
    ) {
      const lc = stats.leetcode?.solved ?? 827;
      const cc = stats.codechef?.rating ?? 1575;
      const cf = stats.codeforces?.rating ?? 1130;
      const repos = stats.github?.publicRepos ?? 39;
      return {
        node: "metrics",
        answer: `Solved 1000+ DSA problems across LeetCode (${lc} live), GeeksforGeeks, and CodeChef. Peak LeetCode rating: 1908 (Top 6.43%). CodeChef: ${cc} (2★ Div 3). Codeforces: ${cf}. GitHub: ${repos} public repos. National Pre-Finalist in Flipkart GRiD 8.0 and 8.72/10 CGPA at Parul University.`,
      };
    }

    if (q.includes("cert")) {
      return {
        node: "metrics",
        answer:
          "Certifications: Python (IBM Developer Skills Network), Claude Code 101 (Anthropic Academy), Java (Basic) (HackerRank), and AI Fundamentals (Cisco). Check section 05 below to open any official certificate.",
      };
    }

    if (q.includes("stack") || q.includes("skill") || q.includes("tech") || q.includes("backend")) {
      return {
        node: "stack",
        answer:
          "Languages: Java, Python, JavaScript, SQL. AI & GenAI: LLMs, LangChain, LangGraph, RAG, AI Agents, Prompt Engineering. Backend: Node.js, Express.js, FastAPI. Frontend: React.js, HTML, CSS. Databases: MongoDB, MySQL, Redis. Core CS: DSA, OOP, DBMS, OS. Tools: Git, GitHub, Postman, VS Code, Antigravity, Claude, ChatGPT.",
      };
    }

    if (
      q.includes("reach") ||
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("hire") ||
      q.includes("intern") ||
      q.includes("resume")
    ) {
      return {
        node: "contact",
        answer:
          "Reach Priyanshu at itzpriyanshudev@gmail.com (+91 9608147859), on LinkedIn (linkedin.com/in/priyanshuraj2005), view his resume via the top-right Resume button, or send a direct email using the Resend-powered contact form at the bottom of this page.",
      };
    }

    return {
      node: "router",
      answer:
        "I can answer questions about MoleculeIQ, Rentora, VyaparAI, Voxa AI, his 1000+ DSA problems & Flipkart GRiD 8.0 achievement, certifications, or his tech stack. Try tapping one of the chips below!",
    };
  }

  function handleAsk(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const { node, answer } = resolveAnswer(trimmed);
    setActiveNode(node);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed, routeNode: "you" },
      { role: "bot", text: answer, routeNode: node },
    ]);
    setInput("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    handleAsk(input);
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setActiveNode("router");
    setInput("");
  }

  return (
    <div className="explorer-card">
      {/* Deterministic Pipeline Header */}
      <div className="explorer-pipeline" aria-label="Knowledge router pipeline">
        <div className="flex items-center justify-center flex-wrap gap-2 flex-1">
          {NODES.map((node, idx) => (
            <div key={node} className="flex items-center gap-2">
              <span
                className={`pipeline-node ${
                  activeNode === node ? "pipeline-node-active" : ""
                }`}
              >
                {node}
              </span>
              {idx < NODES.length - 1 && <span className="pipeline-connector" />}
            </div>
          ))}
        </div>

        {messages.length > 1 && (
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-full border border-[var(--border-ink)] bg-white hover:bg-[var(--accent-amber)] transition-colors cursor-pointer"
            title="Clear conversation"
            aria-label="Clear conversation"
          >
            <RotateCcw size={12} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div ref={messagesRef} className="explorer-messages">
        {messages.map((msg, i) =>
          msg.role === "user" ? (
            <div key={i} className="msg-bubble-user">
              {msg.text}
            </div>
          ) : (
            <div key={i}>
              <div className="msg-label">{msg.routeNode}</div>
              <div className="msg-bubble-bot">{msg.text}</div>
            </div>
          )
        )}
      </div>

      {/* Prompt Chips + Input */}
      <div className="explorer-controls">
        <div className="quick-prompts">
          {QUICK_PROMPTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleAsk(p.label)}
              className="prompt-chip"
            >
              {p.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="explorer-input-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Try: tell me about MoleculeIQ or Flipkart GRiD"
            className="explorer-input"
            aria-label="Ask about Priyanshu's portfolio"
          />
          <button
            type="submit"
            className="explorer-send-btn"
            aria-label="Send question"
          >
            <ArrowUp size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
