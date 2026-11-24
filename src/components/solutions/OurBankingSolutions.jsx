import { useState } from "react";
import {
  ArrowRight,
  Bot,
  FileCheck2,
  Search,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

const SOLUTIONS = [
  {
    id: "doc-management",
    title: "Intelligent Document Management",
    desc: "Ingest, parse, and diff regulatory circulars and internal manuals with clause-level precision.",
    icon: FileCheck2,
    bars: [
      {
        label: "Clause parsing accuracy",
        val: "99.8%",
        pct: 99.8,
        color: "bg-emerald-500",
        pill: "99.8%",
      },
      {
        label: "Automated delta diffing",
        val: "< 60s",
        pct: 92,
        color: "bg-indigo-500",
        pill: "< 60s",
      },
      {
        label: "Active indexed clauses",
        val: "150,000+",
        pct: 100,
        color: "bg-sky-500",
        pill: "100%",
      },
    ],
  },
  {
    id: "knowledge-assistant",
    title: "Banking Knowledge Assistant",
    desc: "Frontline conversational copilot delivering instant, grounded answers with exact regulatory clause citations.",
    icon: Bot,
    bars: [
      {
        label: "Grounded query accuracy",
        val: "100%",
        pct: 100,
        color: "bg-emerald-500",
        pill: "100%",
      },
      {
        label: "Avg response latency",
        val: "138ms",
        pct: 95,
        color: "bg-indigo-500",
        pill: "138ms",
      },
      {
        label: "Zero compliance drift",
        val: "0.00%",
        pct: 100,
        color: "bg-sky-500",
        pill: "Locked",
      },
    ],
  },
  {
    id: "compliance-management",
    title: "Policy & Compliance Management",
    desc: "Continuous central bank synchronization, automated policy diffing, and audit-ready inspection trails.",
    icon: ShieldCheck,
    bars: [
      {
        label: "Central bank synchronization",
        val: "100%",
        pct: 100,
        color: "bg-emerald-500",
        pill: "100%",
      },
      {
        label: "Audit preparation velocity",
        val: "10x",
        pct: 90,
        color: "bg-indigo-500",
        pill: "10x",
      },
      {
        label: "Statutory adherence score",
        val: "99.9%",
        pct: 99.9,
        color: "bg-sky-500",
        pill: "99.9%",
      },
    ],
  },
  {
    id: "information-discovery",
    title: "Smart Information Discovery",
    desc: "Sub-second neural semantic search eliminating multi-intranet friction with exact paragraph coordinates.",
    icon: Search,
    bars: [
      {
        label: "Vector search precision",
        val: "99.4%",
        pct: 99.4,
        color: "bg-emerald-500",
        pill: "99.4%",
      },
      {
        label: "Avg retrieval speed",
        val: "< 140ms",
        pct: 94,
        color: "bg-indigo-500",
        pill: "< 140ms",
      },
      {
        label: "Cross-portal coverage",
        val: "14+ Systems",
        pct: 100,
        color: "bg-sky-500",
        pill: "100%",
      },
    ],
  },
  {
    id: "workflow-optimization",
    title: "Banking Workflow Optimization",
    desc: "Interactive branch SOP guidance and automated underwriting checklists that accelerate transaction turnaround.",
    icon: Workflow,
    bars: [
      {
        label: "Branch queries automated today",
        val: "83%",
        pct: 83,
        color: "bg-emerald-500",
        pill: "83%",
      },
      {
        label: "Avg response acceleration",
        val: "2.8s",
        pct: 92,
        color: "bg-indigo-500",
        pill: "2.8s",
      },
      {
        label: "Escalation reduction",
        val: "65%",
        pct: 65,
        color: "bg-sky-500",
        pill: "65%",
      },
    ],
  },
];

export default function OurBankingSolutions() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSolution = SOLUTIONS[activeIndex];

  return (
    <section
      id="solutions-grid"
      className="relative py-20 sm:py-28 bg-white text-gov-text border-b border-gov-border overflow-hidden scroll-mt-20"
    >
      <div className="mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* TOP SECTION HEADER (With Text & Entrance Animations)         */}
        {/* ============================================================ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-gov-border/70">
          <div className="max-w-xl text-left">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-emerald-600 uppercase"
            >
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Our Banking Solutions</span>
            </motion.div>

            {/* Masked Kinetic Headline Reveal */}
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 0.08,
                  },
                },
              }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="mt-3 text-3xl sm:text-4xl lg:text-[44px] leading-tight"
            >
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: "115%", opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.75,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  Intelligent Solutions
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: "115%", opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.75,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  Built for Modern Banking
                </motion.span>
              </span>
            </motion.h2>
          </div>

          {/* Subtitle Description */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.65,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-md text-left lg:text-right"
          >
            <p className="text-[14px] text-gov-secondary leading-relaxed font-normal">
              Introduce five core solution areas engineered to simplify
              institutional documentation, compliance verification, and branch
              execution.
            </p>
          </motion.div>
        </div>

        {/* ============================================================ */}
        {/* TWO-COLUMN MAIN WORKSPACE                                    */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-12 items-center">
          {/* ========================================================== */}
          {/* LEFT COLUMN: Vertical Interactive Selector List            */}
          {/* ========================================================== */}
          <div className="lg:col-span-5 space-y-2">
            {SOLUTIONS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeIndex === idx;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{
                    duration: 0.55,
                    delay: 0.12 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {isActive ? (
                    // ACTIVE ITEM: Elevated card with smooth spring layout transition
                    <motion.div
                      layoutId="active-solution-card"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-gov-accent/35 shadow-xs space-y-1.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-gov-soft text-gov-accent">
                          <Icon className="size-4" />
                        </span>
                        <h3 className="text-[15px] font-semibold text-gov-text tracking-tight">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[12.5px] text-gov-secondary leading-relaxed pl-10 font-normal">
                        {item.desc}
                      </p>
                    </motion.div>
                  ) : (
                    // INACTIVE ITEM: Interactive hover row with micro-motion
                    <motion.button
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      onClick={() => setActiveIndex(idx)}
                      className="w-full flex items-center gap-3 py-3 px-4 rounded-xl text-left text-gov-secondary hover:text-gov-text transition-colors duration-180 cursor-pointer group"
                    >
                      <Icon className="size-4 text-gov-muted group-hover:text-gov-accent transition-colors" />
                      <span className="text-[14px] font-medium tracking-tight">
                        {item.title}
                      </span>
                    </motion.button>
                  )}
                </motion.div>
              );
            })}

            {/* Bottom CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="pt-6"
            >
              <Link
                to="/#contact"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gov-accent hover:bg-gov-accent/90 px-6 text-[13px] font-semibold !text-white shadow-xs transition-all hover:shadow-md cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span className="!text-white" style={{ color: "#ffffff" }}>
                  Explore Solutions Demo
                </span>
                <ArrowRight
                  className="size-3.5 text-white group-hover:translate-x-1 transition-transform duration-200"
                  style={{ color: "#ffffff" }}
                />
              </Link>
            </motion.div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT COLUMN: Soft Canvas with Floating Visual Metrics Card */}
          {/* ========================================================== */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl bg-gov-background/60 border border-gov-border p-6 sm:p-12 lg:p-14 flex items-center justify-center min-h-[380px] sm:min-h-[420px] overflow-hidden">
              {/* Subtle Ambient Grid Background inside the Canvas */}
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-60"
                aria-hidden="true"
              />

              {/* Central Floating White Card with Progress Meters */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSolution.id}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full max-w-[480px] rounded-2xl bg-white border border-gov-border p-6 sm:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.06)] space-y-6"
                >
                  {/* Visual Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-gov-border/70">
                    <span className="text-[12px] font-semibold text-gov-text font-mono">
                      {activeSolution.title}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Live Telemetry
                    </span>
                  </div>

                  {/* Dynamic Progress Bars matching Reference Style */}
                  <div className="space-y-5">
                    {activeSolution.bars.map((bar, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[12px] font-sans">
                          <span className="text-gov-secondary font-medium">
                            {bar.label}
                          </span>
                          <span className="font-mono text-[11px] font-bold text-gov-text">
                            {bar.val}
                          </span>
                        </div>

                        {/* Progress Track & Animated Pill */}
                        <div className="relative h-2.5 w-full rounded-full bg-gov-background overflow-visible">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${bar.pct}%` }}
                            transition={{
                              duration: 0.75,
                              delay: 0.12 + 0.1 * i,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className={`h-full rounded-full ${bar.color}`}
                          />

                          {/* Floating Indicator Pill on Top of Progress Bar */}
                          <motion.div
                            initial={{ opacity: 0, left: 0 }}
                            animate={{
                              opacity: 1,
                              left: `calc(${bar.pct}% - 14px)`,
                            }}
                            transition={{
                              duration: 0.75,
                              delay: 0.12 + 0.1 * i,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute -top-6 flex flex-col items-center pointer-events-none"
                          >
                            <span className="px-1.5 py-0.5 rounded bg-gray-900 text-white font-mono text-[9.5px] font-bold shadow-xs whitespace-nowrap">
                              {bar.pill}
                            </span>
                            <span className="size-1 rounded-full bg-gray-900" />
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Card Bottom Provenance Indicator */}
                  <div className="pt-2 border-t border-gov-border/70 flex items-center justify-between text-[11px] font-mono text-gov-muted">
                    <span>Deterministic SLA</span>
                    <span className="text-gov-text font-semibold">
                      100% Audit Verified
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
