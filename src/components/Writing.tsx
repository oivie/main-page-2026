"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "@/data/content";
import FadeInSection from "./FadeInSection";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ALL = "All";

const realPublications = content.publications.filter(
  (p) => !p.title.startsWith("[ADD]") && p.href !== "[ADD_LINK]"
);

export default function Writing() {
  const [activeFilter, setActiveFilter] = useState<string>(ALL);

  const filtered =
    activeFilter === ALL
      ? realPublications
      : realPublications.filter((p) => p.tags?.includes(activeFilter));

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20">
      <hr className="divider mb-14" />

      <FadeInSection>
        <p className="label-eyebrow mb-8">Publications</p>
      </FadeInSection>

      {/* Tag filter pills */}
      <FadeInSection delay={0.05}>
        <div className="flex flex-wrap gap-2 mb-10">
          {content.publicationFilters.map((tag) => {
            const isActive = activeFilter === tag;
            return (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className="px-4 py-1.5 rounded-full font-sans text-[11px] font-semibold tracking-wide transition-all duration-300 focus:outline-none"
                style={{
                  color: isActive ? "var(--accent)" : "var(--muted)",
                  backgroundColor: "transparent",
                  border: `1px solid ${isActive ? "var(--accent)" : "var(--border-strong)"}`,
                  letterSpacing: "0.08em",
                  boxShadow: isActive ? "0 0 0 1px var(--accent)" : "none",
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </FadeInSection>

      <div className="max-w-2xl" style={{ borderTop: "1px solid var(--border)" }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((entry, i) => {
            const isRealLink = entry.href !== "[ADD_LINK]";
            return (
              <motion.div
                key={entry.title}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.06 }}
                className="group py-8"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                {isRealLink ? (
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-xl md:text-2xl font-semibold leading-snug transition-opacity duration-200 hover:opacity-50 inline-block"
                    style={{ color: "var(--fg)" }}
                  >
                    {entry.title}
                    <span
                      className="inline-block ml-2 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: "var(--accent)" }}
                    >
                      ↗
                    </span>
                  </a>
                ) : (
                  <p
                    className="font-display text-xl md:text-2xl font-semibold leading-snug"
                    style={{ color: "var(--fg)" }}
                  >
                    {entry.title}
                  </p>
                )}
                <div className="flex items-start gap-3 mt-3 flex-wrap">
                  <span
                    className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase flex-shrink-0 mt-0.5"
                    style={{ color: "var(--accent)", opacity: 0.65 }}
                  >
                    {entry.label}
                  </span>
                  <span style={{ color: "var(--border-strong)" }} className="flex-shrink-0">·</span>
                  <p
                    className="font-sans text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {entry.summary}
                  </p>
                </div>
                {entry.tags && entry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-sans text-[10px] font-medium px-2.5 py-0.5 rounded-full"
                        style={{
                          color: "var(--accent)",
                          backgroundColor: "var(--accent-glow)",
                          border: "1px solid var(--border-strong)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
