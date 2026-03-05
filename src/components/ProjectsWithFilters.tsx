"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "@/data/content";
import FadeInSection from "./FadeInSection";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ALL = "All";

// Curated skill-based filter categories
const FILTER_TAGS = [ALL, "AI", "Full-Stack", "Data", "Systems", "Evaluation", "Governance"];

// Tag → filter category mapping
const TAG_CATEGORY_MAP: Record<string, string[]> = {
  AI: ["HITL", "Workflow", "Governance", "zkML", "Auditability", "Evaluation", "Reliability"],
  "Full-Stack": ["Delivery", "Full-stack", "Frontend", "Integration", "Ops"],
  Data: ["Data", "Automation", "BI"],
  Systems: ["Systems", "Documentation"],
  Evaluation: ["Evaluation", "Reliability"],
  Governance: ["Governance", "Auditability", "Documentation"],
};

function matchesFilter(tags: string[] | undefined, filter: string): boolean {
  if (filter === ALL) return true;
  if (!tags) return false;
  const mapped = TAG_CATEGORY_MAP[filter] ?? [filter];
  return tags.some((t) => mapped.includes(t));
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function ProjectsWithFilters() {
  const [activeFilter, setActiveFilter] = useState<string>(ALL);

  const filtered =
    activeFilter === ALL
      ? content.projects
      : content.projects.filter((p) => matchesFilter(p.tags, activeFilter));

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20">
      <hr className="divider mb-14" />

      <FadeInSection>
        <p className="label-eyebrow mb-8">Projects</p>
      </FadeInSection>

      {/* Skill/tag filter pills — outline-only active state */}
      <FadeInSection delay={0.05}>
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTER_TAGS.map((tag) => {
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

      {/* Project cards */}
      <div className="grid md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => {
            const isLiveLink =
              project.href !== "[ADD_LINK]" && project.href !== "internal";
            const hasGithub =
              project.github && project.github !== "[ADD_LINK]";
            const hasMedia =
              "media" in project &&
              typeof project.media === "string" &&
              project.media !== "[ADD_LINK]";

            return (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border flex flex-col overflow-hidden transition-all duration-300"
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: "var(--border)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 8px 40px rgba(255,69,0,0.08)";
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "var(--border-strong)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "var(--border)";
                }}
              >
                {/* ── Media strip ─────────────────────────────────────── */}
                <div
                  className="relative w-full flex-shrink-0 overflow-hidden"
                  style={{
                    height: "160px",
                    background:
                      "linear-gradient(135deg, rgba(255,69,0,0.05) 0%, rgba(13,13,11,0.7) 100%)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  {hasMedia ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={(project as typeof project & { media: string }).media}
                      alt={`${project.title} demo`}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  ) : (
                    /* Decorative placeholder */
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg
                        viewBox="0 0 200 100"
                        className="w-36 opacity-[0.08]"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="10" y="10" width="78" height="78" rx="6" stroke="var(--accent)" strokeWidth="1.2" />
                        <rect x="112" y="10" width="78" height="78" rx="6" stroke="var(--accent)" strokeWidth="1.2" />
                        <line x1="10" y1="49" x2="88" y2="49" stroke="var(--accent)" strokeWidth="0.6" strokeDasharray="5 4" />
                        <line x1="112" y1="49" x2="190" y2="49" stroke="var(--accent)" strokeWidth="0.6" strokeDasharray="5 4" />
                        <circle cx="49" cy="49" r="10" stroke="var(--accent)" strokeWidth="1.2" />
                        <circle cx="151" cy="49" r="10" stroke="var(--accent)" strokeWidth="1.2" />
                      </svg>
                      <span
                        className="absolute bottom-3 right-4 font-sans text-[9px] tracking-[0.22em] uppercase"
                        style={{ color: "var(--accent)", opacity: 0.25 }}
                      >
                        demo · coming soon
                      </span>
                    </div>
                  )}

                  {/* Year badge — top left */}
                  <span
                    className="absolute top-3 left-4 font-sans text-[10px] font-semibold tracking-[0.2em] uppercase"
                    style={{ color: "var(--accent)", opacity: 0.65 }}
                  >
                    {project.year}
                  </span>

                  {/* Links — top right */}
                  <div className="absolute top-3 right-4 flex items-center gap-3">
                    {hasGithub && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="transition-all duration-200 hover:opacity-40 hover:-translate-y-0.5"
                        style={{ color: "var(--muted)" }}
                      >
                        <GitHubIcon />
                      </a>
                    )}
                    {isLiveLink && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live link"
                        className="font-sans text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        style={{ color: "var(--accent)" }}
                      >
                        ↗
                      </a>
                    )}
                  </div>
                </div>

                {/* ── Card body ───────────────────────────────────────── */}
                <div className="flex flex-col gap-3 p-7 flex-1">
                  <h3
                    className="font-display text-xl md:text-2xl font-semibold leading-snug"
                    style={{ color: "var(--fg)" }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="font-sans text-sm leading-relaxed flex-1"
                    style={{ color: "var(--fg-dim)" }}
                  >
                    {project.outcome}
                  </p>

                  <p
                    className="font-sans text-[11px] tracking-wide"
                    style={{
                      color: "var(--muted)",
                      opacity: 0.7,
                      borderTop: "1px solid var(--border)",
                      paddingTop: "0.75rem",
                    }}
                  >
                    {project.tech}
                  </p>

                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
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
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
