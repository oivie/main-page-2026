"use client";

import { content } from "@/data/content";
import FadeInSection from "./FadeInSection";

export default function OpenSource() {
  const profileIsPlaceholder = content.openSource.profileHref === "[ADD_LINK]";

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20">
      <hr className="divider mb-14" />

      <FadeInSection>
        <p className="label-eyebrow mb-8">Open Source / Hugging Face</p>
      </FadeInSection>

      <FadeInSection delay={0.05}>
        <div className="mb-10">
          {profileIsPlaceholder ? (
            <span className="font-sans text-sm" style={{ color: "var(--muted)" }}>
              Hugging Face profile — link coming soon
            </span>
          ) : (
            <a
              href={content.openSource.profileHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm font-medium inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-50"
              style={{ color: "var(--accent)" }}
            >
              View Hugging Face profile ↗
            </a>
          )}
        </div>
      </FadeInSection>

      <div className="grid md:grid-cols-2 gap-4">
        {content.openSource.repos.map((repo, i) => {
          const isLink = repo.href !== "[ADD_LINK]";
          return (
            <FadeInSection key={i} delay={i * 0.1}>
              <div
                className="group rounded-2xl p-7 border h-full transition-all duration-300 hover:-translate-y-1"
                style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 40px rgba(201,169,110,0.08)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-strong)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                }}
              >
                {isLink ? (
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-xl font-semibold mb-3 block transition-opacity duration-200 hover:opacity-50"
                    style={{ color: "var(--fg)" }}
                  >
                    {repo.title}
                    <span
                      className="ml-2 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: "var(--accent)" }}
                    >
                      ↗
                    </span>
                  </a>
                ) : (
                  <p className="font-display text-xl font-semibold mb-3" style={{ color: "var(--fg)" }}>
                    {repo.title}
                  </p>
                )}
                <p className="font-sans text-sm leading-relaxed" style={{ color: "var(--fg-dim)" }}>
                  {repo.summary}
                </p>
                {repo.tags && repo.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {repo.tags.map((tag) => (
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
            </FadeInSection>
          );
        })}
      </div>
    </section>
  );
}
