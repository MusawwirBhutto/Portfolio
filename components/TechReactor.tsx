"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiFlutter,
  SiFirebase,
  SiSupabase,
  SiMysql,
  SiDotnet,
  SiPython,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiFigma,
  SiCloudflare,
  SiN8N,
  SiDocker,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

interface TechItem {
  name: string;
  icon: IconType;
  color: string;
}

const ORBIT_RINGS: {
  radius: number;
  duration: number;
  reverse?: boolean;
  items: TechItem[];
}[] = [
  {
    radius: 135,
    duration: 48,
    items: [
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    ],
  },
  {
    radius: 220,
    duration: 68,
    reverse: true,
    items: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "C#", icon: TbBrandCSharp, color: "#9B4F96" },
      { name: ".NET", icon: SiDotnet, color: "#512BD4" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    radius: 305,
    duration: 90,
    items: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
      { name: "n8n", icon: SiN8N, color: "#FF6D5A" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
    ],
  },
];

export default function TechReactor() {
  return (
    <section className="relative bg-transparent border-t border-neutral-900 z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 relative z-20">
        <div className="text-center mb-10 md:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            NEURAL REACTOR
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Arsenal &amp; Core Technologies
          </h2>
        </div>

        {/* ── Solar System Container ── */}
        <div className="relative mx-auto flex items-center justify-center h-[410px] sm:h-[560px] md:h-[680px] w-full select-none">
          <div className="relative flex items-center justify-center scale-[0.58] sm:scale-[0.8] md:scale-100 origin-center">
            {/* ── Center Sun: Flutter ── */}
            <motion.div
              animate={{
                scale: [1, 1.04, 1],
                boxShadow: [
                  "0 0 45px rgba(56, 189, 248, 0.45), 0 0 95px rgba(2, 86, 155, 0.35)",
                  "0 0 65px rgba(56, 189, 248, 0.65), 0 0 120px rgba(2, 86, 155, 0.45)",
                  "0 0 45px rgba(56, 189, 248, 0.45), 0 0 95px rgba(2, 86, 155, 0.35)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-30 w-32 h-32 rounded-full bg-gradient-to-br from-sky-400/25 via-blue-600/30 to-neutral-950/90 border border-sky-400/50 backdrop-blur-xl flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            >
              <div className="absolute inset-0 rounded-full bg-sky-400/15 blur-xl pointer-events-none" />
              <SiFlutter className="text-5xl text-sky-400 drop-shadow-[0_0_16px_rgba(56,189,248,0.8)] relative z-10" />
              <span className="text-xs font-mono font-bold tracking-wider text-sky-100 relative z-10">
                Flutter
              </span>
            </motion.div>

            {/* ── Orbiting Planet Rings ── */}
            {ORBIT_RINGS.map((ring, ringIdx) => {
              const diameter = ring.radius * 2;
              const direction = ring.reverse ? -360 : 360;

              return (
                <motion.div
                  key={`ring-${ringIdx}`}
                  style={{ width: diameter, height: diameter }}
                  animate={{ rotate: direction }}
                  transition={{
                    duration: ring.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute rounded-full border border-white/[0.08] pointer-events-none"
                >
                  {ring.items.map((tech, idx) => {
                    const Icon = tech.icon;
                    const angleRad = (idx / ring.items.length) * Math.PI * 2;
                    const x = (Math.cos(angleRad) * ring.radius).toFixed(2);
                    const y = (Math.sin(angleRad) * ring.radius).toFixed(2);

                    return (
                      <div
                        key={tech.name}
                        style={{
                          left: `calc(50% + ${x}px)`,
                          top: `calc(50% + ${y}px)`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                      >
                        {/* Counter-rotate so icon & label stay upright */}
                        <motion.div
                          animate={{ rotate: -direction }}
                          transition={{
                            duration: ring.duration,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          {/* Gentle zero-gravity float */}
                          <motion.div
                            animate={{ y: [-3, 3, -3] }}
                            transition={{
                              duration: 3 + (idx % 3) * 0.7,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            whileHover={{
                              scale: 1.18,
                              boxShadow: `0 0 38px ${tech.color}CC, inset 0 0 16px ${tech.color}55`,
                            }}
                            style={{
                              boxShadow: `0 0 26px -2px ${tech.color}99, inset 0 0 12px ${tech.color}33`,
                            }}
                            className="w-16 h-16 rounded-full bg-neutral-950/85 border border-white/15 backdrop-blur-md flex flex-col items-center justify-center gap-0.5 cursor-pointer group transition-colors hover:border-white/35"
                          >
                            <Icon
                              className="text-2xl transition-transform duration-300 group-hover:scale-110"
                              style={{
                                color: tech.color,
                                filter: `drop-shadow(0 0 10px ${tech.color}AA)`,
                              }}
                            />
                            <span className="text-[9px] font-mono font-semibold text-neutral-300 group-hover:text-white leading-none">
                              {tech.name}
                            </span>
                          </motion.div>
                        </motion.div>
                      </div>
                    );
                  })}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
