import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import WhatIDo from "@/components/WhatIDo";
import Now from "@/components/Now";
import Highlights from "@/components/Highlights";
import Experience from "@/components/Experience";
import Writing from "@/components/Writing";
import ProjectsWithFilters from "@/components/ProjectsWithFilters";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import ParticleCanvasClient from "@/components/ParticleCanvasClient";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <ParticleCanvasClient />
      <ThemeToggle />
      <div className="relative" style={{ zIndex: 1 }}>
        <Hero />
        <ProofStrip />
        <WhatIDo />
        <Now />
        <Highlights />
        <Experience />
        <Writing />
        <ProjectsWithFilters />
        <Education />
        <Footer />
      </div>
    </main>
  );
}
