import React from "react";
import { motion } from "motion/react";
import {
  FileText,
  Sparkles,
  Search,
  GitCompare,
  ShieldCheck,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Layers,
  FileCheck2,
  Clock,
  Activity,
  Cpu,
  Flame,
} from "lucide-react";

// Stagger variants for smooth container & text load animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const titleWordVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function FeatureOverview() {
  const headlineWords = [
    "Complete",
    "Feature",
    "Suite.",
    "Engineered",
    "for",
    "Banking",
    "Precision.",
  ];

  return (
    <section
      id="core-features"
      className="relative py-20 lg:py-28 bg-gov-background border-t border-gov-border/60 overflow-hidden"
    >
      {/* Background ambient radial aura */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-gradient-to-b from-gov-accent/6 via-gov-accent/2 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER: Two-column layout with animated typography */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12 mb-14 lg:mb-20"
        >
          {/* Left Column: Eyebrow + Headline */}
          <div className="max-w-[720px] space-y-4">
            <motion.div variants={titleWordVariants} className="inline-flex">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gov-border text-gov-accent text-[11px] font-mono font-semibold uppercase tracking-wider shadow-2xs">
                <span className="size-2 rounded-full bg-gov-accent animate-pulse" />
                Feature Overview
              </span>
            </motion.div>

            <h2 className="text-[clamp(30px,3.8vw,48px)] font-semibold text-gov-text tracking-tight leading-[1.18] font-sans flex flex-wrap gap-x-3 gap-y-1">
              {headlineWords.map((word, index) => (
                <motion.span
                  key={index}
                  variants={titleWordVariants}
                  className={
                    word.includes("Banking") || word.includes("Precision")
                      ? "text-gov-accent font-semibold"
                      : ""
                  }
                >
                  {word}
                </motion.span>
              ))}
            </h2>
          </div>

          {/* Right Column: Narrative Description */}
          <motion.div
            variants={titleWordVariants}
            className="max-w-[440px] lg:pb-2"
          >
            <p className="text-[14px] sm:text-[15px] text-gov-secondary leading-relaxed font-normal">
              Presenting the complete feature collection in a unified
              architecture. From intelligent OCR parsing to automated delta
              diffing, Governix gives banking institutions zero-drift compliance
              control.
            </p>
          </motion.div>
        </motion.div>

        {/* 6-CARD FEATURE GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {/* ==============================================================
              CARD 1: Intelligent Document Management
              ============================================================== */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group rounded-3xl bg-white border border-gov-border/90 hover:border-gov-accent/60 p-6 lg:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.09)] transition-all duration-300 flex flex-col justify-between"
          >
            {/* Visual Canvas Area */}
            <div className="relative h-[210px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/60 overflow-hidden flex items-center justify-center p-4 select-none">
              {/* Decorative background grid dots */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(#eb5e28 0.75px, transparent 0.75px)",
                  backgroundSize: "16px 16px",
                }}
              />

              {/* Central Document Card Mockup */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.5,
                  ease: "easeInOut",
                }}
                className="relative z-10 w-[90%] max-w-[260px] rounded-xl bg-white border border-gov-border p-3.5 shadow-sm space-y-2.5"
              >
                {/* File Header */}
                <div className="flex items-center justify-between border-b border-gov-border/60 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="p-1 rounded bg-gov-accent/10 text-gov-accent">
                      <FileText className="size-3.5" />
                    </span>
                    <span className="text-[11px] font-mono font-bold text-gov-text truncate max-w-[130px]">
                      RBI/2024-25/Dir-88.pdf
                    </span>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    Parsed
                  </span>
                </div>

                {/* Simulated Content Lines */}
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full bg-gov-soft rounded-full" />
                  <div className="h-1.5 w-4/5 bg-gov-soft rounded-full" />
                  <div className="p-1.5 rounded-lg bg-gov-accent/10 border border-gov-accent/20 text-[9.5px] font-mono text-gov-accent flex items-center justify-between">
                    <span>Clause 14.8 Grounded</span>
                    <CheckCircle2 className="size-3 text-gov-accent" />
                  </div>
                </div>
              </motion.div>

              {/* Floating Status Pill */}
              <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-gov-border text-[10px] font-mono text-gov-secondary shadow-xs">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>OCR 99.8% Grounded</span>
              </div>
            </div>

            {/* Text & Content */}
            <div className="mt-6 text-center">
              <h3 className="text-[18px] font-semibold text-gov-text tracking-tight font-sans group-hover:text-gov-accent transition-colors">
                Intelligent Document Management
              </h3>
              <p className="mt-2.5 text-[13px] text-gov-secondary leading-relaxed font-normal">
                Automated multi-format ingestion, OCR extraction, and semantic
                structuring across complex regulatory circulars, internal SOPs,
                and zonal notices.
              </p>
            </div>
          </motion.div>

          {/* ==============================================================
              CARD 2: AI Banking Assistant
              ============================================================== */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group rounded-3xl bg-white border border-gov-border/90 hover:border-gov-accent/60 p-6 lg:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.09)] transition-all duration-300 flex flex-col justify-between"
          >
            {/* Visual Canvas Area */}
            <div className="relative h-[210px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/60 overflow-hidden flex flex-col items-center justify-center p-4 gap-3 select-none">
              {/* Radial backdrop aura */}
              <div className="absolute size-40 rounded-full bg-gov-accent/10 blur-2xl" />

              {/* Floating Prompt Bar (similar to reference image "Ask me anything...") */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="relative z-10 w-full max-w-[250px] px-3.5 py-2 rounded-full bg-white border border-gov-border shadow-xs flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className="size-5 rounded-full bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white flex items-center justify-center shadow-2xs">
                    <Sparkles className="size-2.5" />
                  </span>
                  <span className="text-[11px] font-sans text-gov-text font-medium">
                    Ask banking clause...
                  </span>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-gov-soft text-gov-muted border border-gov-border/60">
                  ⌘K
                </span>
              </motion.div>

              {/* Floating Instant Response Box */}
              <div className="relative z-10 w-full max-w-[250px] p-2.5 rounded-xl bg-white/95 backdrop-blur-xs border border-gov-accent/30 shadow-xs space-y-1 text-left">
                <div className="flex items-center justify-between text-[9px] font-mono">
                  <span className="text-gov-accent font-bold">
                    PRIORITY SECTOR LENDING
                  </span>
                  <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                    100% Grounded
                  </span>
                </div>
                <p className="text-[10.5px] text-gov-text leading-tight line-clamp-2">
                  Mandatory sub-target is strictly 10.0% of ANBC across domestic
                  commercial branches.
                </p>
              </div>
            </div>

            {/* Text & Content */}
            <div className="mt-6 text-center">
              <h3 className="text-[18px] font-semibold text-gov-text tracking-tight font-sans group-hover:text-gov-accent transition-colors">
                AI Banking Assistant
              </h3>
              <p className="mt-2.5 text-[13px] text-gov-secondary leading-relaxed font-normal">
                Domain-specialized conversational AI answering operational and
                statutory inquiries with verified clause citations and zero
                hallucination.
              </p>
            </div>
          </motion.div>

          {/* ==============================================================
              CARD 3: Smart Search
              ============================================================== */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group rounded-3xl bg-white border border-gov-border/90 hover:border-gov-accent/60 p-6 lg:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.09)] transition-all duration-300 flex flex-col justify-between"
          >
            {/* Visual Canvas Area (Orbiting Categorical Nodes like reference image) */}
            <div className="relative h-[210px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/60 overflow-hidden flex items-center justify-center p-4 select-none">
              {/* Concentric orbital rings */}
              <div className="absolute size-36 rounded-full border border-gov-accent/20" />
              <div className="absolute size-24 rounded-full border border-gov-accent/25" />

              {/* Central Glowing Lens Node */}
              <div className="relative z-10 size-11 rounded-full bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(235,94,40,0.35)]">
                <Search className="size-5" />
              </div>

              {/* Floating Satellite Category Badges */}
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.2,
                  ease: "easeInOut",
                }}
                className="absolute top-4 left-4 z-10 px-2 py-1 rounded-full bg-white border border-gov-border text-[9.5px] font-mono text-gov-text shadow-xs"
              >
                Video-KYC
              </motion.span>

              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.8,
                  ease: "easeInOut",
                }}
                className="absolute top-5 right-4 z-10 px-2 py-1 rounded-full bg-white border border-gov-border text-[9.5px] font-mono text-gov-accent font-semibold shadow-xs"
              >
                ANBC Limits
              </motion.span>

              <motion.span
                animate={{ y: [0, -2, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.1,
                  ease: "easeInOut",
                }}
                className="absolute bottom-4 left-6 z-10 px-2 py-1 rounded-full bg-white border border-gov-border text-[9.5px] font-mono text-gov-text shadow-xs"
              >
                Credit Risk
              </motion.span>

              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.5,
                  ease: "easeInOut",
                }}
                className="absolute bottom-5 right-5 z-10 px-2 py-1 rounded-full bg-white border border-gov-border text-[9.5px] font-mono text-gov-text shadow-xs"
              >
                Audit SOP
              </motion.span>
            </div>

            {/* Text & Content */}
            <div className="mt-6 text-center">
              <h3 className="text-[18px] font-semibold text-gov-text tracking-tight font-sans group-hover:text-gov-accent transition-colors">
                Smart Search
              </h3>
              <p className="mt-2.5 text-[13px] text-gov-secondary leading-relaxed font-normal">
                Deterministic sub-second vector search indexing 150,000+
                internal banking circulars, procedural manuals, and master
                guidance directives.
              </p>
            </div>
          </motion.div>

          {/* ==============================================================
              ROW 2 - BOX 1: 2-BOX SPACING (Policy Version Control & Compliance Tracking)
              ============================================================== */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group rounded-3xl bg-white border border-gov-border/90 hover:border-gov-accent/60 p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.09)] transition-all duration-300 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 lg:col-span-2 md:col-span-2"
          >
            {/* Left Narrative & Details */}
            <div className="w-full lg:w-[48%] space-y-4 text-left">
              {/* Feature Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-gov-accent text-[10.5px] font-mono font-semibold">
                  Policy Version Control
                </span>
                <span className="px-2.5 py-1 rounded-full bg-gov-soft border border-gov-border text-gov-secondary text-[10.5px] font-mono font-semibold">
                  Compliance Tracking
                </span>
              </div>

              {/* Headline */}
              <h3 className="text-[20px] lg:text-[23px] font-semibold text-gov-text tracking-tight font-sans leading-snug group-hover:text-gov-accent transition-colors">
                Automated Policy Version Control & Compliance Tracking
              </h3>

              {/* Description */}
              <p className="text-[13px] text-gov-secondary leading-relaxed font-normal">
                Automated line-by-line delta diffing instantly pinpoints
                statutory amendments between central bank releases and internal
                bank SOPs, while continuous cryptographic audit logging
                guarantees zero compliance drift across branch banking
                operations.
              </p>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px] font-mono text-gov-secondary">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>Sub-second delta diffing</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>100% cryptographic audit SLA</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>Zonal amendment broadcast</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                  <span>Zero compliance blind spots</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gov-accent hover:bg-gov-accent/90 text-white text-[12.5px] font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <span>Explore Compliance Diffing</span>
                  <ArrowRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Right Dual Visual Canvas (Delta Diffing + Compliance Radar) */}
            <div className="w-full lg:w-[50%] rounded-2xl bg-gradient-to-b from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/60 p-4 space-y-3 select-none">
              {/* 1) Version Diffing Card */}
              <div className="rounded-xl bg-white border border-gov-border p-3 shadow-2xs space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono border-b border-gov-border/60 pb-1.5">
                  <div className="flex items-center gap-1 text-gov-muted">
                    <GitCompare className="size-3 text-gov-accent" />
                    <span>v2023.2</span>
                    <ArrowRight className="size-2.5" />
                    <span className="text-gov-accent font-bold">v2024.1</span>
                  </div>
                  <span className="text-gov-accent font-bold">
                    Active Branch
                  </span>
                </div>

                <div className="space-y-1 text-[9px] font-mono leading-tight">
                  <div className="p-1.5 rounded bg-rose-50 border border-rose-200/80 text-rose-700 line-through">
                    - Video KYC Retention: 5 Years
                  </div>
                  <div className="p-1.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
                    + Video KYC Retention: 10 Years (Mandatory)
                  </div>
                </div>
              </div>

              {/* 2) Compliance Tracking Radar & SLA Bar */}
              <div className="rounded-xl bg-white border border-gov-border p-3 shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold text-gov-text">
                    <ShieldCheck className="size-3.5 text-emerald-600" />
                    <span>Zero Compliance Drift</span>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    100% Sealed
                  </span>
                </div>

                <div className="h-1.5 w-full bg-gov-soft rounded-full overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-r from-gov-accent to-emerald-500 rounded-full" />
                </div>

                <div className="flex items-center justify-between text-[8.5px] font-mono text-gov-muted">
                  <span>Continuous Zonal Sync</span>
                  <span>SHA-256 Cryptographic Hash</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ==============================================================
              ROW 2 - BOX 2: SINGLE BOX SPACING (Document Analytics)
              ============================================================== */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group rounded-3xl bg-white border border-gov-border/90 hover:border-gov-accent/60 p-6 lg:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.09)] transition-all duration-300 flex flex-col justify-between lg:col-span-1 md:col-span-2"
          >
            {/* Visual Canvas Area: Analytics Telemetry */}
            <div className="relative h-[210px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/60 overflow-hidden flex flex-col items-center justify-center p-4 gap-2.5 select-none">
              {/* Telemetry Chart Card */}
              <div className="relative z-10 w-[92%] max-w-[250px] p-3 rounded-xl bg-white border border-gov-border shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold text-gov-text">
                    <BarChart3 className="size-3.5 text-gov-accent" />
                    <span>Concordance Rate</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-gov-accent">
                    99.4%
                  </span>
                </div>

                {/* Animated Simulated Bars */}
                <div className="flex items-end justify-between h-14 pt-2 px-1">
                  {[45, 62, 58, 80, 72, 95, 88].map((val, idx) => (
                    <div
                      key={idx}
                      className="w-4 rounded-t-sm bg-gradient-to-t from-gov-accent/40 to-gov-accent transition-all duration-300"
                      style={{ height: `${val}%` }}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-[8.5px] font-mono text-gov-muted pt-1 border-t border-gov-border/50">
                  <span>Avg Latency: 110ms</span>
                  <span>Indexed: 150k+</span>
                </div>
              </div>
            </div>

            {/* Text & Content */}
            <div className="mt-6 text-center">
              <h3 className="text-[18px] font-semibold text-gov-text tracking-tight font-sans group-hover:text-gov-accent transition-colors">
                Document Analytics
              </h3>
              <p className="mt-2.5 text-[13px] text-gov-secondary leading-relaxed font-normal">
                Deep operational intelligence surfacing branch query patterns,
                circular concordance heatmaps, and institutional readiness
                scores.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
