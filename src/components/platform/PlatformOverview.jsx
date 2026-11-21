import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  Megaphone,
  ClipboardList,
  Landmark,
  UserCheck,
  Building2,
  ShieldCheck,
  Headphones,
  ArrowUpRight,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";

const SOURCES = [
  { id: "policies", title: "Policies", icon: FileText },
  { id: "circulars", title: "Circulars", icon: Megaphone },
  { id: "procedures", title: "Procedures", icon: ClipboardList },
  { id: "regulatory", title: "Regulatory notices", icon: Landmark },
];

const TEAMS = [
  { id: "creditofficers", title: "Credit officers", icon: UserCheck },
  { id: "branchmanagers", title: "Branch managers", icon: Building2 },
  { id: "compliance", title: "Compliance", icon: ShieldCheck },
  { id: "operations", title: "Operations", icon: Headphones },
];

const ENGINES = [
  {
    id: "dii",
    code: "DII",
    action: "Ingest",
    position: "top",
    name: "Document Intelligence Ingestion",
    description:
      "Ingests scanned PDFs, circulars, and internal manuals. Reconstructs complex tables, extracts nested legal clauses, and indexes document hierarchies.",
    icon: Layers,
  },
  {
    id: "dgk",
    code: "DGK",
    action: "Ground",
    position: "right",
    name: "Deterministic Grounding Kernel",
    description:
      "Binds every answer to an exact clause and section number. If the clause isn't in your verified repository, Governix doesn't answer.",
    icon: Sparkles,
  },
  {
    id: "crs",
    code: "CRS",
    action: "Monitor",
    position: "bottom",
    name: "Continuous Regulatory Sentinel",
    description:
      "Monitors daily regulator updates from RBI, SEBI, and FEMA. Detects policy deltas between historical and updated circulars before drift occurs.",
    icon: Terminal,
  },
  {
    id: "fbg",
    code: "FBG",
    action: "Deliver",
    position: "left",
    name: "Frontline Banker Gateway",
    description:
      "Delivers instant, verified answers and clause citations directly to credit underwriters, tellers, and branch teams inside everyday banking workflows.",
    icon: Cpu,
  },
];

export default function PlatformOverview() {
  const [activeEngineId, setActiveEngineId] = useState("dgk");
  const activeEngine =
    ENGINES.find((e) => e.id === activeEngineId) || ENGINES[1];

  return (
    <section className="relative overflow-hidden bg-[#0c0e12] py-20 lg:py-28 text-white select-none">
      {/* Background Ambient Glow & Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(235,94,40,0.07),transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:48px_48px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1340px)] px-2 sm:px-4">
        {/* ============================================================== */}
        {/* SECTION HEADER: Text Animations & Typography                  */}
        {/* ============================================================== */}
        <div className="mx-auto max-w-[860px] text-center">
          {/* Eyebrow with Pulsing Orange Dot */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-[#eb5e28] uppercase"
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: "easeInOut",
              }}
              className="size-1.5 rounded-full bg-[#eb5e28] shadow-[0_0_8px_#eb5e28]"
            />
            <span>HOW IT WORKS</span>
          </motion.div>

          {/* Masked Slide-up Headline Animation */}
          <div className="mt-3.5 overflow-hidden">
            <motion.h2
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.75,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                fontFamily: "Sora, sans-serif",
                letterSpacing: "-1.3px",
              }}
              className="text-[32px] sm:text-[46px] lg:text-[54px] font-semibold leading-[1.12] text-white"
            >
              From scattered files to trusted answers.
            </motion.h2>
          </div>

          {/* Subtitle Fade Animation */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.22, ease: "easeOut" }}
            className="mx-auto mt-4 max-w-[700px] text-[15px] sm:text-[16px] leading-relaxed text-[#9ca3af]"
          >
            Your documents go in. Four proprietary engines check, version and
            protect them. Your teams get the right answer — and nothing they
            shouldn't see.
          </motion.p>
        </div>

        {/* ============================================================== */}
        {/* INTERACTIVE KNOWLEDGE HUB & ORBIT ENGINE ARCHITECTURE           */}
        {/* ============================================================== */}
        <div className="relative mt-14 lg:mt-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
            {/* ==================== LEFT: YOUR SOURCES ==================== */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-end space-y-3 z-10">
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="font-mono text-[10.5px] font-semibold tracking-wider text-[#6b7280] uppercase mb-1 block self-center lg:self-end"
              >
                YOUR SOURCES
              </motion.span>

              {SOURCES.map((source, index) => {
                const Icon = source.icon;
                return (
                  <motion.div
                    key={source.id}
                    initial={{ opacity: 0, x: -35 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.12 + index * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ x: 3 }}
                    className="group relative flex w-full max-w-[270px] items-center gap-3.5 rounded-xl border border-[#212631] bg-[#141820]/90 px-4 py-3.5 transition-all duration-200 hover:border-[#384050] hover:bg-[#1a202c]"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-[#9ca3af] transition-colors group-hover:text-white group-hover:bg-[#eb5e28]/20">
                      <Icon className="size-4" />
                    </span>
                    <span className="font-medium text-[13.5px] text-[#d1d5db] group-hover:text-white">
                      {source.title}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* ==================== CENTER: 4-ENGINE ORBIT HUB ==================== */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[360px] sm:min-h-[440px]">
              {/* Outer Orbit Path */}
              <div className="absolute size-[290px] sm:size-[360px] rounded-full border border-dashed border-[#242935] pointer-events-none" />

              {/* Dynamic SVG Connection Splines (Desktop) */}
              <svg
                className="absolute inset-0 size-full pointer-events-none hidden lg:block overflow-visible"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="streamGradLeft"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#eb5e28" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#eb5e28" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient
                    id="streamGradRight"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#eb5e28" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#eb5e28" stopOpacity="0.1" />
                  </linearGradient>
                </defs>

                {/* Left Stream lines (Sources converging to FBG Deliver) */}
                <path
                  d="M 12 85 C 80 85, 120 210, 195 220"
                  fill="none"
                  stroke="#252b37"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d="M 12 140 C 80 140, 120 215, 195 220"
                  fill="none"
                  stroke="#252b37"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d="M 12 195 C 80 195, 120 220, 195 220"
                  fill="none"
                  stroke="#252b37"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d="M 12 250 C 80 250, 120 225, 195 220"
                  fill="none"
                  stroke="#252b37"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />

                {/* Animated Light Flow Left */}
                <motion.path
                  d="M 12 140 C 80 140, 120 215, 195 220"
                  fill="none"
                  stroke="url(#streamGradLeft)"
                  strokeWidth="2"
                  strokeDasharray="16 140"
                  animate={{ strokeDashoffset: [-160, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.4,
                    ease: "linear",
                  }}
                />

                {/* Right Stream lines (DGK Ground branching to Teams) */}
                <path
                  d="M 465 220 C 530 220, 570 85, 650 85"
                  fill="none"
                  stroke="#252b37"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d="M 465 220 C 530 220, 570 140, 650 140"
                  fill="none"
                  stroke="#252b37"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d="M 465 220 C 530 220, 570 195, 650 195"
                  fill="none"
                  stroke="#252b37"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d="M 465 220 C 530 220, 570 250, 650 250"
                  fill="none"
                  stroke="#252b37"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />

                {/* Animated Light Flow Right */}
                <motion.path
                  d="M 465 220 C 530 220, 570 140, 650 140"
                  fill="none"
                  stroke="url(#streamGradRight)"
                  strokeWidth="2"
                  strokeDasharray="16 140"
                  animate={{ strokeDashoffset: [0, -160] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.4,
                    ease: "linear",
                  }}
                />
              </svg>

              {/* "Files" label on left flow */}
              <span className="hidden lg:block absolute left-[18%] top-[48%] -translate-y-1/2 text-[10px] font-mono text-[#6b7280]">
                Files
              </span>

              {/* "Answers" label on right flow */}
              <span className="hidden lg:block absolute right-[17%] top-[48%] -translate-y-1/2 text-[10px] font-mono text-[#6b7280]">
                Answers
              </span>

              {/* Central Core: Governix Hub */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex size-[120px] sm:size-[136px] flex-col items-center justify-center rounded-2xl border border-[#2b313f] bg-gradient-to-b from-[#191d26] via-[#13161e] to-[#0e1016] shadow-[0_0_45px_rgba(235,94,40,0.14)]"
              >
                {/* Governix 4-bar logo */}
                <div className="flex items-end gap-1 mb-2">
                  <span className="h-3.5 w-1 rounded-[1.5px] bg-[#d05322]" />
                  <span className="h-6 w-1 rounded-[1.5px] bg-[#eb5e28]" />
                  <span className="h-4.5 w-1 rounded-[1.5px] bg-[#ff733b]" />
                  <span className="h-5.5 w-1 rounded-[1.5px] bg-[#eb5e28]" />
                </div>
                <span
                  style={{ fontFamily: "Sora, sans-serif" }}
                  className="text-[14px] font-semibold text-white tracking-wide"
                >
                  Governix
                </span>
              </motion.div>

              {/* ========================================================== */}
              {/* 4 PROPRIETARY ENGINE PILLS ON THE ORBIT                    */}
              {/* ========================================================== */}
              {ENGINES.map((engine) => {
                const isActive = activeEngineId === engine.id;

                // Positioning on orbit
                let posClass = "";
                if (engine.position === "top")
                  posClass =
                    "top-[10px] sm:top-[22px] left-1/2 -translate-x-1/2";
                if (engine.position === "bottom")
                  posClass =
                    "bottom-[10px] sm:bottom-[22px] left-1/2 -translate-x-1/2";
                if (engine.position === "left")
                  posClass =
                    "left-[14px] sm:left-[26px] top-1/2 -translate-y-1/2";
                if (engine.position === "right")
                  posClass =
                    "right-[14px] sm:right-[26px] top-1/2 -translate-y-1/2";

                return (
                  <motion.button
                    key={engine.id}
                    type="button"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setActiveEngineId(engine.id)}
                    className={`absolute z-20 flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all duration-300 cursor-pointer ${posClass} ${
                      isActive
                        ? "border-[#eb5e28] bg-[#eb5e28] text-white shadow-[0_0_24px_rgba(235,94,40,0.55)]"
                        : "border-[#2c3240] bg-[#12161f] text-[#d1d5db] hover:border-[#424b5d] hover:text-white"
                    }`}
                  >
                    <span
                      className={`font-mono text-[9.5px] font-bold px-1.5 py-0.5 rounded ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white/5 text-[#9ca3af]"
                      }`}
                    >
                      {engine.code}
                    </span>
                    <span>{engine.action}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* ==================== RIGHT: YOUR TEAMS ==================== */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-start space-y-3 z-10">
              <motion.span
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="font-mono text-[10.5px] font-semibold tracking-wider text-[#6b7280] uppercase mb-1 block self-center lg:self-start"
              >
                YOUR TEAMS
              </motion.span>

              {TEAMS.map((team, index) => {
                const Icon = team.icon;
                return (
                  <motion.div
                    key={team.id}
                    initial={{ opacity: 0, x: 35 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.12 + index * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ x: -3 }}
                    className="group relative flex w-full max-w-[270px] items-center justify-between rounded-xl border border-[#212631] bg-[#141820]/90 px-4 py-3.5 transition-all duration-200 hover:border-[#384050] hover:bg-[#1a202c]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-[#9ca3af] transition-colors group-hover:text-white group-hover:bg-[#eb5e28]/20">
                        <Icon className="size-4" />
                      </span>
                      <span className="font-medium text-[13.5px] text-[#d1d5db] group-hover:text-white">
                        {team.title}
                      </span>
                    </div>

                    <ArrowUpRight className="size-3.5 text-[#6b7280] transition-transform group-hover:text-[#eb5e28] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ============================================================== */}
          {/* BOTTOM DYNAMIC ENGINE EXPLANATION CARD (Active Engine)         */}
          {/* ============================================================== */}
          <div className="mt-12 max-w-[780px] mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEngine.id}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-start gap-4 rounded-2xl border border-[#262c38] bg-[#12151c]/90 p-5 sm:p-6 backdrop-blur-md shadow-lg"
              >
                {/* Engine Icon */}
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eb5e28]/15 border border-[#eb5e28]/30 text-[#eb5e28]">
                  <activeEngine.icon className="size-5" />
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="font-mono text-[10px] font-bold text-[#eb5e28] bg-[#eb5e28]/15 px-2 py-0.5 rounded">
                      {activeEngine.code}
                    </span>
                    <b
                      style={{ fontFamily: "Sora, sans-serif" }}
                      className="text-[14px] sm:text-[15px] font-semibold text-white tracking-tight"
                    >
                      {activeEngine.name}
                    </b>
                  </div>

                  <p className="text-[13px] sm:text-[13.5px] leading-relaxed text-[#9ca3af]">
                    {activeEngine.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
