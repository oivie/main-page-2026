"use client";

import { motion } from "framer-motion";

const orbs = [
  {
    size: 700,
    x: "-14%",
    y: "-10%",
    color: "radial-gradient(circle, rgba(201,169,110,0.09) 0%, transparent 68%)",
    duration: 24,
    xRange: ["-14%", "-6%", "-20%", "-14%"],
    yRange: ["-10%", "-4%", "-16%", "-10%"],
  },
  {
    size: 560,
    x: "66%",
    y: "6%",
    color: "radial-gradient(circle, rgba(168,134,78,0.07) 0%, transparent 65%)",
    duration: 30,
    xRange: ["66%", "72%", "60%", "66%"],
    yRange: ["6%", "12%", "2%", "6%"],
  },
  {
    size: 620,
    x: "28%",
    y: "58%",
    color: "radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 62%)",
    duration: 36,
    xRange: ["28%", "34%", "22%", "28%"],
    yRange: ["58%", "54%", "64%", "58%"],
  },
  {
    size: 300,
    x: "80%",
    y: "-6%",
    color: "radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%)",
    duration: 20,
    xRange: ["80%", "84%", "76%", "80%"],
    yRange: ["-6%", "0%", "-10%", "-6%"],
  },
  {
    size: 260,
    x: "-4%",
    y: "72%",
    color: "radial-gradient(circle, rgba(168,134,78,0.06) 0%, transparent 70%)",
    duration: 28,
    xRange: ["-4%", "0%", "-8%", "-4%"],
    yRange: ["72%", "76%", "68%", "72%"],
  },
];

export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          animate={{ x: orb.xRange, y: orb.yRange }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.33, 0.66, 1],
          }}
          style={{
            position: "absolute",
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            background: orb.color,
            borderRadius: "50%",
            filter: "blur(48px)",
            willChange: "transform",
          }}
        />
      ))}
      {/* Subtle top vignette */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "40vh",
          background: "linear-gradient(180deg, rgba(201,169,110,0.03) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
