"use client";

import { motion } from "framer-motion";
import { Terminal, MapPin, GraduationCap, Sparkles } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-transparent border-t border-neutral-900 z-10 py-20 md:py-28 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-white/10 bg-neutral-950/60 backdrop-blur-xl p-6 sm:p-10 md:p-12 overflow-hidden shadow-[0_25px_70px_-20px_rgba(37,99,235,0.25)]"
        >
          {/* Subtle corner glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

          {/* Top metadata bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-white/10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium">
              <Terminal className="w-3.5 h-3.5" />
              <span>ABOUT ME</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                Karachi, Pakistan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                Final-Year CS
              </span>
            </div>
          </div>

          {/* Editorial Split Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
            <div className="md:col-span-4 space-y-3">
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                Building to learn.{" "}
                <span className="text-blue-400">Shipping to grow.</span>
              </h2>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 pt-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Architecture-first mindset</span>
              </div>
            </div>

            <div className="md:col-span-8 relative pl-5 sm:pl-7 border-l-2 border-blue-500/40">
              <p className="text-neutral-200 text-base sm:text-lg leading-relaxed font-normal">
                I&apos;m a final-year CS student from Karachi, Pakistan who
                learned by building. I started with Flutter, then moved into
                full-stack work, including auth, databases, and security rules.
                I also use AI tools to move faster, and to be more productive,
                but I design the architecture and can explain every decision.
                I&apos;m looking for a junior engineering role where I can keep
                learning and ship real products.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
