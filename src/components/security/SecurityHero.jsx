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
  Cloud,
  Check,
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
    <section className="relative w-full overflow-hidden bg-[#fafafc] text-gov-text pt-8 sm:pt-10 lg:pt-12 pb-16 lg:pb-24 selection:bg-gov-soft selection:text-gov-text border-b border-gov-border/60">
      {/* Subtle Background Radial Auras strictly in Governix brand theme */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-12 left-1/3 -translate-x-1/2 h-[550px] w-[650px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.06),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-48 right-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,122,69,0.05),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-14">
        {/* ==================================================================== */}
        {/* TOP HERO SECTION: Clean 2-Line Headline + 3D Track Machine Visual   */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline & Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5 text-left"
          >
            {/* Tag / Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gov-border text-gov-accent shadow-2xs">
              <Zap className="size-3.5 fill-gov-accent text-gov-accent" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gov-text">
                Bank-Grade Cryptographic Defense
              </span>
            </div>

            {/* Clean, Non-wrapping Headline with embedded brand badge */}
            <h1 className="text-[clamp(30px,3.6vw,48px)] font-bold text-gov-text tracking-tight leading-[1.16] font-sans">
              Supercharge Banking Secrets{" "}
              <span className="inline-flex items-center justify-center size-8 sm:size-10 align-middle rounded-xl bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white shadow-sm shadow-gov-accent/25 mx-1 transition-transform hover:scale-105">
                <Lock className="size-4 sm:size-5" />
              </span>
              <br />
              for Institutional Protection
            </h1>

            {/* Narrative Description */}
            <p className="text-[14px] sm:text-[15px] text-gov-secondary leading-relaxed font-normal max-w-[500px]">
              No more fragmented circulars or compliance leaks. Governix gives
              your banking institution immutable vaults, instant audit trails,
              and zero-drift cryptographic isolation built for strictly
              regulated finance.
            </p>

            {/* Action CTA Button */}
            <div className="pt-1.5">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gov-accent hover:bg-[#d94e18] text-white font-medium text-[13.5px] shadow-sm shadow-gov-accent/25 hover:shadow-md hover:shadow-gov-accent/35 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Schedule Security Briefing</span>
                <span className="size-5 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUpRight className="size-3 text-white" />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: 3D Holographic Pipeline & HSM Dispenser Unit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative w-full h-[360px] sm:h-[390px] flex items-center justify-center select-none"
          >
            {/* Ambient Card Backlight strictly in Governix soft warm aura */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gov-accent/8 via-gov-soft/40 to-transparent rounded-3xl blur-2xl -z-10" />

            {/* Outer Stage Canvas */}
            <div className="relative w-full h-full rounded-3xl bg-white border border-gov-border/90 shadow-[0_16px_40px_rgba(0,0,0,0.04)] overflow-hidden flex items-center justify-center p-6">
              {/* Subtle Warm Grid Surface */}
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "radial-gradient(#eb5e28 0.75px, transparent 0.75px)",
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Futuristic Conveyor Ramp & Conduit (S-Curved Elevated Track) */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 540 380"
                fill="none"
              >
                <defs>
                  {/* Track 3D Gradient */}
                  <linearGradient
                    id="themeConveyorGradient"
                    x1="40"
                    y1="290"
                    x2="450"
                    y2="140"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#f7f6f4" stopOpacity="0.95" />
                    <stop offset="75%" stopColor="#ffffff" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#eb5e28" stopOpacity="0.3" />
                  </linearGradient>

                  {/* Laser Guide Beam in Governix Accent */}
                  <linearGradient
                    id="govLaserGlow"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#eb5e28" stopOpacity="0.9" />
                    <stop offset="60%" stopColor="#ff7a45" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
                  </linearGradient>

                  <filter
                    id="govTrackShadow"
                    x="-10%"
                    y="-10%"
                    width="130%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="12"
                      stdDeviation="14"
                      floodColor="#eb5e28"
                      floodOpacity="0.1"
                    />
                  </filter>
                </defs>

                {/* Translucent Acrylic Feeding Tube at Top-Right */}
                <path
                  d="M 390 25 C 390 85, 415 115, 425 155"
                  stroke="url(#themeConveyorGradient)"
                  strokeWidth="50"
                  strokeLinecap="round"
                  className="opacity-75"
                />
                <path
                  d="M 390 25 C 390 85, 415 115, 425 155"
                  stroke="#eb5e28"
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                  className="opacity-35"
                />

                {/* S-Curved Highway Track */}
                <path
                  d="M 35 295 C 125 275, 165 205, 265 215 C 345 225, 385 175, 435 175"
                  stroke="url(#themeConveyorGradient)"
                  strokeWidth="42"
                  strokeLinecap="round"
                  filter="url(#govTrackShadow)"
                />
                {/* Central Track Illumination Guide Line */}
                <path
                  d="M 45 295 C 125 275, 165 205, 265 215 C 345 225, 385 175, 425 175"
                  stroke="url(#govLaserGlow)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="opacity-90"
                />
              </svg>

              {/* 3D Token 1 (Lower Track: Governix Warm Accent Gold Minted Coin) */}
              <motion.div
                animate={{
                  y: [0, -7, 0],
                  rotateZ: [-3, 3, -3],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute left-10 sm:left-14 bottom-14 z-20"
              >
                <div className="relative size-16 sm:size-18 rounded-full bg-gradient-to-tr from-gov-accent via-[#ffaa40] to-amber-200 p-[2.5px] shadow-[0_12px_28px_rgba(235,94,40,0.22)] flex items-center justify-center">
                  <div className="size-full rounded-full bg-white flex flex-col items-center justify-center text-center p-1 border border-white/80">
                    <Lock className="size-3.5 text-gov-accent" />
                    <span className="text-[8.5px] font-mono font-bold tracking-tight text-gov-text mt-0.5">
                      AES-256
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* 3D Token 2 (Mid Track: Institutional Slate & Copper Token) */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                  rotateZ: [4, -4, 4],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3.6,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
                className="absolute left-[38%] sm:left-[42%] top-[34%] z-20"
              >
                <div className="relative size-16 sm:size-18 rounded-full bg-gradient-to-tr from-[#252422] via-[#403d39] to-gov-accent p-[2.5px] shadow-[0_12px_26px_rgba(37,36,34,0.22)] flex items-center justify-center">
                  <div className="size-full rounded-full bg-[#1c1d22] flex flex-col items-center justify-center text-center p-1 text-white shadow-inner">
                    <ShieldCheck className="size-4 text-gov-accent" />
                    <span className="text-[8px] font-mono font-bold tracking-tight text-amber-100 mt-0.5">
                      SHA-256
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* 3D Token 3 (Upper Track: Emerald Grounded Token) */}
              <motion.div
                animate={{
                  y: [0, -5, 0],
                  rotateZ: [-5, 5, -5],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4.4,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="absolute right-[28%] sm:right-[26%] top-[12%] z-20"
              >
                <div className="relative size-14 sm:size-16 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-300 p-[2px] shadow-[0_10px_24px_rgba(16,185,129,0.2)] flex items-center justify-center">
                  <div className="size-full rounded-full bg-white flex flex-col items-center justify-center text-center p-1">
                    <CheckCircle2 className="size-3.5 text-emerald-600" />
                    <span className="text-[7.5px] font-mono font-bold tracking-tight text-emerald-800">
                      RBI SEALED
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Automated HSM Vault Dispenser Unit (Right Side Terminal) */}
              <div className="absolute right-4 sm:right-6 top-[20%] z-20 w-[115px] sm:w-[130px] rounded-2xl bg-white border border-gov-border/90 p-3 shadow-[0_16px_36px_rgba(0,0,0,0.06)] space-y-2.5">
                {/* Dispenser Header */}
                <div className="flex items-center justify-between border-b border-gov-border/60 pb-1.5">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-gov-text">
                    HSM-VAULT 01
                  </span>
                </div>

                {/* Laser Scanning Window in Governix Theme */}
                <div className="relative h-14 rounded-lg bg-gradient-to-b from-gov-soft via-white to-gov-soft border border-gov-border/80 overflow-hidden flex items-center justify-center">
                  <motion.div
                    animate={{ y: [-18, 18, -18] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: "easeInOut",
                    }}
                    className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-gov-accent to-transparent shadow-[0_0_8px_#eb5e28]"
                  />
                  <Lock className="size-5 text-gov-accent" />
                </div>

                {/* Control Dials / Status Lights */}
                <div className="flex items-center justify-between px-1">
                  <span className="size-2 rounded-full bg-gov-accent" />
                  <span className="size-2 rounded-full bg-amber-400" />
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span className="text-[7.5px] font-mono font-bold text-gov-muted">
                    100% OK
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ==================================================================== */}
        {/* BENTO GRID (7 DISTINCT SECURITY CARDS IN GOVERNIX THEME)             */}
        {/* ==================================================================== */}
        <div className="space-y-6 lg:space-y-7">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {/* ================================================================ */}
            {/* CARD 1 (Top-Left, 2 COLS WIDE): Zero-Drift Compliance Fortress   */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-2 rounded-3xl bg-white border border-gov-border/90 p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Subtle Ambient Radial Glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-b from-gov-accent/6 to-transparent rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-4 text-left max-w-2xl relative z-10">
                {/* Headline */}
                <h2 className="text-[clamp(24px,3vw,36px)] font-bold text-gov-text tracking-tight font-sans leading-[1.2]">
                  Zero-Drift Compliance{" "}
                  <span className="inline-flex items-center justify-center size-8 align-middle rounded-lg bg-gov-accent/10 text-gov-accent border border-gov-accent/25 mx-1">
                    <FileCheck className="size-4.5" />
                  </span>{" "}
                  We Guarantee That
                </h2>

                {/* Narrative Subtext */}
                <p className="text-[14px] sm:text-[15px] text-gov-secondary leading-relaxed font-normal">
                  Fragmented circulars, loose permissions, or outdated branch
                  SOPs? Governix delivers zero-drift, tamper-proof policy
                  management that maps directly to branch clearance
                  hierarchies. Stay locked in, not locked out.
                </p>
              </div>

              {/* Status Footer Pill */}
              <div className="pt-6 border-t border-gov-border/60 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-gov-secondary relative z-10">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-semibold text-gov-text">
                    Deterministic Clause Grounding
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-gov-soft border border-gov-border/80 text-gov-text font-bold">
                  SHA-256 Cryptographic Hash Sealed
                </span>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 2 (Top-Right, 1 COL WIDE): Sync That Follows Your Flow      */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-1 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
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

              {/* Visual: Concentric Radar Rings & Glowing Cloud Sync Node in Governix Theme */}
              <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 to-white border border-gov-border/60 flex items-center justify-center overflow-hidden my-3">
                {/* Concentric Sonar Rings in Governix Accent */}
                <div className="absolute size-32 rounded-full border border-gov-accent/20" />
                <div className="absolute size-24 rounded-full border border-gov-accent/30 animate-ping opacity-20" />
                <div className="absolute size-20 rounded-full border border-gov-accent/35" />

                {/* Glowing Center Node with Cloud / Sync Icon */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 size-12 rounded-full bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(235,94,40,0.3)]"
                >
                  <Cloud className="size-5.5 text-white" />
                </motion.div>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 3 (Middle-Left, 1 COL WIDE): Institutional Threat Radar     */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-1 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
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

              {/* Visual: Deep Charcoal Institutional Radar with Amber Sweep */}
              <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-tr from-[#1c1d22] via-[#252422] to-[#121316] flex items-center justify-center overflow-hidden my-3 shadow-inner border border-[#33322f]">
                {/* Radar Sweep Rings in Governix Accent */}
                <div className="absolute size-36 rounded-full border border-gov-accent/20" />
                <div className="absolute size-24 rounded-full border border-gov-accent/30" />
                <div className="absolute size-14 rounded-full border border-gov-accent/40" />

                {/* Central Shield Badge */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.5,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 size-11 rounded-2xl bg-gov-accent/20 backdrop-blur-md border border-gov-accent/40 text-gov-accent flex items-center justify-center shadow-[0_0_16px_rgba(235,94,40,0.4)]"
                >
                  <Shield className="size-5.5 text-gov-accent" />
                </motion.div>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 4 (Middle-Right, 2 COLS WIDE): HSM Key Lifecycle            */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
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

              {/* Visual: Floating Pill Bar in Governix Theme */}
              <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 to-white border border-gov-border/60 flex items-center justify-center p-4 my-3 overflow-hidden select-none">
                {/* Background matrix dots */}
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      "radial-gradient(#eb5e28 0.75px, transparent 0.75px)",
                    backgroundSize: "16px 16px",
                  }}
                />

                {/* The Floating Pill Bar */}
                <div className="relative z-10 w-full max-w-[440px] px-5 py-3 rounded-full bg-white border border-gov-border shadow-sm flex items-center justify-between gap-4">
                  {/* Progressive Glowing Gradient Dots in Governix Warm Palette */}
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((dot) => (
                      <span
                        key={dot}
                        className={`size-2.5 sm:size-3 rounded-full transition-all duration-300 ${
                          dot <= entropyLevel
                            ? dot <= 5
                              ? "bg-gov-accent shadow-[0_0_8px_rgba(235,94,40,0.6)]"
                              : dot <= 8
                              ? "bg-[#ff8c42] shadow-[0_0_8px_rgba(255,140,66,0.6)]"
                              : "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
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
                      <Check className="size-3.5 text-emerald-600" />
                    ) : (
                      <Eye className="size-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 5 (Bottom-Left, 1 COL WIDE): Delta Diffing                  */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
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

              {/* Visual: Mockup Credential in Governix Theme */}
              <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/60 to-white border border-gov-border/60 p-3 flex flex-col justify-center gap-2.5 my-3">
                <div className="px-3 py-2 rounded-xl bg-white border border-gov-border text-[10.5px] font-mono text-gov-text truncate font-medium">
                  RBI/2024-25/Dir-88.pdf
                </div>
                <div className="px-3 py-2 rounded-xl bg-gradient-to-r from-gov-accent to-[#ff7a45] text-white font-mono text-[10.5px] font-bold flex items-center justify-between shadow-xs">
                  <span>Clause 14.a Grounded</span>
                  <CheckCircle2 className="size-3.5 text-white" />
                </div>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 6 (Bottom-Center, 1 COL WIDE): Institutional-Grade Encrypt  */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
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

              {/* Visual: Lock Badge in Governix Accent */}
              <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/60 to-white border border-gov-border/60 flex items-center justify-center p-3 my-3">
                <div className="relative z-10 size-12 rounded-2xl bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white flex items-center justify-center shadow-md shadow-gov-accent/25">
                  <Lock className="size-5.5 text-white" />
                </div>

                {/* Floating Cert Badges */}
                <span className="absolute top-3 left-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-gov-text shadow-2xs">
                  SOC 2 TYPE II
                </span>
                <span className="absolute bottom-3 right-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-emerald-700 shadow-2xs">
                  ISO 27001
                </span>
                <span className="absolute top-3 right-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-gov-text shadow-2xs">
                  FIDO2
                </span>
              </div>
            </motion.div>

            {/* ================================================================ */}
            {/* CARD 7 (Bottom-Right, 1 COL WIDE): Biometric / Touch ID          */}
            {/* ================================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-1 rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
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

              {/* Visual: Floating Touch ID Pill in Governix Theme */}
              <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/60 to-white border border-gov-border/60 flex items-center justify-center p-3 my-3">
                <div className="relative z-10 px-4 py-2.5 rounded-full bg-white border border-gov-border shadow-xs flex items-center gap-3">
                  <span className="text-[11.5px] font-sans font-semibold text-gov-text">
                    Touch ID
                  </span>
                  <span className="size-7 rounded-full bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white flex items-center justify-center shadow-xs">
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
