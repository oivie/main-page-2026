"use client";

import { content } from "@/data/content";
import FadeInSection from "./FadeInSection";

export default function Highlights() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20">
      <hr className="divider mb-14" />

      <FadeInSection>
        <p className="label-eyebrow mb-10">Highlights</p>
      </FadeInSection>

      <div className="flex flex-col" style={{ borderTop: "1px solid var(--border)" }}>
        {content.highlights.map((item, i) => (
          <FadeInSection key={i} delay={i * 0.07}>
            <div
              className="flex items-start gap-7 py-6"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span
                className="font-display text-[11px] pt-[3px] tabular-nums select-none font-normal italic flex-shrink-0"
                style={{ color: "var(--accent)", opacity: 0.45, minWidth: "1.6rem" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p
                className="font-sans text-base md:text-lg leading-relaxed"
                style={{ color: "var(--fg-dim)" }}
              >
                {item.text}
              </p>
            </div>
          </FadeInSection>
        ))}
      </div>
    </section>
  );
}
