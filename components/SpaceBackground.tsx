"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
  speed: number;
  phase: number;
  color: string;
  vx: number;
}

function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const COLORS = ["#ffffff", "#bfdbfe", "#ddd6fe"];

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const rand = createRandom(2026);
    const starCount = width < 768 ? 110 : 180;
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
      const isNear = i % 4 === 0;
      const roll = rand();
      return {
        x: rand() * width,
        y: rand() * height,
        size: isNear ? 1.1 + rand() * 1.1 : 0.6 + rand() * 0.9,
        baseOpacity: isNear ? 0.55 + rand() * 0.4 : 0.25 + rand() * 0.45,
        speed: 0.6 + rand() * 1.4,
        phase: rand() * Math.PI * 2,
        color: roll > 0.82 ? COLORS[2] : roll > 0.6 ? COLORS[1] : COLORS[0],
        vx: isNear ? -0.04 : 0.02,
      };
    });

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.globalAlpha = s.baseOpacity;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      drawStatic();
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = !document.hidden;

    // Cap at ~30fps for background stars to leave main-thread/GPU headroom for scrolling
    const FRAME_INTERVAL = 1000 / 30;

    const render = (now: number) => {
      if (!isVisible) return;
      rafId = requestAnimationFrame(render);

      const delta = now - lastTime;
      if (delta < FRAME_INTERVAL) return;
      lastTime = now - (delta % FRAME_INTERVAL);

      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.x += s.vx * (delta * 0.03);
        if (s.x < 0) s.x = width;
        else if (s.x > width) s.x = 0;

        const twinkle = 0.65 + 0.35 * Math.sin(t * s.speed + s.phase);
        ctx.globalAlpha = s.baseOpacity * twinkle;
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, s.size * 1.6, s.size * 1.6);
      }
      ctx.globalAlpha = 1;
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      } else {
        cancelAnimationFrame(rafId);
      }
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* ── Deep space base (single composited layer, no blur/blend filters) ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 82% 20%, rgba(56,189,248,0.09) 0%, rgba(168,85,247,0.06) 24%, transparent 52%), radial-gradient(circle at 18% 28%, rgba(37,99,235,0.06) 0%, transparent 40%), radial-gradient(ellipse at 50% -10%, #040a1a 0%, #02030a 48%, #000002 100%)",
        }}
      />

      {/* ── Single canvas starfield ── */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}
