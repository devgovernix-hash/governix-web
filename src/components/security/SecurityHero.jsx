import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Shield,
  Lock,
  Zap,
  ArrowUpRight,
  Sparkles,
  Key,
  Fingerprint,
  FileCheck,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  Eye,
  Sliders,
  Database,
  Search,
  Server,
  Cloud,
  Layers,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SecurityHero() {
  const [entropyLevel, setEntropyLevel] = useState(8);
  const [copiedKey, setCopiedKey] = useState(false);

  const handleCopy = () => {
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#fafafc] text-gov-text py-12 sm:py-16 lg:py-20 selection:bg-gov-soft selection:text-gov-text">
      {/* Background Subtle Ambience & Radial Glows */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:28px_28px] opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 left-1/4 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-40 right-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.07),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
        {/* ==================================================================== */}
        {/* TOP HERO SECTION: Headline + Conveyor Track / Vault Machine         */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline & Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5 lg:space-y-6 text-left"
          >
            {/* Tag / Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gov-border/80 shadow-2xs">
              <Zap className="size-3.5 text-gov-accent fill-gov-accent" />
              <span className="text-[11.5px] font-mono font-semibold uppercase tracking-wider text-gov-text">
                Bank-Grade Cryptographic Defense
              </span>
            </div>

            {/* Headline with Playful Badges Matching Reference */}
            <h1 className="text-[clamp(32px,3.8vw,52px)] font-bold text-gov-text tracking-tight leading-[1.14] font-sans">
              Supercharge Banking Secrets{" "}
              <span className="inline-flex items-center justify-center size-9 sm:size-11 align-middle rounded-2xl bg-gradient-to-tr from-[#eb5e28] to-[#ff7a45] text-white shadow-md shadow-gov-accent/25 mx-1 transition-transform hover:scale-110">
                <Lock className="size-4.5 sm:size-5.5" />
              </span>{" "}
              for Ultimate Protection{" "}
              <span className="inline-flex items-center justify-center size-9 sm:size-11 align-middle rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-gov-accent text-white shadow-md shadow-indigo-500/20 mx-1 transition-transform hover:scale-110">
                <Shield className="size-4.5 sm:size-5.5" />
              </span>
            </h1>

            {/* Narrative Description */}
            <p className="text-[14.5px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal max-w-[520px]">
              No more fragmented circulars or compliance leaks. Governix gives
              your banking institution immutable vaults, instant audit trails,
              and zero-drift cryptographic isolation built for strictly
              regulated finance.
            </p>

            {/* Action CTA Button */}
            <div className="pt-2">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-gov-accent via-[#eb5e28] to-[#ff7a45] text-white font-medium text-[13.5px] shadow-md shadow-gov-accent/25 hover:shadow-lg hover:shadow-gov-accent/35 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Schedule Security Briefing</span>
                <span className="size-5 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUpRight className="size-3 text-white" />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: 3D Holographic Track & Automated Dispenser Machine */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative w-full h-[360px] sm:h-[400px] flex items-center justify-center select-none"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gov-accent/10 via-purple-500/10 to-indigo-500/15 rounded-3xl blur-2xl -z-10" />

            {/* Outer Stage Canvas */}
            <div className="relative w-full h-full rounded-3xl bg-white/60 backdrop-blur-md border border-gov-border/80 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden flex items-center justify-center p-6">
              {/* Subtle Perspective Grid Surface */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {/* Futuristic Conveyor Ramp & Conduit (S-Curved SVG Track) */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 540 380"
                fill="none"
              >
                <defs>
                  {/* Track Gradient */}
                  <linearGradient
                    id="conveyorGradient"
                    x1="40"
                    y1="280"
                    x2="460"
                    y2="120"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="40%" stopColor="#f3f4f6" stopOpacity="0.95" />
                    <stop offset="70%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#eb5e28" stopOpacity="0.2" />
                  </linearGradient>

                  {/* Laser Beam Gradient */}
                  <linearGradient
                    id="laserGlow"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#eb5e28" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
                  </linearGradient>

                  <filter
                    id="trackShadow"
                    x="-10%"
                    y="-10%"
                    width="130%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="14"
                      stdDeviation="16"
                      floodColor="#000"
                      floodOpacity="0.08"
                    />
                  </filter>
                </defs>

                {/* Glass Acrylic Feeding Tube at Top-Right */}
                <path
                  d="M 400 30 C 400 90, 420 120, 430 160"
                  stroke="url(#conveyorGradient)"
                  strokeWidth="48"
                  strokeLinecap="round"
                  className="opacity-70"
                />
                <path
                  d="M 400 30 C 400 90, 420 120, 430 160"
                  stroke="#a78bfa"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  className="opacity-40"
                />

                {/* S-Curved Highway Track */}
                <path
                  d="M 30 300 C 120 280, 160 210, 260 220 C 340 230, 380 180, 440 180"
                  stroke="url(#conveyorGradient)"
                  strokeWidth="38"
                  strokeLinecap="round"
                  filter="url(#trackShadow)"
                />
                {/* Central Track Illumination Guide */}
                <path
                  d="M 40 300 C 120 280, 160 210, 260 220 C 340 230, 380 180, 430 180"
                  stroke="url(#laserGlow)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="opacity-80"
                />
              </svg>

              {/* 3D Holographic Token 1 (Left Lower Track - Rainbow Holographic) */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotateZ: [-4, 4, -4],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4.2,
                  ease: "easeInOut",
                }}
                className="absolute left-10 sm:left-14 bottom-14 z-20"
              >
                <div className="relative size-16 sm:size-20 rounded-full bg-gradient-to-tr from-[#ff6b6b] via-[#4ecdc4] to-[#ffe66d] p-[2.5px] shadow-[0_12px_28px_rgba(0,0,0,0.15)] flex items-center justify-center">
                  <div className="size-full rounded-full bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-1 border border-white/80">
                    <span className="text-[14px]">🌈</span>
                    <span className="text-[8.5px] font-mono font-bold tracking-tight text-gov-text">
                      AES-256
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* 3D Holographic Token 2 (Mid Track - Violet / Purple Iridescent) */}
              <motion.div
                animate={{
                  y: [0, -7, 0],
                  rotateZ: [5, -5, 5],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3.8,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="absolute left-[38%] sm:left-[42%] top-[34%] z-20"
              >
                <div className="relative size-16 sm:size-20 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-500 to-purple-400 p-[2.5px] shadow-[0_14px_30px_rgba(124,58,237,0.25)] flex items-center justify-center">
                  <div className="size-full rounded-full bg-gradient-to-b from-[#2e1065] to-[#4c1d95] flex flex-col items-center justify-center text-center p-1 text-white shadow-inner">
                    <ShieldCheck className="size-4 sm:size-5 text-purple-300" />
                    <span className="text-[8px] font-mono font-bold tracking-tight text-purple-200 mt-0.5">
                      SHA-256
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* 3D Holographic Token 3 (Upper Track - Governix Brand Accent) */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                  rotateZ: [-6, 6, -6],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4.6,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="absolute right-[28%] sm:right-[26%] top-[12%] z-20"
              >
                <div className="relative size-14 sm:size-16 rounded-full bg-gradient-to-tr from-gov-accent via-[#ff7a45] to-amber-300 p-[2px] shadow-[0_12px_26px_rgba(235,94,40,0.25)] flex items-center justify-center">
                  <div className="size-full rounded-full bg-white flex flex-col items-center justify-center text-center p-1">
                    <CheckCircle2 className="size-4 text-gov-accent" />
                    <span className="text-[7.5px] font-mono font-bold tracking-tight text-gov-text">
                      RBI SEALED
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Automated Vault Dispenser Unit (Right Side Terminal) */}
              <div className="absolute right-4 sm:right-6 top-[20%] z-20 w-[110px] sm:w-[130px] rounded-2xl bg-white border border-gov-border/90 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.08)] space-y-2.5">
                {/* Dispenser Header & Top Glass Scanner Chamber */}
                <div className="flex items-center justify-between border-b border-gov-border/60 pb-1.5">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-gov-muted">
                    HSM-VAULT 01
                  </span>
                </div>

                {/* Transparent Scanning Window */}
                <div className="relative h-14 rounded-lg bg-gradient-to-b from-indigo-50/80 to-purple-50/50 border border-indigo-200/60 overflow-hidden flex items-center justify-center">
                  <motion.div
                    animate={{ y: [-20, 20, -20] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: "easeInOut",
                    }}
                    className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-gov-accent to-transparent shadow-[0_0_8px_#eb5e28]"
                  />
                  <Lock className="size-5 text-indigo-600/80" />
                </div>

                {/* Control Dials / Status Lights */}
                <div className="flex items-center justify-between px-1">
                  <span className="size-2 rounded-full bg-indigo-500" />
                  <span className="size-2 rounded-full bg-gov-accent" />
                  <span className="size-2 rounded-full bg-emerald-400" />
                  <span className="text-[7.5px] font-mono font-bold text-gov-muted">
                    100% OK
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ==================================================================== */}
        {/* BENTO GRID (7 DISTINCT SECURITY CARDS MATCHING REFERENCE UI)         */}
        {/* ==================================================================== */}
        <div className="space-y-6 lg:space-y-7">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {/* ================================================================ */}
            {/* CARD 1 (Top-Left, 2 COLS WIDE): Zero-Drift Compliance Fortress   */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-2 rounded-3xl bg-white border border-gov-border/90 p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Subtle Ambient Radial Glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-b from-gov-accent/6 to-transparent rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-5 text-left max-w-2xl relative z-10">
                {/* Headline Matching "Passwords Suck We Fix That" */}
                <h2 className="text-[clamp(26px,3.2vw,40px)] font-bold text-gov-text tracking-tight font-sans leading-[1.18]">
                  Zero-Drift Compliance{" "}
                  <span className="inline-flex items-center justify-center size-8 align-middle rounded-lg bg-gov-accent/10 text-gov-accent border border-gov-accent/20 mx-1">
                    <FileCheck className="size-4.5" />
                  </span>{" "}
                  We Guarantee That
                </h2>

                {/* Narrative Subtext */}
                <p className="text-[14.5px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal">
                  Fragmented circulars, loose permissions, or outdated branch
                  SOPs? Governix delivers zero-drift, tamper-proof policy
                  management that maps directly to branch clearance
                  hierarchies. Stay locked in, not locked out.
                </p>
              </div>

              {/* Status Footer Pill */}
              <div className="pt-6 border-t border-gov-border/50 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-gov-secondary relative z-10">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-semibold text-gov-text">
                    Deterministic Clause Grounding
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-gov-soft border border-gov-border/80 text-gov-muted font-bold">
                  SHA-256 Cryptographic Hash Sealed
                </span>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 2 (Top-Right, 1 COL WIDE): Sync That Follows Your Flow      */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-1 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(139,92,246,0.09)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-2 text-left">
                <h3 className="text-[17px] font-bold text-gov-text tracking-tight font-sans">
                  Sync That Follows Your Flow
                </h3>
                <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                  Your master circulars, synchronized everywhere you operate.
                  Real-time cryptographic sync across Regional Directorates and
                  branch terminals with flawless precision.
                </p>
              </div>

              {/* Visual: Concentric Radar Rings & Glowing Cloud Sync Node */}
              <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-b from-purple-50/40 to-white flex items-center justify-center overflow-hidden my-4">
                {/* Concentric Sonar Rings */}
                <div className="absolute size-32 rounded-full border border-purple-200/50" />
                <div className="absolute size-24 rounded-full border border-purple-300/40 animate-ping opacity-25" />
                <div className="absolute size-20 rounded-full border border-purple-300/60" />

                {/* Glowing Center Node with Cloud / Sync Icon */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 size-12 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 text-white flex items-center justify-center shadow-[0_8px_20px_rgba(139,92,246,0.35)]"
                >
                  <Cloud className="size-5.5 text-white" />
                </motion.div>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 3 (Middle-Left, 1 COL WIDE): Dark Web Radar / Threat Radar  */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-1 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(139,92,246,0.09)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-2 text-left">
                <h3 className="text-[17px] font-bold text-gov-text tracking-tight font-sans">
                  Automated Threat Radar
                </h3>
                <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                  We scan institutional circular feeds 24/7 and alert compliance
                  officers immediately if any statutory directive drifts or
                  conflicts.
                </p>
              </div>

              {/* Visual: Purple Glowing Radar Dome with Central Shield */}
              <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-tr from-purple-700 via-indigo-600 to-purple-800 flex items-center justify-center overflow-hidden my-4 shadow-inner">
                {/* Radar Sweep Rings */}
                <div className="absolute size-36 rounded-full border border-white/15" />
                <div className="absolute size-24 rounded-full border border-white/20" />
                <div className="absolute size-14 rounded-full border border-white/25" />

                {/* Central Shield Badge */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.5,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 size-11 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shadow-lg"
                >
                  <Shield className="size-5.5 text-white" />
                </motion.div>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 4 (Middle-Right, 2 COLS WIDE): HSM Key Generator on Steroids*/}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-2 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-2 text-left">
                <h3 className="text-[18px] font-bold text-gov-text tracking-tight font-sans">
                  Key Lifecycle & Entropy Generator
                </h3>
                <p className="text-[13px] text-gov-secondary leading-relaxed max-w-xl">
                  Hardware-backed HSM key rotation in sub-seconds. Configurable
                  entropy and multi-tier cryptographic clearance for institutional
                  vaults.
                </p>
              </div>

              {/* Visual: Floating Pill Bar with Progressive Glowing Dots */}
              <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 to-white border border-gov-border/60 flex items-center justify-center p-4 my-3 overflow-hidden select-none">
                {/* Background matrix dots */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "radial-gradient(#000 0.75px, transparent 0.75px)",
                    backgroundSize: "16px 16px",
                  }}
                />

                {/* The Floating Pill Bar */}
                <div className="relative z-10 w-full max-w-[440px] px-5 py-3 rounded-full bg-white border border-gov-border shadow-md flex items-center justify-between gap-4">
                  {/* Progressive Glowing Gradient Dots (10 dots) */}
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((dot) => (
                      <span
                        key={dot}
                        className={`size-2.5 sm:size-3 rounded-full transition-all duration-300 ${
                          dot <= entropyLevel
                            ? dot <= 4
                              ? "bg-gov-accent shadow-[0_0_8px_rgba(235,94,40,0.7)]"
                              : dot <= 7
                              ? "bg-purple-600 shadow-[0_0_8px_rgba(147,51,234,0.7)]"
                              : "bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.7)]"
                            : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Right Icon Button */}
                  <button
                    onClick={handleCopy}
                    className="size-7 rounded-full bg-gov-soft hover:bg-gov-accent/10 text-gov-secondary hover:text-gov-accent flex items-center justify-center transition-colors border border-gov-border/80"
                    title="Rotate Key"
                  >
                    {copiedKey ? (
                      <CheckCircle2 className="size-3.5 text-emerald-600" />
                    ) : (
                      <Eye className="size-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 5 (Bottom-Left, 1 COL WIDE): Auto-Fill / Delta Diffing      */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-1 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-2 text-left">
                <h3 className="text-[17px] font-bold text-gov-text tracking-tight font-sans">
                  Delta Diffing That Pops Off
                </h3>
                <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                  No more line-by-line manual audit struggles. Governix instantly
                  compares revisions across central bank circulars in milliseconds.
                </p>
              </div>

              {/* Visual: Mockup Credential / Circular Field with Action Pill */}
              <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/50 to-white border border-gov-border/60 p-3 flex flex-col justify-center gap-2.5 my-3">
                <div className="px-3 py-2 rounded-xl bg-white border border-gov-border text-[10.5px] font-mono text-gov-secondary truncate">
                  RBI/2024-25/Dir-88.pdf
                </div>
                <div className="px-3 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-gov-accent text-white font-mono text-[10.5px] font-bold flex items-center justify-between shadow-sm">
                  <span>Clause 14.a Grounded</span>
                  <CheckCircle2 className="size-3.5 text-white" />
                </div>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 6 (Bottom-Center, 1 COL WIDE): Hack-Proof Encryption        */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-1 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-2 text-left">
                <h3 className="text-[17px] font-bold text-gov-text tracking-tight font-sans">
                  Institutional-Grade Encryption
                </h3>
                <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                  Your policies are locked with AES-256-GCM at rest and TLS 1.3
                  in transit. Verified by leading global compliance auditors.
                </p>
              </div>

              {/* Visual: Lock Badge surrounded by compliance certification icons */}
              <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/50 to-white border border-gov-border/60 flex items-center justify-center p-3 my-3">
                <div className="relative z-10 size-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-gov-accent text-white flex items-center justify-center shadow-md">
                  <Lock className="size-5.5 text-white" />
                </div>

                {/* Floating Cert Badges */}
                <span className="absolute top-3 left-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-gov-muted shadow-2xs">
                  SOC 2 TYPE II
                </span>
                <span className="absolute bottom-3 right-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-emerald-700 shadow-2xs">
                  ISO 27001
                </span>
                <span className="absolute top-3 right-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-gov-muted shadow-2xs">
                  FIDO2
                </span>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 7 (Bottom-Right, 1 COL WIDE): Biometric / Touch ID Flex     */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-1 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(139,92,246,0.09)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-2 text-left">
                <h3 className="text-[17px] font-bold text-gov-text tracking-tight font-sans">
                  Dual-Custody & Biometric
                </h3>
                <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                  Authorize high-risk circular amendments with biometric Touch ID,
                  hardware FIDO2 keys, and branch manager dual authorization.
                </p>
              </div>

              {/* Visual: Floating Touch ID Pill Mockup Matching Reference */}
              <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/50 to-white border border-gov-border/60 flex items-center justify-center p-3 my-3">
                <div className="relative z-10 px-4 py-2.5 rounded-full bg-white border border-gov-border shadow-sm flex items-center gap-3">
                  <span className="text-[11.5px] font-sans font-semibold text-gov-text">
                    Touch ID
                  </span>
                  <span className="size-7 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 text-white flex items-center justify-center shadow-xs">
                    <Fingerprint className="size-4 text-white" />
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}