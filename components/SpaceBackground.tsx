"use client";

import { useMemo } from "react";

interface Star {
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  hue: "white" | "blue" | "violet";
}

function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function makeStars(
  count: number,
  seed: number,
  maxSize: number,
  minOpacity = 0.25
): Star[] {
  const random = createRandom(seed);
  const opacityRange = Math.max(0.1, 1 - minOpacity);
  return Array.from({ length: count }, () => {
    const roll = random();
    return {
      left: random() * 100,
      top: random() * 100,
      size: 0.6 + random() * maxSize,
      opacity: minOpacity + random() * opacityRange,
      duration: 2.5 + random() * 5,
      delay: random() * 8,
      hue: roll > 0.82 ? "violet" : roll > 0.6 ? "blue" : "white",
    };
  });
}

const STAR_TINTS: Record<Star["hue"], string> = {
  white: "#ffffff",
  blue: "#bfdbfe",
  violet: "#ddd6fe",
};

const ROCK_SHAPES = [
  "polygon(48% 2%, 82% 12%, 98% 38%, 90% 72%, 68% 96%, 34% 100%, 8% 78%, 0% 46%, 14% 16%)",
  "polygon(50% 0%, 88% 18%, 100% 52%, 78% 88%, 42% 98%, 12% 80%, 0% 44%, 20% 10%)",
  "polygon(46% 4%, 76% 0%, 96% 26%, 100% 62%, 76% 92%, 40% 100%, 10% 82%, 2% 48%, 18% 18%)",
];

interface AsteroidData {
  top: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  shape: number;
  reverse: boolean;
}

const ASTEROIDS: AsteroidData[] = [
  { top: 8, size: 8, duration: 150, delay: -30, opacity: 0.28, shape: 0, reverse: false },
  { top: 22, size: 12, duration: 130, delay: -95, opacity: 0.32, shape: 1, reverse: true },
  { top: 37, size: 7, duration: 170, delay: -60, opacity: 0.24, shape: 2, reverse: false },
  { top: 55, size: 20, duration: 115, delay: -15, opacity: 0.5, shape: 0, reverse: true },
  { top: 68, size: 10, duration: 140, delay: -110, opacity: 0.3, shape: 2, reverse: false },
  { top: 78, size: 30, duration: 95, delay: -45, opacity: 0.55, shape: 1, reverse: true },
  { top: 86, size: 9, duration: 160, delay: -125, opacity: 0.26, shape: 0, reverse: false },
  { top: 46, size: 38, duration: 88, delay: -70, opacity: 0.45, shape: 2, reverse: false },
];

interface SatelliteData {
  top: number;
  scale: number;
  duration: number;
  delay: number;
  opacity: number;
  reverse: boolean;
}

const SATELLITES: SatelliteData[] = [
  { top: 5, scale: 0.8, duration: 105, delay: -20, opacity: 0.4, reverse: false },
  { top: 92, scale: 1.05, duration: 130, delay: -80, opacity: 0.34, reverse: true },
  { top: 14, scale: 0.65, duration: 150, delay: -120, opacity: 0.3, reverse: false },
];

function Satellite({ data }: { data: SatelliteData }) {
  return (
    <div
      className={`space-satellite absolute ${data.reverse ? "space-satellite-reverse" : ""}`}
      style={
        {
          top: `${data.top}%`,
          left: 0,
          width: `${64 * data.scale}px`,
          "--sat-opacity": data.opacity,
          animationDuration: `${data.duration}s`,
          animationDelay: `${data.delay}s`,
        } as React.CSSProperties
      }
    >
      <svg
        viewBox="0 0 64 40"
        className="h-auto w-full drop-shadow-[0_0_7px_rgba(147,197,253,0.3)]"
      >
        <rect
          x="1"
          y="13"
          width="20"
          height="14"
          rx="2"
          fill="#1e3a8a"
          stroke="#93c5fd"
          strokeWidth="0.8"
        />
        <line x1="7.5" y1="13" x2="7.5" y2="27" stroke="#60a5fa" strokeWidth="0.5" opacity="0.7" />
        <line x1="14.5" y1="13" x2="14.5" y2="27" stroke="#60a5fa" strokeWidth="0.5" opacity="0.7" />
        <rect
          x="43"
          y="13"
          width="20"
          height="14"
          rx="2"
          fill="#1e3a8a"
          stroke="#93c5fd"
          strokeWidth="0.8"
        />
        <line x1="49.5" y1="13" x2="49.5" y2="27" stroke="#60a5fa" strokeWidth="0.5" opacity="0.7" />
        <line x1="56.5" y1="13" x2="56.5" y2="27" stroke="#60a5fa" strokeWidth="0.5" opacity="0.7" />
        <line x1="21" y1="20" x2="23" y2="20" stroke="#94a3b8" strokeWidth="1" />
        <line x1="41" y1="20" x2="43" y2="20" stroke="#94a3b8" strokeWidth="1" />
        <rect
          x="23"
          y="10"
          width="18"
          height="20"
          rx="3"
          fill="#cbd5e1"
          stroke="#64748b"
          strokeWidth="0.8"
        />
        <rect x="27" y="14" width="10" height="12" rx="1" fill="#334155" />
        <line x1="32" y1="10" x2="32" y2="4" stroke="#94a3b8" strokeWidth="0.9" />
        <circle cx="32" cy="3" r="1.8" fill="#f87171" className="animate-pulse" />
      </svg>
    </div>
  );
}

function Asteroid({ data }: { data: AsteroidData }) {
  return (
    <div
      className={`space-asteroid absolute ${data.reverse ? "space-asteroid-reverse" : ""}`}
      style={
        {
          top: `${data.top}%`,
          left: 0,
          width: `${data.size}px`,
          height: `${data.size}px`,
          "--rock-opacity": data.opacity,
          animationDuration: `${data.duration}s`,
          animationDelay: `${data.delay}s`,
        } as React.CSSProperties
      }
    >
      <div
        className="space-asteroid-inner relative h-full w-full"
        style={{
          clipPath: ROCK_SHAPES[data.shape],
          background:
            "radial-gradient(circle at 34% 28%, #6b7280 0%, #3f4756 42%, #161b26 100%)",
          boxShadow:
            "inset -3px -4px 8px rgba(0,0,0,0.65), inset 2px 2px 6px rgba(148,163,184,0.18)",
          animationDuration: `${7 + data.size * 0.5}s`,
        }}
      >
        <span className="absolute left-[26%] top-[28%] h-[20%] w-[20%] rounded-full bg-black/35" />
        <span className="absolute left-[56%] top-[54%] h-[14%] w-[14%] rounded-full bg-black/30" />
      </div>
    </div>
  );
}

export default function SpaceBackground() {
  const farStars = useMemo(() => makeStars(700, 2026, 1.25, 0.38), []);
  const nearStars = useMemo(() => makeStars(260, 7314, 2.2, 0.6), []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* ── Deep space base ── */}
      <div className="absolute inset-0 bg-[#000105]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,#040a1a_0%,#02030a_48%,#000002_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(37,99,235,0.06)_0%,transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_72%,rgba(124,58,237,0.05)_0%,transparent_44%)]" />

      {/* ── Small realistic cosmic nebula ── */}
      <div className="absolute right-[9%] top-[14%] h-56 w-72 sm:h-72 sm:w-96 -rotate-12 pointer-events-none opacity-85">
        {/* Outer ionized hydrogen / magenta-violet halo */}
        <div className="absolute inset-0 rounded-[48%_52%_60%_40%/45%_55%_45%_55%] bg-[radial-gradient(ellipse_at_48%_50%,rgba(168,85,247,0.22)_0%,rgba(236,72,153,0.12)_32%,rgba(59,130,246,0.08)_58%,transparent_76%)] blur-2xl mix-blend-screen" />
        {/* Inner oxygen-III teal/cyan cloud */}
        <div className="absolute left-[14%] top-[18%] h-[68%] w-[72%] rounded-[55%_45%_42%_58%/50%_60%_40%_50%] bg-[radial-gradient(ellipse_at_42%_48%,rgba(56,189,248,0.26)_0%,rgba(99,102,241,0.16)_42%,transparent_75%)] blur-xl mix-blend-screen" />
        {/* Bright stellar nursery core */}
        <div className="absolute left-[34%] top-[34%] h-[30%] w-[32%] rounded-full bg-[radial-gradient(circle,rgba(224,242,254,0.38)_0%,rgba(147,197,253,0.18)_45%,transparent_78%)] blur-lg mix-blend-screen" />
        {/* Dark cosmic dust lane */}
        <div className="absolute left-[22%] top-[44%] h-[16%] w-[58%] rotate-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,1,5,0.85)_0%,rgba(0,1,5,0.4)_55%,transparent_80%)] blur-md" />
      </div>

      {/* ── Far star layer ── */}
      <div className="space-drift absolute inset-0" style={{ animationDuration: "170s" }}>
        {farStars.map((star, i) => (
          <span
            key={`far-${i}`}
            className="space-star absolute rounded-full"
            style={
              {
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: STAR_TINTS[star.hue],
                "--star-opacity": star.opacity,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* ── Near star layer with glow ── */}
      <div
        className="space-drift space-drift-reverse absolute inset-0"
        style={{ animationDuration: "120s" }}
      >
        {nearStars.map((star, i) => (
          <span
            key={`near-${i}`}
            className="space-star absolute rounded-full"
            style={
              {
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: STAR_TINTS[star.hue],
                boxShadow: `0 0 ${star.size * 4}px ${STAR_TINTS[star.hue]}`,
                "--star-opacity": star.opacity,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* ── Shooting stars ── */}
      <span className="space-shooting-star absolute left-[72%] top-[12%]" />
      <span
        className="space-shooting-star absolute left-[86%] top-[38%]"
        style={{ animationDelay: "7s", animationDuration: "5.5s" }}
      />
      <span
        className="space-shooting-star absolute left-[55%] top-[6%]"
        style={{ animationDelay: "13s", animationDuration: "6.5s" }}
      />
    </div>
  );
}
