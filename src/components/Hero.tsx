"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { content } from "@/data/content";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
function HuggingFaceIcon() {
  return (
    <svg viewBox="0 0 95 88" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M47.5 0C21.3 0 0 19.7 0 44c0 24.3 21.3 44 47.5 44S95 68.3 95 44C95 19.7 73.7 0 47.5 0zm0 80C25.7 80 8 63.8 8 44S25.7 8 47.5 8 87 24.2 87 44 69.3 80 47.5 80z" />
      <circle cx="34" cy="40" r="5" /><circle cx="61" cy="40" r="5" />
      <path d="M34 55c2 6 8 10 13.5 10S59 61 61 55H34z" />
    </svg>
  );
}
function MediumIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  );
}
function TwitterXIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const iconMap: Record<string, React.ReactNode> = {
  linkedin: <LinkedInIcon />,
  github: <GitHubIcon />,
  huggingface: <HuggingFaceIcon />,
  medium: <MediumIcon />,
  twitter: <TwitterXIcon />,
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay: i * 0.11 },
  }),
};

export default function Hero() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 pt-24 pb-20 md:pt-32 md:pb-24">
      {/* Top row: eyebrow + location */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="flex items-center justify-between mb-10"
      >
        <p className="label-eyebrow">{content.targetDirection}</p>
        <p
          className="font-sans text-xs tracking-widest uppercase hidden sm:block"
          style={{ color: "var(--muted)", letterSpacing: "0.16em" }}
        >
          Toronto, ON · 2026
        </p>
      </motion.div>

      {/* Main block */}
      <div className="flex flex-col md:flex-row items-start gap-10 md:gap-16">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: EASE, delay: 0.1 }}
          className="flex-shrink-0"
        >
          <div
            className="w-28 h-28 md:w-40 md:h-40 rounded-2xl overflow-hidden"
            style={{
              border: "1px solid var(--border-strong)",
              boxShadow: "0 0 40px rgba(255,69,0,0.08)",
              backgroundColor: "var(--card-bg)",
            }}
          >
            <Image
              src={content.photo}
              alt={content.name}
              width={160}
              height={160}
              className="w-full h-full object-cover"
              priority
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        </motion.div>

        {/* Text */}
        <div className="flex flex-col gap-5 pt-1">
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-display font-bold leading-[1.02] tracking-tight"
            style={{
              color: "var(--fg)",
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            }}
          >
            {content.name}
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-serif text-base md:text-lg font-light italic max-w-xl"
            style={{ color: "var(--fg-dim)", lineHeight: "1.65" }}
          >
            {content.positioning}
          </motion.p>

          {/* Social icons */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex items-center gap-5 pt-1"
          >
            {content.links.map((link) => (
              <a
                key={link.label}
                href={link.href === "[ADD_LINK]" ? "#" : link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="transition-all duration-300 hover:opacity-40 hover:-translate-y-0.5"
                style={{ color: "var(--accent)" }}
              >
                {iconMap[link.icon]}
              </a>
            ))}
          </motion.div>


        </div>
      </div>

      {/* Thin gold rule below hero */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.7 }}
        style={{
          marginTop: "3.5rem",
          height: "1px",
          background: "linear-gradient(90deg, var(--accent) 0%, transparent 100%)",
          transformOrigin: "left",
          opacity: 0.3,
        }}
      />
    </section>
  );
}
