import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plug,
  Cpu,
  GitCompare,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  FileCheck2,
  Lock,
  Layers,
  Database,
  Server,
  Zap,
} from "lucide-react";

// 4 Authentic Governix banking workflow steps
const WORKFLOW_STEPS = [
  {
    step: "01",
    id: "connect",
    title: "Connect",
    tag: "Seamless CBS Integration",
    description:
      "Easily connect your entire document and policy stack using secure read-only connectors within minutes — zero need to deploy invasive agents across core banking systems.",
    icon: Plug,
    highlight: "Finacle, BaNCS, SharePoint & DMS connectors",
    chips: [
      "Finacle 10.x & BaNCS Bridge",
      "SharePoint & DMS Connectors",
      "Zero-Agent Read-Only Access",
    ],
  },
  {
    step: "02",
    id: "parse",
    title: "Parse & Ground",
    tag: "OCR 99.8% Precision",
    description:
      "High-precision OCR ingests complex multi-format circulars, tabular annexures, and master directives, grounding every clause into deterministic vector embeddings.",
    icon: Cpu,
    highlight: "150,000+ clauses indexed with zero hallucination",
    chips: [
      "RBI Master Directions & Gazettes",
      "Tabular Annexure Extraction",
      "Deterministic Vector Grounding",
    ],
  },
  {
    step: "03",
    id: "detect",
    title: "Detect Amendments",
    tag: "Sub-Second Delta Diffing",
    description:
      "Automated line-by-line delta diffing instantly compares statutory amendments against internal SOPs, flagging regulatory drift before operational blind spots occur.",
    icon: GitCompare,
    highlight: "Immediate statutory amendment alerts",
    chips: [
      "Line-by-Line Statutory Diffing",
      "Circular-to-Internal SOP Gap Analysis",
      "Real-Time Regulatory Drift Alerts",
    ],
  },
  {
    step: "04",
    id: "resolve",
    title: "Resolve & Audit",
    tag: "100% Cryptographic Trail",
    description:
      "Deliver instant, clause-verified answers to branch officers with exact page-level citations while maintaining immutable SHA-256 cryptographic audit logs.",
    icon: ShieldCheck,
    highlight: "RBI Cyber & DPDP compliance guaranteed",
    chips: [
      "Exact Clause & Page Citations",
      "Immutable SHA-256 Hash Stamp",
      "FIPS 140-3 Hardware HSM Sealed",
    ],
  },
];

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="how-it-works"
      className="relative py-16 sm:py-20 lg:py-24 bg-white text-gov-text border-t border-gov-border/60 overflow-hidden"
    >
      {/* Ambient background decoration */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.03),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==============================================================
            SECTION HEADER: No top badge (removed as requested)
            Sora 500/600 font, animated reveal
            ============================================================== */}
        <div className="text-center max-w-[760px] mx-auto mb-14 lg:mb-18 space-y-3.5">
          {/* Animated Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              letterSpacing: "-1.5px",
              color: "#17181a",
            }}
            className="text-[32px] sm:text-[40px] lg:text-[44px] leading-[1.15]"
          >
            Compliance that works{" "}
            <span className="text-gov-accent">the way you do</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[14.5px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal"
          >
            Connect your document stack, surface regulatory changes in real time,
            and resolve branch inquiries faster.
          </motion.p>
        </div>

        {/* ==============================================================
            VERTICAL TIMELINE WORKFLOW: Clean, Centered (max-w-[760px])
            With Best Smooth Step Animations & Interactive Expanded Details
            ============================================================== */}
        <div className="max-w-[760px] mx-auto relative text-left">
          {/* Vertical Connecting Line Track */}
          <div
            className="absolute left-[23px] sm:left-[27px] top-6 bottom-10 w-[2px] bg-gov-border/70"
            aria-hidden="true"
          >
            {/* Animated Active Line Fill */}
            <motion.div
              className="w-full bg-gov-accent origin-top transition-all duration-500 ease-out"
              style={{
                height: `${(activeStep / (WORKFLOW_STEPS.length - 1)) * 100}%`,
              }}
            />
          </div>

          {/* Workflow Steps List */}
          <div className="space-y-7 sm:space-y-8 relative">
            {WORKFLOW_STEPS.map((item, index) => {
              const IconComponent = item.icon;
              const isActive = activeStep === index;
              const isPast = activeStep > index;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveStep(index)}
                  className="group relative flex items-start gap-4 sm:gap-6 cursor-pointer select-none"
                >
                  {/* Circular Step Node (01, 02, 03, 04) */}
                  <motion.div
                    animate={
                      isActive
                        ? { scale: [1, 1.04, 1] }
                        : { scale: 1 }
                    }
                    transition={{
                      duration: 2,
                      repeat: isActive ? Infinity : 0,
                      ease: "easeInOut",
                    }}
                    className={`relative z-10 size-12 sm:size-14 rounded-full flex items-center justify-center font-mono font-bold text-[13px] sm:text-[14px] transition-all duration-300 shrink-0 ${
                      isActive
                        ? "bg-white text-gov-accent border-2 border-gov-accent ring-4 ring-gov-accent/20 shadow-md"
                        : isPast
                        ? "bg-gov-soft text-gov-accent border border-gov-accent/40"
                        : "bg-white text-gov-muted border border-gov-border group-hover:border-gov-accent/50 group-hover:text-gov-text shadow-2xs"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-gov-accent ring-2 ring-white animate-pulse" />
                    )}
                    {item.step}
                  </motion.div>

                  {/* Step Card Container */}
                  <div
                    className={`flex-1 rounded-2xl p-4 sm:p-5 transition-all duration-300 border ${
                      isActive
                        ? "bg-white border-gov-accent/40 shadow-sm ring-1 ring-gov-accent/15"
                        : "bg-transparent hover:bg-white border-transparent hover:border-gov-border/70"
                    }`}
                  >
                    {/* Step Title Header with Icon */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <motion.span
                          animate={isActive ? { rotate: [0, -6, 6, 0] } : {}}
                          transition={{ duration: 0.5 }}
                          className={`p-1.5 rounded-lg transition-colors ${
                            isActive
                              ? "bg-gov-accent/10 text-gov-accent"
                              : "bg-gov-soft text-gov-secondary group-hover:text-gov-accent"
                          }`}
                        >
                          <IconComponent className="size-4" />
                        </motion.span>

                        <h3
                          style={{ fontFamily: "Sora, sans-serif" }}
                          className={`text-[16.5px] sm:text-[18px] font-semibold tracking-tight transition-colors ${
                            isActive ? "text-gov-accent" : "text-gov-text"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      {/* Pill Badge */}
                      <span
                        className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded transition-colors ${
                          isActive
                            ? "bg-gov-soft text-gov-accent border border-gov-accent/30 font-semibold"
                            : "bg-gov-soft/60 text-gov-muted border border-gov-border/60"
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>

                    {/* Step Description */}
                    <p className="text-[13px] sm:text-[13.5px] text-gov-secondary leading-relaxed font-normal">
                      {item.description}
                    </p>

                    {/* Sub-feature highlight tag and pills (animated on active) */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="pt-3 mt-3 border-t border-gov-border/60 space-y-2"
                        >
                          <div className="flex items-center gap-2 text-[11px] font-mono text-gov-accent">
                            <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
                            <span className="font-semibold">{item.highlight}</span>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {item.chips.map((chip, idx) => (
                              <span
                                key={idx}
                                className="text-[10.5px] font-mono px-2 py-0.5 rounded-md bg-gov-soft/80 border border-gov-border/70 text-gov-secondary"
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
