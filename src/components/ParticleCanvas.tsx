"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 120;
const CONNECTION_DIST = 155;
const SPEED = 0.18;

export default function ParticleCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    // ── Renderer ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    // ── Scene / Camera ────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, el.clientWidth / el.clientHeight, 1, 2000);
    camera.position.z = 600;

    // ── Particles ─────────────────────────────────────────────
    const positions: THREE.Vector3[] = [];
    const velocities: THREE.Vector3[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * el.clientWidth * 1.2,
          (Math.random() - 0.5) * el.clientHeight * 1.2,
          (Math.random() - 0.5) * 300
        )
      );
      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * SPEED,
          (Math.random() - 0.5) * SPEED,
          (Math.random() - 0.5) * SPEED * 0.3
        )
      );
    }

    // Dot geometry
    const dotGeo = new THREE.BufferGeometry();
    const dotPositions = new Float32Array(PARTICLE_COUNT * 3);
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));

    // Read accent colour from CSS var at runtime
    const getAccentColor = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim();
      return new THREE.Color(raw || "#ff4500");
    };

    const dotMat = new THREE.PointsMaterial({
      color: getAccentColor(),
      size: 2.8,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.72,
    });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    // Line geometry (pre-allocated max connections)
    const maxLines = PARTICLE_COUNT * PARTICLE_COUNT;
    const linePositions = new Float32Array(maxLines * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineSegments(
      lineGeo,
      new THREE.LineBasicMaterial({
        color: getAccentColor(),
        transparent: true,
        opacity: 0.13,
      })
    );
    scene.add(lineMat);

    // ── Mouse parallax ────────────────────────────────────────
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 60;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 40;
    };
    window.addEventListener("mousemove", onMouseMove);

    // ── Resize ────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // ── Animation loop ────────────────────────────────────────
    let raf: number;
    const animate = () => {
      raf = requestAnimationFrame(animate);

      const hw = el.clientWidth * 0.65;
      const hh = el.clientHeight * 0.65;

      // Move particles
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        positions[i].add(velocities[i]);
        if (positions[i].x > hw || positions[i].x < -hw) velocities[i].x *= -1;
        if (positions[i].y > hh || positions[i].y < -hh) velocities[i].y *= -1;
        if (positions[i].z > 150 || positions[i].z < -150) velocities[i].z *= -1;

        dotPositions[i * 3] = positions[i].x;
        dotPositions[i * 3 + 1] = positions[i].y;
        dotPositions[i * 3 + 2] = positions[i].z;
      }
      dotGeo.attributes.position.needsUpdate = true;

      // Build connection lines
      let lineIdx = 0;
      for (let a = 0; a < PARTICLE_COUNT; a++) {
        for (let b = a + 1; b < PARTICLE_COUNT; b++) {
          const dist = positions[a].distanceTo(positions[b]);
          if (dist < CONNECTION_DIST) {
            linePositions[lineIdx++] = positions[a].x;
            linePositions[lineIdx++] = positions[a].y;
            linePositions[lineIdx++] = positions[a].z;
            linePositions[lineIdx++] = positions[b].x;
            linePositions[lineIdx++] = positions[b].y;
            linePositions[lineIdx++] = positions[b].z;
          }
        }
      }
      lineGeo.setDrawRange(0, lineIdx / 3);
      lineGeo.attributes.position.needsUpdate = true;

      // Gentle camera drift following mouse
      camera.position.x += (mouse.x - camera.position.x) * 0.03;
      camera.position.y += (mouse.y - camera.position.y) * 0.03;
      camera.lookAt(scene.position);

      // Sync colour if theme changed
      const col = getAccentColor();
      (dotMat as THREE.PointsMaterial).color.set(col);
      (lineMat.material as THREE.LineBasicMaterial).color.set(col);

      renderer.render(scene, camera);
    };
    animate();

    // ── Cleanup ───────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    >
      {/* Dark-mode gradient warmth layer — CSS so it auto-responds to theme */}
      <div
        className="absolute inset-0 dark-bg-gradient"
        style={{ pointerEvents: "none" }}
      />
      {/* Three.js canvas mounts here */}
      <div ref={mountRef} className="absolute inset-0" />
    </div>
  );
}
