"use client";

import { content } from "@/data/content";
import FadeInSection from "./FadeInSection";

export default function WhatIDo() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20">
      <hr className="divider mb-14" />

      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-8 items-start">
        <FadeInSection>
          <p className="label-eyebrow md:pt-1">What I Do</p>
        </FadeInSection>

        <div className="flex flex-col gap-8">
          {content.whatIDo.map((item, i) => (
            <FadeInSection key={i} delay={i * 0.1}>
              <div className="flex items-start gap-6">
                <span
                  className="font-display text-xs tabular-nums italic select-none flex-shrink-0 pt-1.5"
                  style={{ color: "var(--accent)", opacity: 0.5, minWidth: "1.6rem" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p
                  className="font-sans text-lg md:text-xl leading-relaxed"
                  style={{ color: "var(--fg-dim)", lineHeight: "1.65" }}
                >
                  {item}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
