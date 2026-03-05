"use client";

import { motion } from "framer-motion";
import { content } from "@/data/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Contact() {
  return (
    <section
      className="w-full mt-8 py-24 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: "var(--bg-mid)" }}
    >
      {/* Subtle gold glow behind text */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 400,
          background:
            "radial-gradient(ellipse, rgba(201,169,110,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="w-full max-w-5xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.0, ease: EASE }}
        >
          <p className="label-eyebrow mb-6">{content.contact.title}</p>
          <h2
            className="font-display font-bold leading-tight mb-6"
            style={{
              color: "var(--fg)",
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
            }}
          >
            Let&rsquo;s build something<br />
            <span style={{ color: "var(--accent)" }}>worth shipping.</span>
          </h2>
          <p
            className="font-sans text-base md:text-lg leading-relaxed mb-10 max-w-lg"
            style={{ color: "var(--fg-dim)" }}
          >
            {content.contact.text}
          </p>
          <a
            href={`mailto:${content.contact.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-sans text-sm font-semibold tracking-widest uppercase transition-all duration-300 hover:opacity-80 hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--accent)",
              color: "#0d0d0b",
              letterSpacing: "0.1em",
              boxShadow: "0 0 32px rgba(201,169,110,0.2)",
            }}
          >
            {content.contact.buttonLabel}
            <span className="text-base">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
