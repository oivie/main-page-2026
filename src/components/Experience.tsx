"use client";

import { motion } from "framer-motion";
import { content } from "@/data/content";
import FadeInSection from "./FadeInSection";

export default function Experience() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20">
      <hr className="divider mb-14" />

      <FadeInSection>
        <p className="label-eyebrow mb-10">Experience</p>
      </FadeInSection>

      <div className="flex flex-col">
        {content.experience.map((job, i) => (
          <FadeInSection key={i} delay={i * 0.08}>
            <div
              className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-4 py-12"
              style={{ borderTop: "1px solid var(--border-strong)" }}
            >
              {/* Left column */}
              <div className="flex flex-col gap-2 pt-1">
                <span
                  className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  {job.period}
                </span>
                <span
                  className="font-serif text-sm font-medium"
                  style={{ color: "var(--fg)" }}
                >
                  {job.company}
                </span>
                <span className="font-sans text-xs" style={{ color: "var(--muted)" }}>
                  {job.location}
                </span>
              </div>

              {/* Right column */}
              <div>
                <h3
                  className="font-display text-2xl md:text-3xl font-semibold leading-tight mb-3"
                  style={{ color: "var(--fg)" }}
                >
                  {job.role}
                </h3>

                {/* Sub-roles (e.g. Inference Labs has two titles) */}
                {"subroles" in job && Array.isArray((job as {subroles?: {title:string;period:string}[]}).subroles) && (
                  <div className="flex flex-col gap-1 mb-6">
                    {(job as {subroles: {title: string; period: string}[]}).subroles.map((sr) => (
                      <div key={sr.title} className="flex items-baseline gap-3 flex-wrap">
                        <span
                          className="font-sans text-sm font-semibold"
                          style={{ color: "var(--fg-dim)" }}
                        >
                          {sr.title}
                        </span>
                        <span
                          className="font-sans text-[10px] tracking-[0.14em] uppercase"
                          style={{ color: "var(--muted)" }}
                        >
                          {sr.period}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="flex flex-col gap-3.5">
                  {job.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-4">
                      <span
                        className="flex-shrink-0 mt-[11px] w-[3px] h-[3px] rounded-full"
                        style={{ backgroundColor: "var(--accent)", opacity: 0.5 }}
                      />
                      <p
                        className="font-sans text-base leading-relaxed"
                        style={{ color: "var(--fg-dim)" }}
                      >
                        {bullet}
                      </p>
                    </li>
                  ))}
                </ul>
                {job.skills && job.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-6">
                    {job.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2, scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="font-sans text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full cursor-default"
                        style={{
                          color: "var(--accent)",
                          backgroundColor: "var(--accent-glow)",
                          border: "1px solid var(--border-strong)",
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </FadeInSection>
        ))}
        <div style={{ borderTop: "1px solid var(--border-strong)" }} />
      </div>
    </section>
  );
}
