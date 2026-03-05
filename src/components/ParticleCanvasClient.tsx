"use client";

import dynamic from "next/dynamic";

// Loaded only on client — Three.js uses window/document
const ParticleCanvas = dynamic(() => import("./ParticleCanvas"), { ssr: false });

export default function ParticleCanvasClient() {
  return <ParticleCanvas />;
}
