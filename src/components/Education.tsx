"use client";

import { content } from "@/data/content";
import FadeInSection from "./FadeInSection";

export default function Education() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20">
      <hr className="divider mb-14" />

      <FadeInSection>
        <p className="label-eyebrow mb-8">Education</p>
      </FadeInSection>

      <div className="flex flex-col max-w-xl" style={{ borderTop: "1px solid var(--border)" }}>
        {content.education.map((item, i) => (
          <FadeInSection key={i} delay={i * 0.08}>
            <div
              className="flex items-start justify-between gap-6 py-7"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div>
                <p
                  className="font-display text-lg md:text-xl font-semibold leading-snug"
                  style={{ color: "var(--fg)" }}
                >
                  {item.school}
                </p>
                <p
                  className="font-sans text-sm mt-1.5"
                  style={{ color: "var(--fg-dim)" }}
                >
                  {item.degree}
                </p>
                {item.notes && item.notes.length > 0 && (
                  <p className="font-sans text-xs mt-1" style={{ color: "var(--muted)" }}>
                    {item.notes.join(" · ")}
                  </p>
                )}
              </div>
              {item.year && (
                <span
                  className="font-sans text-xs font-semibold tabular-nums flex-shrink-0 mt-1 tracking-widest"
                  style={{ color: "var(--accent)", opacity: 0.6 }}
                >
                  {item.year}
                </span>
              )}
            </div>
          </FadeInSection>
        ))}
      </div>
    </section>
  );
}
