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
  Clock,
  Layers,
} from "lucide-react";

// 4 Non-repetitive, authentic Governix banking workflow steps
const WORKFLOW_STEPS = [
  {
    step: "01",
    id: "connect",
    title: "Connect",
    description:
      "Easily connect your entire document and policy stack using secure read-only connectors within minutes — zero need to deploy invasive agents across core banking systems.",
    icon: Plug,
    tag: "Seamless CBS Integration",
    highlight: "Finacle, BaNCS, SharePoint & DMS connectors",
  },
  {
    step: "02",
    id: "parse",
    title: "Parse & Ground",
    description:
      "High-precision OCR ingests complex multi-format circulars, tabular annexures, and master directives, grounding every clause into deterministic vector embeddings.",
    icon: Cpu,
    tag: "OCR 99.8% Precision",
    highlight: "150,000+ clauses indexed with zero hallucination",
  },
  {
    step: "03",
    id: "detect",
    title: "Detect Amendments",
    description:
      "Automated line-by-line delta diffing instantly compares statutory amendments against internal SOPs, flagging regulatory drift before operational blind spots occur.",
    icon: GitCompare,
    tag: "Sub-Second Delta Diffing",
    highlight: "Immediate statutory amendment alerts",
  },
  {
    step: "04",
    id: "resolve",
    title: "Resolve & Audit",
    description:
      "Deliver instant, clause-verified answers to branch officers with exact page-level citations while maintaining immutable SHA-256 cryptographic audit logs.",
    icon: ShieldCheck,
    tag: "100% Cryptographic Trail",
    highlight: "RBI Cyber & DPDP compliance guaranteed",
  },
];

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="how-it-works"
      className="relative py-16 lg:py-24 bg-white text-gov-text border-t border-gov-border/60 overflow-hidden"
    >
      {/* Ambient background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gov-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==============================================================
            SECTION HEADER: Modeled directly after reference image
            ============================================================== */}
        <div className="text-center max-w-[760px] mx-auto mb-14 lg:mb-18 space-y-3.5">
          {/* Eyebrow Badge: [■ HOW IT WORKS] */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gov-soft border border-gov-border text-gov-accent text-[11px] font-mono font-semibold uppercase tracking-wider">
              <span className="size-2 rounded-2xs bg-gov-accent" />
              How It Works
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-[clamp(28px,3.4vw,40px)] font-semibold text-gov-text tracking-tight font-sans leading-tight"
          >
            Compliance that works the way you do
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-[14px] sm:text-[15px] text-gov-secondary leading-relaxed font-normal"
          >
            Connect your document stack, surface regulatory changes in real time,
            and resolve branch inquiries faster.
          </motion.p>
        </div>

        {/* ==============================================================
            VERTICAL TIMELINE WORKFLOW (Modeled directly after reference image)
            ============================================================== */}
        <div className="max-w-[760px] mx-auto relative text-left">
          {/* Vertical Connecting Line */}
          <div
            className="absolute left-[23px] sm:left-[27px] top-6 bottom-10 w-[2px] bg-gov-border/80"
            aria-hidden="true"
          />

          {/* Workflow Steps List */}
          <div className="space-y-8 sm:space-y-10 relative">
            {WORKFLOW_STEPS.map((item, index) => {
              const IconComponent = item.icon;
              const isActive = activeStep === index;
              const isPast = activeStep > index;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  onClick={() => setActiveStep(index)}
                  className="group relative flex items-start gap-5 sm:gap-7 cursor-pointer"
                >
                  {/* Circular Step Node (01, 02, 03, 04) */}
                  <div
                    className={`relative z-10 size-12 sm:size-14 rounded-full flex items-center justify-center font-mono font-bold text-[13px] sm:text-[14px] transition-all duration-300 shrink-0 select-none ${
                      isActive
                        ? "bg-white text-gov-accent border-2 border-gov-accent ring-4 ring-gov-accent/20 shadow-md scale-105"
                        : isPast
                        ? "bg-gov-soft text-gov-accent border border-gov-accent/40"
                        : "bg-white text-gov-muted border border-gov-border group-hover:border-gov-accent/50 group-hover:text-gov-text shadow-2xs"
                    }`}
                  >
                    {item.step}
                  </div>

                  {/* Step Content */}
                  <div
                    className={`flex-1 rounded-2xl p-4 sm:p-5 transition-all duration-200 border ${
                      isActive
                        ? "bg-white border-gov-accent/40 shadow-xs ring-1 ring-gov-accent/15"
                        : "bg-transparent hover:bg-white border-transparent hover:border-gov-border/70"
                    }`}
                  >
                    {/* Step Title Header with Icon */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`p-1.5 rounded-lg transition-colors ${
                            isActive
                              ? "bg-gov-accent/10 text-gov-accent"
                              : "bg-gov-soft text-gov-secondary group-hover:text-gov-accent"
                          }`}
                        >
                          <IconComponent className="size-4" />
                        </span>

                        <h3
                          className={`text-[16.5px] sm:text-[18px] font-semibold tracking-tight font-sans transition-colors ${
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
                            ? "bg-gov-soft text-gov-accent border border-gov-accent/30"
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

                    {/* Sub-feature highlight tag (shown when active) */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="pt-3 mt-3 border-t border-gov-border/60 flex items-center gap-2 text-[11px] font-mono text-gov-accent"
                        >
                          <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
                          <span>{item.highlight}</span>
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
