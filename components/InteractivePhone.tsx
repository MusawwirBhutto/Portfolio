"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  Wifi,
  BatteryFull,
  Signal,
  Sparkles,
  Box,
  Navigation,
  ChevronLeft,
  Zap,
  Layers,
  ArrowDownRight,
  Boxes,
} from "lucide-react";
import { getAssetPath } from "@/utils/assetPath";

type AppId = "groomin" | "dinelens" | "trackshaw";
type Screen = "home" | "launcher";

interface AppData {
  id: AppId;
  name: string;
  category: string;
  headline: string;
  summary: string;
  architecture: string;
  stats: { label: string; value: string }[];
  tags: string[];
  icon: typeof Sparkles;
  accent: string;
}

const APPS: AppData[] = [
  {
    id: "groomin",
    name: "Groomin AI",
    category: "Salon Scheduling Engine",
    headline: "AI-Powered Barber Booking & CRM",
    summary:
      "Conversational booking, automated scheduling, and a full salon CRM in one mobile workspace.",
    architecture: "Clean Architecture • Riverpod",
    stats: [
      { label: "AI Match", value: "99.2%" },
      { label: "Frame Rate", value: "60 FPS" },
    ],
    tags: ["Flutter", "Riverpod", "Firebase", "REST API"],
    icon: Sparkles,
    accent: "from-blue-500 to-indigo-600",
  },
  {
    id: "dinelens",
    name: "DineLens",
    category: "AR Menu Platform",
    headline: "Spatial 3D Food Visualization",
    summary:
      "QR menus with AR dish previews, integrated ordering, and restaurant analytics.",
    architecture: "Clean Architecture • Platform Channels",
    stats: [
      { label: "AR Tracking", value: "<12ms" },
      { label: "Model Scale", value: "1:1 Real" },
    ],
    tags: [
      "Flutter",
      "ARKit / ARCore",
      "Platform Channels",
      "Supabase",
      "Firebase",
      "Cloudflare",
      "Deployed on Custom Domain",
      "SaaS",
    ],
    icon: Box,
    accent: "from-cyan-500 to-blue-600",
  },
  {
    id: "trackshaw",
    name: "TrackShaw",
    category: "Geo-Ad Network",
    headline: "Live Telemetry & Fleet Dispatch",
    summary:
      "Geo-targeted ad delivery with real-time fleet telemetry and anti-spoofing.",
    architecture: "Clean Architecture • Riverpod",
    stats: [
      { label: "Fleet Latency", value: "<45ms" },
      { label: "Geo Tracking", value: "Real-Time" },
    ],
    tags: [
      "Flutter",
      "Riverpod",
      "Mapbox",
      "WebSockets",
      "Geo Tracking",
      "Anti-Spoofing",
    ],
    icon: Navigation,
    accent: "from-sky-400 to-emerald-500",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function StatusBar() {
  return (
    <div className="relative z-30 flex items-center justify-between px-4 pt-1 text-[9px] font-semibold tracking-wide text-white/90">
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <Signal className="h-2.5 w-2.5" strokeWidth={2.5} />
        <Wifi className="h-2.5 w-2.5" strokeWidth={2.5} />
        <BatteryFull className="h-3 w-3" strokeWidth={2} />
      </div>
    </div>
  );
}

function DynamicIsland() {
  return (
    <div className="relative z-30 mx-auto mt-1 flex h-[22px] w-[88px] items-center justify-end gap-2 rounded-full bg-black px-2.5 ring-1 ring-white/5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.06)]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#0a1420] ring-1 ring-white/10" />
      <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-gradient-to-br from-[#1b2a3a] to-[#05070c] ring-1 ring-white/10">
        <span className="h-1 w-1 rounded-full bg-blue-500/50" />
      </span>
    </div>
  );
}

export default function InteractivePhone() {
  const [screen, setScreen] = useState<Screen>("home");
  const [opening, setOpening] = useState(false);
  const [activeAppId, setActiveAppId] = useState<AppId>("groomin");
  const activeApp = APPS.find((app) => app.id === activeAppId) || APPS[0];
  const launchTimer = useRef<number | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [7, -3]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-13, -3]);

  const card1X = useTransform(mouseXSpring, [-0.5, 0.5], [-20, 20]);
  const card1Y = useTransform(mouseYSpring, [-0.5, 0.5], [-16, 16]);

  const card2X = useTransform(mouseXSpring, [-0.5, 0.5], [18, -18]);
  const card2Y = useTransform(mouseYSpring, [-0.5, 0.5], [14, -14]);

  useEffect(() => {
    return () => {
      if (launchTimer.current) window.clearTimeout(launchTimer.current);
    };
  }, []);

  const openProductions = () => {
    if (opening) return;
    setOpening(true);
    launchTimer.current = window.setTimeout(() => {
      setScreen("launcher");
      setOpening(false);
    }, 620);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center py-6 select-none"
      style={{ perspective: "1200px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{ x: card1X, y: card1Y }}
        animate={{ y: [-4, 4, -4] }}
        transition={{ y: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
        className="pointer-events-none absolute -top-3 -left-8 z-30 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/70 p-3 shadow-xl shadow-black/50 backdrop-blur-md sm:-left-16"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
          <Zap className="h-4 w-4 fill-emerald-400" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold tracking-tight text-white">
              60 FPS Locked
            </span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
          </div>
          <div className="font-mono text-[10px] text-neutral-400">
            Raster: 16.6ms • Zero Jitter
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ x: card2X, y: card2Y }}
        animate={{ y: [4, -4, 4] }}
        transition={{ y: { repeat: Infinity, duration: 4.5, ease: "easeInOut" } }}
        className="pointer-events-none absolute -bottom-3 -right-6 z-30 flex items-center gap-3 rounded-2xl border border-blue-500/20 bg-black/70 p-3 shadow-xl shadow-black/50 backdrop-blur-md sm:-right-14"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
          <Layers className="h-4 w-4" />
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-tight text-white">
            <span>Clean Arch + Riverpod</span>
            <span className="rounded bg-blue-500/20 px-1.5 py-0.5 font-mono text-[10px] text-blue-400">
              v3.0
            </span>
          </div>
          <div className="font-mono text-[10px] text-neutral-400">
            Enterprise Flutter Core
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ y: [-5, 5, -5] }}
        transition={{ y: { repeat: Infinity, duration: 5, ease: "easeInOut" } }}
        className="relative z-20 h-[600px] w-[292px] rounded-[56px] bg-gradient-to-b from-[#3a3a40] via-[#0c0c10] to-[#26262c] p-[3px] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)]"
      >
        <div className="absolute -left-[7px] top-28 h-6 w-[3px] rounded-l bg-neutral-600" />
        <div className="absolute -left-[7px] top-40 h-12 w-[3px] rounded-l bg-neutral-600" />
        <div className="absolute -left-[7px] top-52 h-12 w-[3px] rounded-l bg-neutral-600" />
        <div className="absolute -right-[7px] top-44 h-16 w-[3px] rounded-r bg-neutral-600" />

        <div className="relative h-full w-full rounded-[53px] bg-black p-[6px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[47px] bg-[#04050b]">
            <div className="pointer-events-none absolute inset-0">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${getAssetPath("/textures/phone-wallpaper.jpg")})`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/55" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_0%,rgba(2,3,10,0.35)_100%)]" />
            </div>

            <div
              className={`pointer-events-none absolute inset-0 z-[5] bg-[#04060d] transition-opacity duration-500 ${
                screen === "launcher" ? "opacity-80" : "opacity-0"
              }`}
            />

            <div className="relative z-10 flex h-full flex-col">
              <StatusBar />
              <DynamicIsland />

              <div className="relative flex-1 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  {screen === "home" ? (
                    <motion.div
                      key="home"
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.04 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="absolute inset-0 flex flex-col px-4 pb-2"
                    >
                      <div className="mt-8 text-center">
                        <div className="text-[44px] font-extralight leading-none tracking-tight text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                          9:41
                        </div>
                        <div className="mt-1 text-[9px] font-medium tracking-wide text-white/55 drop-shadow">
                          Thursday, December 3
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col items-center justify-center">
                        <motion.div
                          animate={{ y: [0, -3, 0] }}
                          transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                          className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-sky-300/40 bg-black/40 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-sky-100 shadow-[0_4px_14px_rgba(0,0,0,0.45)] backdrop-blur-md"
                        >
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
                          Click to open
                        </motion.div>
                        <button
                          type="button"
                          onClick={openProductions}
                          aria-label="Open Productions"
                          className="group flex cursor-pointer flex-col items-center gap-2 text-center outline-none"
                        >
                          <motion.div
                            whileHover={{ scale: 1.06 }}
                            whileTap={{ scale: 0.92 }}
                            transition={{ type: "spring", stiffness: 320, damping: 20 }}
                            className="relative flex h-[68px] w-[68px] items-center justify-center rounded-[19px] bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 shadow-[0_14px_32px_-8px_rgba(37,99,235,0.9)] ring-1 ring-white/25"
                          >
                            <Boxes className="h-8 w-8 text-white" strokeWidth={1.5} />
                            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[9px] font-bold text-black shadow-md">
                              3
                            </span>
                          </motion.div>
                          <span className="text-[10px] font-semibold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                            Productions
                          </span>
                          <span className="text-[8px] text-white/60 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                            3 production apps
                          </span>
                        </button>
                      </div>

                      <div className="mb-1 flex justify-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-white/80" />
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="launcher"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="absolute inset-0 flex flex-col px-4 pb-5"
                    >
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setScreen("home")}
                          aria-label="Back to home"
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/80 ring-1 ring-white/15 transition-colors hover:bg-white/20 hover:text-white"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
                          Productions
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[8px] text-white/65">
                          3 APPS
                        </span>
                      </div>

                      <div className="mt-3">
                        <div className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34D399]" />
                          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-emerald-400/90">
                            Available for work
                          </span>
                        </div>
                        <h2 className="mt-1 text-[19px] font-black leading-none tracking-tight text-white">
                          Musawwir Bhutto
                        </h2>
                        <p className="mt-1 text-[10px] font-medium text-sky-300">
                          Flutter Engineer{" "}
                          <span className="text-white/25">•</span> Mobile Architect
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/55">
                          Production apps
                        </span>
                        <span className="font-mono text-[8px] text-white/45">
                          3 deployed
                        </span>
                      </div>

                      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                        {APPS.map((app) => {
                          const Icon = app.icon;
                          const isSelected = app.id === activeAppId;

                          return (
                            <button
                              key={app.id}
                              type="button"
                              onClick={() => setActiveAppId(app.id)}
                              className={`relative flex cursor-pointer flex-col items-start gap-1.5 overflow-hidden rounded-2xl border p-2.5 text-left transition-all duration-300 ${
                                isSelected
                                  ? "border-blue-400/70 bg-gradient-to-b from-[#17305c] to-[#0b1428] shadow-[0_8px_20px_-8px_rgba(59,130,246,0.9)] ring-1 ring-blue-400/25"
                                  : "border-white/15 bg-[#0a1120]/95 shadow-[0_4px_12px_rgba(0,0,0,0.35)] hover:border-white/30 hover:bg-[#111a2e]"
                              }`}
                            >
                              <div
                                className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${app.accent} text-white shadow-md ring-1 ring-white/20`}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="truncate text-[10px] font-bold text-white">
                                  {app.name}
                                </div>
                                <div className="truncate text-[8px] text-white/60">
                                  {app.category.split(" ")[0]}
                                </div>
                              </div>
                              {isSelected && (
                                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_6px_#60A5FA]" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-2 flex flex-1 flex-col overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeApp.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.22, ease: "easeOut" }}
                            className="flex flex-1 flex-col"
                          >
                            <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0a0f1c]/95 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_24px_rgba(0,0,0,0.35)]">
                              <div
                                className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${activeApp.accent} opacity-20 blur-2xl`}
                              />
                              <div className="relative flex items-center justify-between">
                                <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-sky-300">
                                  {activeApp.category}
                                </span>
                                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[8px] text-emerald-400">
                                  Production
                                </span>
                              </div>

                              <h3 className="relative mt-1.5 text-[13px] font-bold leading-snug tracking-tight text-white">
                                {activeApp.headline}
                              </h3>

                              <p className="relative mt-1.5 text-[9px] leading-relaxed text-white/60">
                                {activeApp.summary}
                              </p>

                              <div className="relative mt-2 grid grid-cols-2 gap-1.5">
                                {activeApp.stats.map((stat) => (
                                  <div
                                    key={stat.label}
                                    className="rounded-lg border border-white/15 bg-[#05080f]/80 p-1.5"
                                  >
                                    <div className="text-[8px] text-white/55">
                                      {stat.label}
                                    </div>
                                    <div className="font-mono text-[11px] font-bold text-white">
                                      {stat.value}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="relative mt-2 flex flex-wrap gap-1">
                                {activeApp.tags.slice(0, 4).map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-white/80"
                                  >
                                    {tag}
                                  </span>
                                ))}
                                {activeApp.tags.length > 4 && (
                                  <span className="rounded border border-sky-400/40 bg-sky-400/20 px-1.5 py-0.5 font-mono text-[8px] text-sky-200">
                                    +{activeApp.tags.length - 4}
                                  </span>
                                )}
                              </div>

                              <div className="relative mt-auto flex items-center justify-between border-t border-white/10 pt-2">
                                <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-white/50">
                                  Architecture
                                </span>
                                <span className="font-mono text-[8px] text-sky-300/90">
                                  {activeApp.architecture}
                                </span>
                              </div>
                            </div>

                            <a
                              href="#projects"
                              className="group mt-2 flex items-center justify-between rounded-xl border border-blue-400/50 bg-gradient-to-r from-blue-600/50 to-sky-600/35 px-3 py-2 text-[10px] font-semibold tracking-wide text-blue-50 transition-all hover:border-blue-300/70 hover:text-white"
                            >
                              <span className="flex items-center gap-1.5">
                                <Sparkles className="h-3 w-3 text-blue-300" />
                                Explore Case Study
                              </span>
                              <span className="flex items-center gap-1 font-mono text-[9px] text-blue-300 transition-transform group-hover:translate-x-0.5">
                                Inspect
                                <ArrowDownRight className="h-3 w-3" />
                              </span>
                            </a>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mx-auto mt-1 h-1 w-24 rounded-full bg-white/50" />
            </div>

            <AnimatePresence>
              {opening && (
                <motion.div
                  key="launch"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#05060d]/95 backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 shadow-[0_14px_32px_-8px_rgba(37,99,235,0.9)] ring-1 ring-white/25"
                  >
                    <Boxes className="h-7 w-7 text-white" strokeWidth={1.5} />
                  </motion.div>
                  <div className="text-[11px] font-semibold text-white">
                    Productions
                  </div>
                  <div className="h-1 w-28 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.55, ease: "easeInOut" }}
                      className="h-full rounded-full bg-blue-500"
                    />
                  </div>
                  <div className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/40">
                    Launching production suite
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 z-40 rounded-[47px] bg-gradient-to-tr from-white/[0.06] via-transparent to-transparent shadow-[inset_0_0_50px_rgba(0,0,0,0.55)]" />
          </div>
        </div>
      </motion.div>

      <div className="mx-auto mt-4 h-6 w-48 rounded-full bg-blue-500/20 blur-xl pointer-events-none" />
    </div>
  );
}
