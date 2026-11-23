import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Calendar,
  CheckCircle2,
  Cpu,
  Database,
  FileCheck2,
  GitBranch,
  Layers,
  Network,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const TECH_NODES = [
  {
    id: "knowledge-engine",
    name: "Neural Grounding Engine",
    category: "Semantic Retrieval",
    metric: "99.8% Grounded",
    speed: "138ms latency",
    desc: "Deterministic vector search delivering direct answers strictly grounded in official circulars with exact clause citations.",
    icon: Sparkles,
    badge: "Zero Hallucination",
    accent: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    id: "document-parser",
    name: "Statutory Document Ingestion",
    category: "Clause Extraction",
    metric: "150,000+ Clauses",
    speed: "Deep OCR & XML",
    desc: "Transforms complex 500-page banking circulars and SOPs into structured, clause-indexed assets with gazette coordinates.",
    icon: FileCheck2,
    badge: "Clause-Level",
    accent: "text-indigo-500",
    bg: "bg-indigo-500/10",
  },
  {
    id: "delta-sync",
    name: "Automated Delta Diffing",
    category: "Regulatory Lineage",
    metric: "< 60s Sync",
    speed: "Auto-Supersession",
    desc: "Continuous central bank synchronization tracking circular revisions, partial supersessions, and statutory amendments.",
    icon: RefreshCw,
    badge: "Real-Time Sync",
    accent: "text-gov-accent",
    bg: "bg-gov-accent/10",
  },
  {
    id: "core-integrator",
    name: "Core Banking Gateway",
    category: "Enterprise Bridge",
    metric: "100% Interoperable",
    speed: "Finacle · BaNCS · Flexcube",
    desc: "Plugs seamlessly into existing bank intranet systems, LDAP/SSO security, and core banking portals without workflow disruption.",
    icon: Workflow,
    badge: "Zero Disruption",
    accent: "text-sky-500",
    bg: "bg-sky-500/10",
  },
];

export default function FeaturesHero() {
  const [activeNode, setActiveNode] = useState(0);

  return (
    <section className="relative min-h-[calc(100vh-68px)] w-full overflow-hidden bg-gov-background text-gov-text py-16 sm:py-20 lg:py-24 flex items-center border-b border-gov-border selection:bg-gov-soft selection:text-gov-text">
      {/* Background Ambient Radial Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[750px] w-[750px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.09),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e4e9_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* ============================================================ */}
          {/* LEFT 6 COLS: Hero Copy & Direct Action CTAs                  */}
          {/* ============================================================ */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Eyebrow Tag */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-gov-border bg-gov-soft/70 px-4 py-1.5 text-[11px] font-mono tracking-widest uppercase text-gov-accent backdrop-blur-xs shadow-2xs mb-4"
            >
              <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
              <span>Powerful Features · Core Capabilities</span>
            </motion.div>

            {/* Masked Kinetic Headline */}
            <motion.h1
              initial="hidden"
              animate="visible"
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
                fontWeight: 500,
                letterSpacing: "-1.5px",
                color: "#17181a",
              }}
              className="text-[36px] sm:text-[50px] lg:text-[64px] leading-[1.08]"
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
                  Powerful Features.
                </motion.span>
              </span>

              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block text-gov-accent"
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
                  Smarter Banking Operations.
                </motion.span>
              </span>
            </motion.h1>

            {/* Supporting Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 text-[15px] sm:text-[17px] text-gov-secondary leading-relaxed max-w-[580px] font-normal"
            >
              Governix equips scheduled commercial banks and financial
              institutions with purpose-built intelligence. Unify scattered
              circulars, automate underwriting checks, govern policy lifecycles,
              and empower every frontline officer with instant, grounded answers.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              {/* CTA 1: Explore Features */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  asChild
                  className="group relative h-12 overflow-hidden rounded-xl bg-gov-accent hover:bg-gov-accent/90 px-7 text-[13.5px] font-semibold !text-white shadow-sm transition-all hover:shadow-md cursor-pointer"
                >
                  <a
                    href="#core-features"
                    className="inline-flex items-center gap-2.5 !text-white"
                    style={{ color: "#ffffff" }}
                  >
                    <span className="!text-white" style={{ color: "#ffffff" }}>
                      Explore Features
                    </span>
                    <ArrowRight
                      className="size-4 text-white transition-transform group-hover:translate-x-1"
                      style={{ color: "#ffffff" }}
                    />
                  </a>
                </Button>
              </motion.div>

              {/* CTA 2: Book a Demo */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/#contact"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-xl bg-gov-text hover:bg-black px-6 text-[13.5px] font-semibold !text-white transition-all hover:shadow-md cursor-pointer shadow-xs"
                  style={{ color: "#ffffff" }}
                >
                  <Calendar className="size-4 text-gov-accent" />
                  <span className="!text-white" style={{ color: "#ffffff" }}>
                    Book a Demo
                  </span>
                  <ArrowUpRight
                    className="size-4 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "#ffffff" }}
                  />
                </Link>
              </motion.div>
            </motion.div>

            {/* Micro Feature Bullet Summary */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 pt-6 border-t border-gov-border/80 grid grid-cols-3 gap-4 w-full max-w-[540px]"
            >
              <div>
                <span className="block text-[11px] font-mono text-gov-muted uppercase">
                  Grounded SLA
                </span>
                <span className="block text-[15px] font-mono font-bold text-gov-text mt-0.5">
                  100% Zero Hallucination
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-mono text-gov-muted uppercase">
                  Sync Speed
                </span>
                <span className="block text-[15px] font-mono font-bold text-gov-text mt-0.5">
                  &lt; 60s Delta Diff
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-mono text-gov-muted uppercase">
                  Security
                </span>
                <span className="block text-[15px] font-mono font-bold text-gov-text mt-0.5">
                  On-Prem & SOC 2
                </span>
              </div>
            </motion.div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT 6 COLS: Banking Technology Visual (Interactive Console) */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-gov-accent/15 via-emerald-500/10 to-indigo-500/15 blur-xl opacity-70 pointer-events-none" />

            {/* Main Technology Glass Console */}
            <div className="relative rounded-2xl sm:rounded-3xl border border-gov-border bg-white shadow-xl overflow-hidden">
              {/* Terminal Window Header */}
              <div className="bg-gov-background border-b border-gov-border px-4 sm:px-6 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-red-400/80" />
                    <span className="size-2.5 rounded-full bg-amber-400/80" />
                    <span className="size-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="ml-2 text-[11px] font-mono font-medium text-gov-muted">
                    governix-banking-core v3.2 · Live Architecture
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Engines Active</span>
                  </span>
                </div>
              </div>

              {/* 4-Node Interactive Technology Grid */}
              <div className="p-4 sm:p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TECH_NODES.map((node, idx) => {
                    const NodeIcon = node.icon;
                    const isSelected = activeNode === idx;

                    return (
                      <button
                        key={node.id}
                        onClick={() => setActiveNode(idx)}
                        className={`text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-gov-soft/60 border-gov-accent/40 shadow-xs ring-1 ring-gov-accent/20"
                            : "bg-gov-background/50 hover:bg-white border-gov-border/80 hover:border-gov-border"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span
                            className={`flex size-8 items-center justify-center rounded-lg ${node.bg} ${node.accent}`}
                          >
                            <NodeIcon className="size-4" />
                          </span>
                          <span className="text-[9.5px] font-mono font-semibold px-1.5 py-0.5 rounded bg-white border border-gov-border text-gov-muted">
                            {node.badge}
                          </span>
                        </div>

                        <div className="text-[13px] font-semibold text-gov-text font-sans tracking-tight">
                          {node.name}
                        </div>
                        <div className="text-[11px] font-mono text-gov-muted mt-0.5">
                          {node.metric}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Dynamic Detailed Inspection Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={TECH_NODES[activeNode].id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-xl border border-gov-border bg-gov-background/70 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-gov-accent animate-pulse" />
                        <span className="text-[12px] font-mono font-bold text-gov-text">
                          {TECH_NODES[activeNode].name}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-gov-secondary font-medium">
                        {TECH_NODES[activeNode].speed}
                      </span>
                    </div>

                    <p className="text-[12.5px] text-gov-secondary leading-relaxed font-normal">
                      {TECH_NODES[activeNode].desc}
                    </p>

                    <div className="pt-2 border-t border-gov-border/60 flex items-center justify-between text-[10.5px] font-mono text-gov-muted">
                      <span>Status: Continuous Monitoring</span>
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="size-3" />
                        <span>Audit Verified</span>
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Console Status Bar */}
              <div className="bg-gov-background/80 border-t border-gov-border px-4 sm:px-6 py-2.5 flex items-center justify-between text-[11px] font-mono text-gov-muted">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span>Apex Banking Intranet Gateway</span>
                </span>
                <span>Latency: 138ms</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
