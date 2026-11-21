import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Cpu,
  Database,
  FileCheck,
  FileSearch,
  FileText,
  Globe,
  Landmark,
  Layers,
  LockKeyhole,
  Network,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const architectureLayers = [
  {
    id: "ingestion",
    number: "01",
    name: "Unified Ingestion & Connectors",
    subtitle: "RBI Circulars, CBS Core & Institutional DMS",
    icon: Database,
    accent: "#3b82f6",
  },
  {
    id: "grounding",
    number: "02",
    name: "Deterministic Grounding Engine",
    subtitle: "Zero-hallucination clause-level attribution",
    icon: Cpu,
    accent: "var(--gov-accent)",
  },
  {
    id: "distribution",
    number: "03",
    name: "Branch & Audit Intelligence",
    subtitle: "Instant policy broadcast & tamper-proof audit trails",
    icon: Network,
    accent: "#10b981",
  },
];

function PlatformHero() {
  const [activeLayer, setActiveLayer] = useState("grounding");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-[calc(100vh-68px)] overflow-hidden bg-gov-background py-8 lg:py-14 flex items-center">
      {/* Background Ambient High-Tech Grid & Lighting */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40 dark:opacity-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(235,94,40,0.12),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-100px] h-[500px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ============================================================ */}
          {/* LEFT COLUMN: Executive Storytelling & Interactive Cockpit     */}
          {/* ============================================================ */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* High-Tech Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-gov-accent/30 bg-gov-soft px-3.5 py-1 text-[11px] font-mono font-semibold tracking-wider text-gov-accent uppercase shadow-xs"
            >
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gov-accent opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-gov-accent" />
              </span>
              <span>Governix Unified Banking Platform</span>
              <span className="rounded bg-gov-accent/15 px-1.5 py-0.5 text-[9.5px] font-bold">
                Enterprise v2.4
              </span>
            </motion.div>

            {/* Asymmetric Executive Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 font-display text-[clamp(32px,4.2vw,54px)] font-semibold tracking-tight text-gov-text leading-[1.12]"
            >
              One Intelligent Platform for{" "}
              <span className="relative inline-block text-gov-accent">
                Modern Banking.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.85, delay: 0.45, ease: "easeOut" }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-gov-accent via-gov-accent to-transparent opacity-80"
                />
              </span>
            </motion.h1>

            {/* Strategic Platform Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 font-sans text-[14.5px] sm:text-[15.5px] leading-relaxed text-gov-secondary max-w-[560px]"
            >
              Introduce the complete Governix platform: connect banking
              organizations, regulatory circulars, and AI-powered knowledge
              discovery in one unified operating system. Built for tier-1 banks
              to eliminate compliance blind spots, accelerate credit turnaround,
              and deliver deterministic zero-hallucination intelligence.
            </motion.p>

            {/* Interactive Architecture Selector Rail */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 w-full max-w-[540px] space-y-2"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-gov-muted uppercase tracking-wider pb-1">
                <span>Select Architecture Layer:</span>
                <span className="text-gov-accent">Interactive Visual Live</span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {architectureLayers.map((layer) => {
                  const Icon = layer.icon;
                  const isSelected = activeLayer === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      className={`group relative flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-gov-surface border-gov-accent shadow-sm ring-1 ring-gov-accent/20"
                          : "bg-gov-surface/60 border-gov-border hover:bg-gov-surface hover:border-gov-accent/40"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`size-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? "bg-gov-accent text-white"
                              : "bg-gov-soft text-gov-muted group-hover:text-gov-accent"
                          }`}
                        >
                          <Icon className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-gov-muted font-bold">
                              {layer.number}
                            </span>
                            <b
                              className={`text-[13px] font-semibold truncate transition-colors ${
                                isSelected ? "text-gov-accent" : "text-gov-text"
                              }`}
                            >
                              {layer.name}
                            </b>
                          </div>
                          <p className="text-[11.5px] text-gov-secondary truncate mt-0.5">
                            {layer.subtitle}
                          </p>
                        </div>
                      </div>

                      <ChevronRight
                        className={`size-4 shrink-0 transition-transform ${
                          isSelected
                            ? "text-gov-accent translate-x-1"
                            : "text-gov-muted group-hover:text-gov-text"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <Button
                asChild
                className="group relative h-11 overflow-hidden rounded-xl bg-gov-accent px-6 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-gov-accent/90 hover:shadow-md cursor-pointer"
              >
                <Link
                  to="/#capabilities"
                  className="inline-flex items-center gap-2"
                >
                  <span>Explore Capabilities</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>

              <Link
                to="/#contact"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-gov-border bg-gov-surface px-5 text-[13px] font-semibold text-gov-text shadow-xs transition-colors hover:border-gov-accent/40 hover:bg-gov-soft"
              >
                <Calendar className="size-3.5 text-gov-accent" />
                <span>Book a Demo</span>
                <ArrowUpRight className="size-3.5 text-gov-muted" />
              </Link>
            </motion.div>

            {/* Banking Operational SLA Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.48 }}
              className="mt-8 pt-5 border-t border-gov-border/80 flex flex-wrap items-center gap-6 text-[12px]"
            >
              <div>
                <b className="font-mono text-[16px] text-gov-text font-bold block">
                  99.98%
                </b>
                <span className="text-[11px] text-gov-muted">
                  Grounded Accuracy
                </span>
              </div>
              <div className="h-7 w-px bg-gov-border" />
              <div>
                <b className="font-mono text-[16px] text-gov-text font-bold block">
                  &lt; 140ms
                </b>
                <span className="text-[11px] text-gov-muted">
                  Retrieval Latency
                </span>
              </div>
              <div className="h-7 w-px bg-gov-border" />
              <div>
                <b className="font-mono text-[16px] text-gov-text font-bold block">
                  &lt; 48-Hour
                </b>
                <span className="text-[11px] text-gov-muted">
                  Turnkey Integration
                </span>
              </div>
            </motion.div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: Holographic Banking Architecture Console       */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: 0.95,
              delay: 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient Background Energy Aura */}
            <div className="absolute -inset-4 bg-gradient-to-r from-gov-accent/15 via-blue-500/10 to-emerald-500/15 rounded-3xl blur-2xl pointer-events-none opacity-70" />

            {/* Main Console Container */}
            <div className="relative rounded-3xl border border-gov-border bg-[#0f1013] text-white p-5 sm:p-7 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.4)] overflow-hidden">
              {/* Top Operational Status Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="size-7 rounded-lg bg-gov-accent/20 border border-gov-accent/40 flex items-center justify-center text-gov-accent">
                    <Landmark className="size-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-white block">
                      SCHEDULED COMMERCIAL BANK INSTANCE
                    </span>
                    <span className="font-mono text-[9px] text-white/50 block">
                      ID: GVNX-7740 · AIR-GAPPED DEPLOYMENT
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 font-semibold">
                    100% GROUNDED
                  </span>
                </div>
              </div>

              {/* Dynamic Architecture Display Switcher */}
              <div className="mt-5 min-h-[340px]">
                <AnimatePresence mode="wait">
                  {/* LAYER 1 DISPLAY: Ingestion & Connectors */}
                  {activeLayer === "ingestion" && (
                    <motion.div
                      key="ingestion-view"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10.5px] text-white/60 uppercase tracking-wider">
                          Active Ingestion Feeds & Connectors:
                        </span>
                        <span className="text-[10px] font-mono text-blue-400 bg-blue-500/15 px-2 py-0.5 rounded border border-blue-500/30">
                          Auto-Syncing
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="p-3 rounded-xl border border-white/10 bg-white/[0.03] space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[12px] text-white flex items-center gap-1.5">
                              <BookOpen className="size-3.5 text-blue-400" />
                              RBI Circulars
                            </span>
                            <span className="text-[9px] font-mono text-emerald-400">
                              Live
                            </span>
                          </div>
                          <p className="text-[10.5px] text-white/60">
                            18,420 Master Directions & delta amendments indexed.
                          </p>
                        </div>

                        <div className="p-3 rounded-xl border border-white/10 bg-white/[0.03] space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[12px] text-white flex items-center gap-1.5">
                              <Database className="size-3.5 text-amber-400" />
                              Finacle Core
                            </span>
                            <span className="text-[9px] font-mono text-emerald-400">
                              Active
                            </span>
                          </div>
                          <p className="text-[10.5px] text-white/60">
                            Read-only banking connector with role-level tokens.
                          </p>
                        </div>

                        <div className="p-3 rounded-xl border border-white/10 bg-white/[0.03] space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[12px] text-white flex items-center gap-1.5">
                              <Building2 className="size-3.5 text-emerald-400" />
                              Branch SOPs
                            </span>
                            <span className="text-[9px] font-mono text-white/60">
                              v4.2
                            </span>
                          </div>
                          <p className="text-[10.5px] text-white/60">
                            Operational workflows, locker rules & deceased
                            claims.
                          </p>
                        </div>

                        <div className="p-3 rounded-xl border border-white/10 bg-white/[0.03] space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[12px] text-white flex items-center gap-1.5">
                              <LockKeyhole className="size-3.5 text-gov-accent" />
                              KYC & AML
                            </span>
                            <span className="text-[9px] font-mono text-white/60">
                              Tier-1
                            </span>
                          </div>
                          <p className="text-[10.5px] text-white/60">
                            Customer due diligence, FEMA, and PEP screening
                            norms.
                          </p>
                        </div>
                      </div>

                      {/* Central Unified Data Pipe Graphic */}
                      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-white/70">
                          Data Encryption & Quarantine:
                        </span>
                        <span className="text-emerald-400 font-semibold">
                          AES-256 at Rest · TLS 1.3
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* LAYER 2 DISPLAY: Deterministic Grounding Engine */}
                  {activeLayer === "grounding" && (
                    <motion.div
                      key="grounding-view"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-3.5"
                    >
                      {/* Live Banker Query Simulation */}
                      <div className="p-3 rounded-xl border border-white/10 bg-white/[0.04]">
                        <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/10 text-[10px] font-mono text-white/50">
                          <span className="flex items-center gap-1.5">
                            <Search className="size-3 text-gov-accent" />
                            Live Query Stream
                          </span>
                          <span className="text-gov-accent font-semibold">
                            Credit Underwriting Desk
                          </span>
                        </div>
                        <p className="text-[12px] text-white/90 font-medium">
                          "What is the maximum LTV ratio and borrower margin for
                          residential home loans above ₹75 Lakhs under current
                          RBI circulars?"
                        </p>
                      </div>

                      {/* Attribution Match Banner */}
                      <div className="p-3 rounded-xl border border-gov-accent/40 bg-gov-accent/10">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-gov-accent font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <FileCheck className="size-3.5" />
                            Exact Clause Attribution Matched
                          </span>
                          <span className="font-mono text-[9px] text-white/50">
                            SHA-256 · 0x8F4A..71
                          </span>
                        </div>
                        <b className="mt-1 block text-[12.5px] font-semibold text-white">
                          RBI Master Direction - Housing Finance (Updated 2026)
                        </b>
                        <small className="text-[11px] font-mono text-gov-accent/90 block">
                          Section 4.2(b) — Loan-to-Value & Margin Limits
                        </small>
                      </div>

                      {/* Verified Answer Extracted */}
                      <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02]">
                        <p className="text-[12px] text-white/80 leading-relaxed">
                          "Under Section 4.2(b), the Loan-to-Value (LTV) ratio
                          for housing loans exceeding ₹75 Lakhs is strictly
                          capped at 75%. Borrowers must contribute a minimum 25%
                          verified equity margin from personal funds."
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-white/80 hover:text-white transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="size-3 text-emerald-400" />
                              <span className="text-emerald-400 font-semibold">
                                Citation Copied
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="size-3" />
                              <span>Copy Citation</span>
                            </>
                          )}
                        </button>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/20">
                          Hallucination Risk: 0.00%
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* LAYER 3 DISPLAY: Branch & Audit Intelligence */}
                  {activeLayer === "distribution" && (
                    <motion.div
                      key="distribution-view"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10.5px] text-white/60 uppercase tracking-wider">
                          Institutional Audit & Branch Telemetry:
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/30">
                          Immutable Ledger
                        </span>
                      </div>

                      <div className="space-y-2 font-mono text-[11px]">
                        <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-between">
                          <span className="text-white/80">
                            Audit Hash Integrity:
                          </span>
                          <span className="text-emerald-400 font-semibold">
                            100% Tamper-Proof
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-between">
                          <span className="text-white/80">
                            Branch Node Sync:
                          </span>
                          <span className="text-white font-semibold">
                            1,420 Active / 0 Offline
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-between">
                          <span className="text-white/80">
                            Average Decision TAT:
                          </span>
                          <span className="text-amber-400 font-semibold">
                            Reduced by 74%
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-between">
                          <span className="text-white/80">
                            Regulatory Compliance:
                          </span>
                          <span className="text-gov-accent font-semibold">
                            RBI Cyber & DPDP Verified
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-[11px] text-white/70">
                        <div className="flex items-center gap-2 text-emerald-400 font-mono text-[10px] mb-1">
                          <ShieldCheck className="size-3.5" />
                          <span>SOC2 TYPE II CERTIFIED ARCHITECTURE</span>
                        </div>
                        Institutional policies are cryptographically watermarked
                        and synced instantaneously across all branch terminals.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Console Footer Bar */}
              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/50">
                <span>GATEWAY: GVNX-V2-SECURE</span>
                <span>LATENCY: 138MS</span>
                <span>STATUS: SOVEREIGN AIR-GAPPED</span>
              </div>
            </div>

            {/* Floating Satellite Badges */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-4 -right-4 hidden sm:flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#18181b]/95 p-2 px-3 text-[10.5px] font-mono text-white shadow-xl backdrop-blur-md"
            >
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>RBI Sync: Active</span>
            </motion.div>

            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-1.5 rounded-xl border border-gov-accent/30 bg-[#18181b]/95 p-2 px-3 text-[10.5px] font-mono text-gov-accent shadow-xl backdrop-blur-md"
            >
              <ShieldCheck className="size-3.5" />
              <span>Zero Hallucination</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default PlatformHero;
