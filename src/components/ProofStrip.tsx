"use client";

import { motion } from "framer-motion";
import { content } from "@/data/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ProofStrip() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 pb-16 md:pb-20">
      <div
        className="grid grid-cols-2 md:grid-cols-4"
        style={{ borderTop: "1px solid var(--border-strong)", borderBottom: "1px solid var(--border-strong)" }}
      >
        {content.proofStrip.map((stat, i) => {
          const isTextVal = /^[A-Za-z]/.test(stat.value);
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE, delay: 0.35 + i * 0.09 }}
              className="flex flex-col gap-1.5 px-6 py-7"
              style={{
                borderRight: i < content.proofStrip.length - 1 ? "1px solid var(--border-strong)" : "none",
              }}
            >
              <span
                className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase"
                style={{ color: "var(--accent)", opacity: 0.75 }}
              >
                {stat.label}
              </span>
              <span
                className="font-display font-bold leading-tight"
                style={{
                  color: "var(--fg)",
                  fontSize: isTextVal ? "clamp(1rem, 2.2vw, 1.35rem)" : "clamp(1.6rem, 3.5vw, 2.25rem)",
                }}
              >
                {stat.value}
              </span>
              <span
                className="font-sans text-xs"
                style={{ color: "var(--muted)" }}
              >
                {stat.note}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
