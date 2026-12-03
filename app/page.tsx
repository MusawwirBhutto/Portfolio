"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Sparkles,
  ExternalLink,
  Download,
} from "lucide-react";
import SplashScreen from "@/components/SplashScreen";
import InteractivePhone from "@/components/InteractivePhone";
import AboutSection from "@/components/AboutSection";
import ProjectShowcase from "@/components/ProjectShowcase";
import PersonalProjects from "@/components/PersonalProjects";
import SkillsDeck from "@/components/SkillsDeck";
import TechReactor from "@/components/TechReactor";
import CertificatesTimeline from "@/components/CertificatesTimeline";
import TerminalCTA from "@/components/TerminalCTA";
import { getAssetPath } from "@/utils/assetPath";

const EASE_PREMIUM: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Home() {
  const [splashComplete, setSplashComplete] = useState(false);

  // Normalized mouse coordinates (-0.5 to 0.5) for parallax rotation
  const mouseNormX = useMotionValue(0);
  const mouseNormY = useMotionValue(0);

  const mouseXSpring = useSpring(mouseNormX, { stiffness: 180, damping: 22 });
  const mouseYSpring = useSpring(mouseNormY, { stiffness: 180, damping: 22 });

  // 3D parallax tilt for portrait card
  const portraitRotateX = useTransform(mouseYSpring, [-0.5, 0.5], [12, -12]);
  const portraitRotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseNormX.set(clientX / innerWidth - 0.5);
    mouseNormY.set(clientY / innerHeight - 0.5);
  };

  const handleMouseLeave = () => {
    mouseNormX.set(0);
    mouseNormY.set(0);
  };

  return (
    <>
      {/* ── Splash overlay ── */}
      {!splashComplete && (
        <SplashScreen onComplete={() => setSplashComplete(true)} />
      )}

      {/* ── Main Hero Section ── */}
      <main
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative min-h-screen bg-transparent overflow-hidden flex items-center justify-center selection:bg-blue-500 selection:text-white"
      >
        {/* ── Main Content Grid ── */}
        <div className="max-w-7xl mx-auto min-h-screen px-6 py-20 flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10 w-full">
          {/* ── Left Column: Profile & Typography ── */}
          <motion.div
            className="w-full lg:w-1/2 flex flex-col justify-center space-y-6"
            initial={{ opacity: 0, x: -40 }}
            animate={splashComplete ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_PREMIUM }}
          >
            {/* ── Executive 3D Cursor-Tracking Portrait Card & Status Pill ── */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div style={{ perspective: "1000px" }}>
                <motion.div
                  style={{
                    rotateX: portraitRotateX,
                    rotateY: portraitRotateY,
                    transformStyle: "preserve-3d",
                  }}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-2xl border border-white/10 ring-2 ring-blue-500/25 ring-offset-2 ring-offset-[#02030a] overflow-hidden relative shadow-[0_25px_60px_-20px_rgba(59,130,246,0.55)] bg-neutral-900/60 backdrop-blur-xl group cursor-pointer transition-shadow hover:shadow-[0_30px_70px_-20px_rgba(59,130,246,0.7)] flex-shrink-0"
                >
                  <Image
                    src={getAssetPath("/musawwir-portrait.jpg")}
                    alt="Musawwir Bhutto"
                    fill
                    priority
                    sizes="(max-width: 768px) 128px, 160px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle glass reflection overlay on photo */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </motion.div>
              </div>

              {/* Status Pill & Badge */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium backdrop-blur-md shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Open to Opportunities</span>
                </div>
                <div className="text-xs text-neutral-400 font-mono flex items-center gap-1.5 pl-0.5">
                  <Sparkles className="w-3 h-3 text-blue-400" />
                  High-Impact Mobile Engineering
                </div>
              </div>
            </div>

            {/* Headline & Subtitle */}
            <div className="space-y-3">
              <h1
                aria-label="Musawwir Bhutto"
                className="text-3xl md:text-5xl font-black text-white tracking-tight"
              >
                Musawwir Bhutto
              </h1>

              <h2 className="font-[family-name:var(--font-subtitle)] text-sm md:text-base font-semibold uppercase tracking-[0.16em] md:tracking-[0.22em] text-blue-400">
                Mobile Architect &amp; Flutter Specialist
              </h2>
            </div>

            {/* Description */}
            <p className="text-neutral-400 text-sm md:text-base max-w-xl leading-relaxed">
              Engineering enterprise mobile systems, building real products
              with Clean Architecture, declarative Riverpod state management,
              and butter-smooth 60 FPS rendering engines.
            </p>

            {/* Quick Metric Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs font-mono text-neutral-300 shadow-sm hover:border-neutral-700 transition-colors">
                ⚡ 60 FPS Fluid
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs font-mono text-neutral-300 shadow-sm hover:border-neutral-700 transition-colors">
                🧱 Clean Architecture
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs font-mono text-neutral-300 shadow-sm hover:border-neutral-700 transition-colors">
                🌊 Riverpod / Bloc
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs font-mono text-neutral-300 shadow-sm hover:border-neutral-700 transition-colors">
                🔒 Secure Apps
              </span>
            </div>

            {/* Interactive Action Row */}
            <div className="flex flex-col md:flex-row items-center w-full md:w-auto gap-4 pt-2">
              {/* Primary Button */}
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm tracking-wide transition-all border border-blue-400/50 shadow-[0_0_25px_rgba(37,99,235,0.5)] hover:shadow-[0_0_40px_rgba(37,99,235,0.8)] w-full md:w-auto text-center"
              >
                <span>View Case Studies</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              {/* Secondary Glass Button */}
              <motion.a
                href="https://github.com/MusawwirBhutto"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl backdrop-blur-md bg-white/[0.05] border border-white/10 hover:border-white/25 text-neutral-200 hover:text-white font-semibold text-sm tracking-wide transition-all shadow-lg hover:bg-white/[0.08] w-full md:w-auto text-center"
              >
                <Code2 className="w-4 h-4 text-blue-400" />
                <span>Inspect Code / GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400 opacity-60" />
              </motion.a>

              {/* Download Resume Button */}
              <motion.a
                href={getAssetPath("/Musawwir_Bhutto_Resume.pdf")}
                download
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-xl font-medium border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-all flex items-center justify-center gap-2 text-sm tracking-wide w-full md:w-auto text-center"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </motion.a>
            </div>
          </motion.div>

          {/* ── Right Column: Architect Hub Phone ── */}
          <motion.div
            className="w-full lg:w-1/2 flex items-center justify-center relative"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={splashComplete ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.25, ease: EASE_PREMIUM }}
          >
            {/* Architect Hub 3D Phone Stage */}
            <div className="relative z-10">
              <InteractivePhone />
            </div>
          </motion.div>
        </div>
      </main>

      {/* ── About Section ── */}
      <AboutSection />

      {/* ── 3D Card Deck Spread: Engineering Architecture ── */}
      <SkillsDeck />

      {/* ── Arsenal & Core Technologies (Neural Reactor) ── */}
      <TechReactor />

      {/* ── Glowing Vertical Timeline: Milestones & Recognition ── */}
      <CertificatesTimeline />

      {/* ── Pinned-Scroll Project Showcase ── */}
      <ProjectShowcase />

      {/* ── Experiments & Utilities (Personal Projects Grid) ── */}
      <PersonalProjects />

      {/* ── Interactive Terminal CTA (Footer) ── */}
      <TerminalCTA />
    </>
  );
}
