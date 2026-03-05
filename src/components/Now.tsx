"use client";

import { content } from "@/data/content";
import FadeInSection from "./FadeInSection";

export default function Now() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20">
      <hr className="divider mb-14" />

      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-8 items-start">
        <FadeInSection>
          <p className="label-eyebrow md:pt-1">{content.now.title}</p>
        </FadeInSection>

        <div className="flex flex-col gap-4">
          {content.now.bullets.map((bullet, i) => (
            <FadeInSection key={i} delay={i * 0.09}>
              <div className="flex items-start gap-4">
                <span
                  className="flex-shrink-0 mt-[12px] w-[3px] h-[3px] rounded-full"
                  style={{ backgroundColor: "var(--accent)", opacity: 0.55 }}
                />
                <p
                  className="font-sans text-base md:text-lg leading-relaxed"
                  style={{ color: "var(--fg-dim)", lineHeight: "1.65" }}
                >
                  {bullet}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
