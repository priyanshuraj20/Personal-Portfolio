"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface Sticker {
  label: string;
  bg: string;
  color: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  rotate: number;
}

const stickers: Sticker[] = [
  { label: "LangGraph", bg: "#3b4eff", color: "#ffffff", top: "14px", left: "16px", rotate: -6 },
  { label: "Python", bg: "#f5cb42", color: "#141413", top: "18px", right: "20px", rotate: 5 },
  { label: "FastAPI", bg: "#ffffff", color: "#141413", bottom: "16px", left: "92px", rotate: -4 },
  { label: "Node.js", bg: "#b7e04d", color: "#141413", top: "92px", right: "14px", rotate: 4 },
  { label: "RAG / Agents", bg: "#b7e04d", color: "#141413", top: "165px", left: "14px", rotate: -3 },
  { label: "React.js", bg: "#3b4eff", color: "#ffffff", top: "168px", right: "18px", rotate: -4 },
  { label: "MongoDB", bg: "#3b4eff", color: "#ffffff", bottom: "62px", right: "20px", rotate: 5 },
  { label: "Redis", bg: "#ffffff", color: "#141413", bottom: "16px", right: "110px", rotate: 3 },
  { label: "BullMQ", bg: "#f5cb42", color: "#141413", top: "92px", left: "18px", rotate: 4 },
  { label: "Java DSA", bg: "#f29dc3", color: "#141413", bottom: "72px", left: "18px", rotate: -5 },
];

export function HeroDesk() {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="desk-wrapper">
      <div ref={constraintsRef} key={resetKey} className="desk-board">
        {/* Draggable Polaroid */}
        <motion.div
          drag
          dragConstraints={constraintsRef}
          dragElastic={0.12}
          whileHover={{ scale: 1.03, rotate: 0 }}
          whileDrag={{ scale: 1.06, zIndex: 30 }}
          className="polaroid-card"
        >
          <span className="tape-strip" aria-hidden="true" />
          <div className="polaroid-img-wrap">
            <Image
              src="/profile-v2.jpg"
              alt="Priyanshu Raj"
              fill
              priority
              sizes="220px"
              className="object-cover object-top pointer-events-none"
            />
          </div>
          <p className="polaroid-caption">me, shipping code</p>
        </motion.div>

        {/* Draggable Tech Stickers */}
        {stickers.map((s) => (
          <motion.div
            key={s.label}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.15}
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.12, zIndex: 30 }}
            className="desk-sticker"
            style={{
              backgroundColor: s.bg,
              color: s.color,
              top: s.top,
              bottom: s.bottom,
              left: s.left,
              right: s.right,
              rotate: `${s.rotate}deg`,
            }}
          >
            {s.label}
          </motion.div>
        ))}
      </div>

      <div className="desk-footer-notes">
        <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
          my desk &middot; Parul University
        </span>
        <div className="flex items-center gap-3">
          <span className="font-hand text-[19px] text-[var(--accent-coral)] font-semibold">
            psst, drag anything
          </span>
          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            className="p-1.5 rounded-full border border-[var(--border-ink)] bg-white hover:bg-[var(--accent-amber)] transition-colors cursor-pointer"
            title="Reset desk layout"
            aria-label="Reset desk layout"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
