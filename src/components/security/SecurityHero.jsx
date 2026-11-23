import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Shield,
  Lock,
  ArrowRight,
  ArrowUpRight,
  Database,
  Cpu,
  ShieldCheck,
  Activity,
  Award,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

// Live audit events ticker feed
const AUDIT_EVENTS = [
  {
    tag: "ENCLAVE",
    time: "0.08ms",
    text: "Hardware partition isolated • Zero cross-tenant leakage",
  },
  {
    tag: "HSM KEY",
    time: "0.12ms",
    text: "FIPS 140-3 Level 3 session key rotated (AES-256-GCM)",
  },
  {
    tag: "POLICY GATE",
    time: "0.05ms",
    text: "Pre-retrieval verification passed: Branch Clearance L3",
  },
  {
    tag: "GROUNDING",
    time: "0.14ms",
    text: "100% deterministic grounding verified against RBI Master Circular",
  },
];

export default function SecurityHero() {
  const [activeTab, setActiveTab] = useState("mesh"); // 'mesh' | 'hsm' | 'radar'
  const [activeAuditIndex, setActiveAuditIndex] = useState(0);

  // Auto-cycle live telemetry stream
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAuditIndex((prev) => (prev + 1) % AUDIT_EVENTS.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-white text-gov-text pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-18 selection:bg-gov-soft selection:text-gov-text border-b border-gov-border/60">
      {/* Subtle Ambient Precision Background Grid & Radial Glows */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.1),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -left-20 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,122,69,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1360px)] px-2 sm:px-4 lg:px-6 space-y-10 lg:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left space-y-5"
          >
            {/* Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gov-soft/90 border border-gov-accent/25 text-gov-accent shadow-xs">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gov-accent opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-gov-accent" />
              </span>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-gov-text">
                Enterprise-Grade Security
              </span>
            </div>

            {/* Exactly 2 Clean Headline Lines - Zero Single Hanging Words */}
            <h1
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[34px] sm:text-[44px] lg:text-[48px] xl:text-[52px] leading-[1.16]"
            >
              <span className="block whitespace-nowrap mobile:whitespace-normal">
                Security at Every Layer.
              </span>
              <span className="block mt-1 sm:mt-1.5 whitespace-nowrap mobile:whitespace-normal">
                <span className="text-gov-accent font-semibold drop-shadow-xs">
                  Trust
                </span>{" "}
                in Every Interaction.
              </span>
            </h1>

            {/* Refined Narrative Description */}
            <p className="text-[14.5px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-[520px]">
              Governix ensures your banking circulars, sensitive customer
              policies, and multi-tenant knowledge bases are sealed with
              hardware-enforced cryptographic isolation, strict pre-retrieval
              policy gates, and verifiable zero-trust infrastructure.
            </p>

            {/* Action Buttons & Status Indicators */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <Link
                to="/#contact"
                className="group inline-flex h-11 sm:h-12 items-center gap-2.5 rounded-xl bg-gov-accent hover:bg-[#d94e18] px-6 text-[13.5px] sm:text-[14px] font-semibold text-white shadow-md shadow-gov-accent/20 transition-all hover:shadow-lg hover:shadow-gov-accent/30 hover:-translate-y-0.5 cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span style={{ color: "#ffffff" }}>Explore Our Security</span>
                <ArrowRight className="size-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/platform"
                className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-xl bg-white hover:bg-gov-soft border border-gov-border px-5 text-[13px] sm:text-[13.5px] font-medium text-gov-text shadow-2xs transition-all hover:border-gov-accent/40 cursor-pointer"
              >
                <span>Platform Overview</span>
                <ArrowUpRight className="size-3.5 text-gov-muted" />
              </Link>
            </div>

            {/* Trust Badge Indicators */}
            <div className="pt-1 flex items-center gap-2.5 text-[11.5px] sm:text-[12px] font-mono text-gov-muted">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold text-gov-text">
                100% Deterministic Grounding
              </span>
              <span className="text-gov-border">•</span>
              <span>FIPS 140-3 Sealed</span>
            </div>

            {/* Security Highlights Checklist */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[12px] sm:text-[12.5px] font-medium text-gov-secondary">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-gov-accent shrink-0" />
                Air-Gapped Tenant Partitions
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-gov-accent shrink-0" />
                Sub-Second Audit Telemetry
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-gov-accent shrink-0" />
                FIPS 140-3 HSM Certified
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-gov-accent shrink-0" />
                Zero Cross-Tenant Leakage
              </span>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: HIGH-TECH CRYPTOGRAPHIC SECURITY CONSOLE UI     */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6 relative w-full"
          >
            {/* Grand Outer Security Console Deck */}
            <div className="relative w-full rounded-3xl bg-gradient-to-b from-white via-white/95 to-gov-soft/30 border border-gov-border shadow-[0_20px_50px_-12px_rgba(235,94,40,0.12),0_6px_20px_rgba(0,0,0,0.04)] overflow-hidden">
              {/* Console Top Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-gov-border/80 bg-white/90 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  {/* Security Status Lights */}
                  <div className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
                    <span className="size-2.5 rounded-full bg-amber-400/80" />
                    <span className="size-2.5 rounded-full bg-gov-border" />
                  </div>

                  <div className="h-4 w-px bg-gov-border mx-0.5" />

                  <div className="flex items-center gap-2">
                    <Shield className="size-3.5 text-gov-accent" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gov-text">
                      GOVERNIX ZERO-TRUST VAULT
                    </span>
                    <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-gov-soft text-gov-accent font-semibold border border-gov-accent/20">
                      VAULT-01
                    </span>
                  </div>
                </div>

                {/* Mode Selector Tabs */}
                <div className="flex items-center gap-1 bg-gov-soft/80 p-0.5 rounded-lg border border-gov-border/60">
                  <button
                    onClick={() => setActiveTab("mesh")}
                    className={`px-2.5 py-1 text-[10px] font-mono font-medium rounded-md transition-all cursor-pointer ${
                      activeTab === "mesh"
                        ? "bg-white text-gov-accent shadow-xs font-semibold"
                        : "text-gov-secondary hover:text-gov-text"
                    }`}
                  >
                    Zero-Trust
                  </button>
                  <button
                    onClick={() => setActiveTab("hsm")}
                    className={`px-2.5 py-1 text-[10px] font-mono font-medium rounded-md transition-all cursor-pointer ${
                      activeTab === "hsm"
                        ? "bg-white text-gov-accent shadow-xs font-semibold"
                        : "text-gov-secondary hover:text-gov-text"
                    }`}
                  >
                    Hardware HSM
                  </button>
                  <button
                    onClick={() => setActiveTab("radar")}
                    className={`px-2.5 py-1 text-[10px] font-mono font-medium rounded-md transition-all cursor-pointer ${
                      activeTab === "radar"
                        ? "bg-white text-gov-accent shadow-xs font-semibold"
                        : "text-gov-secondary hover:text-gov-text"
                    }`}
                  >
                    Audit Radar
                  </button>
                </div>
              </div>

              {/* Sub-Header Live Security Metrics Strip */}
              <div className="grid grid-cols-3 border-b border-gov-border/60 bg-gov-soft/20 px-5 py-2 text-[10.5px] font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-gov-muted">STATUS:</span>
                  <span className="font-semibold text-emerald-700">
                    AIR-GAPPED
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1.5 border-x border-gov-border/60">
                  <span className="text-gov-muted">CIPHER:</span>
                  <span className="font-semibold text-gov-text">AES-256</span>
                </div>
                <div className="flex items-center justify-end gap-1.5">
                  <span className="text-gov-muted">LATENCY:</span>
                  <span className="font-semibold text-gov-accent">0.08ms</span>
                </div>
              </div>

              {/* Main Interactive Security Arena */}
              <div className="relative w-full h-[430px] sm:h-[460px] flex items-center justify-center p-4 sm:p-5 overflow-hidden select-none">
                {/* Subtle Radar Background Grid & Concentric Rings */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, #eb5e28 0.8px, transparent 0.8px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                {/* Concentric Orbital Security Radar Rings */}
                <div className="absolute size-[340px] sm:size-[380px] rounded-full border border-gov-accent/15 animate-[spin_60s_linear_infinite]" />
                <div className="absolute size-[260px] sm:size-[290px] rounded-full border border-dashed border-gov-accent/25 animate-[spin_40s_linear_infinite_reverse]" />
                <div className="absolute size-[180px] sm:size-[200px] rounded-full border border-gov-accent/30" />

                {/* Pedestal Base */}
                <div className="absolute bottom-5 sm:bottom-6 flex flex-col items-center pointer-events-none">
                  <div className="w-48 sm:w-60 h-2.5 rounded-full bg-gradient-to-r from-gov-border/40 via-gov-border to-gov-border/40 border border-gov-border/60 shadow-xs" />
                  <div className="w-64 sm:w-80 h-5 rounded-full bg-gradient-to-b from-white via-gov-soft to-gov-border/80 border border-gov-border shadow-md flex items-center justify-center -mt-1">
                    <div className="w-52 sm:w-68 h-2 rounded-full bg-gradient-to-r from-gov-accent/10 via-gov-accent/50 to-gov-accent/10 blur-sm" />
                  </div>
                </div>

                {/* Central Floating 3D Glowing Vault Shield */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.5,
                    ease: "easeInOut",
                  }}
                  className="relative z-20 flex flex-col items-center justify-center"
                >
                  <div className="relative size-44 sm:size-48 flex items-center justify-center">
                    {/* High-Intensity Ambient Neon Aura */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-gov-accent via-[#ff7a45] to-amber-400 rounded-full blur-2xl opacity-45" />

                    {/* 3D Shield SVG with Precision Neon Rim */}
                    <svg
                      className="size-full drop-shadow-[0_20px_40px_rgba(235,94,40,0.45)]"
                      viewBox="0 0 140 165"
                      fill="none"
                    >
                      <defs>
                        <linearGradient
                          id="shieldFaceGradient2"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#2c2b27" />
                          <stop offset="45%" stopColor="#1e1e1b" />
                          <stop offset="100%" stopColor="#121210" />
                        </linearGradient>

                        <linearGradient
                          id="shieldNeonGlowEdge2"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#ffb054" />
                          <stop offset="50%" stopColor="#eb5e28" />
                          <stop offset="100%" stopColor="#ff7a45" />
                        </linearGradient>

                        <filter
                          id="highGlowShield2"
                          x="-25%"
                          y="-25%"
                          width="150%"
                          height="150%"
                        >
                          <feDropShadow
                            dx="0"
                            dy="0"
                            stdDeviation="6"
                            floodColor="#eb5e28"
                            floodOpacity="0.9"
                          />
                        </filter>
                      </defs>

                      {/* Outer Bevel Contour */}
                      <path
                        d="M70 6 L128 27 C128 98, 70 152, 70 152 C70 152, 12 98, 12 27 Z"
                        fill="url(#shieldFaceGradient2)"
                        stroke="url(#shieldNeonGlowEdge2)"
                        strokeWidth="4"
                        filter="url(#highGlowShield2)"
                      />

                      {/* Inner High-Tech Circuit Plate */}
                      <path
                        d="M70 18 L116 37 C116 90, 70 135, 70 135 C70 135, 24 90, 24 37 Z"
                        fill="#181816"
                        stroke="#eb5e28"
                        strokeWidth="2"
                        opacity="0.95"
                      />

                      {/* Futuristic Circuit Lines in Shield Core */}
                      <line
                        x1="70"
                        y1="38"
                        x2="70"
                        y2="58"
                        stroke="#eb5e28"
                        strokeWidth="1.8"
                        opacity="0.6"
                      />
                      <circle cx="70" cy="58" r="2.5" fill="#eb5e28" />
                      <line
                        x1="52"
                        y1="75"
                        x2="88"
                        y2="75"
                        stroke="#eb5e28"
                        strokeWidth="1.2"
                        opacity="0.5"
                      />
                    </svg>

                    {/* Central Glowing 3D Padlock */}
                    <div className="absolute z-10 flex flex-col items-center justify-center">
                      <Lock
                        className="size-13 sm:size-15 text-white drop-shadow-[0_4px_18px_rgba(255,255,255,0.95)]"
                        strokeWidth={2.4}
                      />
                    </div>
                  </div>
                </motion.div>

                {/* ======================================================== */}
                {/* 4 HIGH-FIDELITY FLOATING SATELLITE UI CARDS              */}
                {/* ======================================================== */}

                {/* 1. TOP-LEFT: Zero Cross-Tenant Leakage */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.2,
                    ease: "easeInOut",
                  }}
                  className={`absolute top-2 sm:top-3 left-1 sm:left-2 z-30 transition-all duration-300 ${
                    activeTab === "mesh"
                      ? "ring-2 ring-gov-accent shadow-md shadow-gov-accent/15"
                      : ""
                  } rounded-2xl`}
                >
                  <div className="p-2.5 sm:p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gov-border shadow-[0_10px_24px_rgba(0,0,0,0.06)] hover:border-gov-accent/70 transition-all max-w-[195px] sm:max-w-[215px]">
                    <div className="flex items-center gap-2">
                      <span className="flex size-7 sm:size-8 items-center justify-center rounded-xl bg-gov-accent/10 border border-gov-accent/25 text-gov-accent shrink-0">
                        <Database className="size-3.5 sm:size-4" />
                      </span>
                      <div>
                        <span className="text-[11.5px] sm:text-[12.5px] font-bold text-gov-text leading-tight block">
                          Tenant Isolation
                        </span>
                        <span className="text-[9px] font-mono text-emerald-600 font-semibold flex items-center gap-1">
                          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          100% Enforced
                        </span>
                      </div>
                    </div>
                    <div className="mt-1.5 pt-1.5 border-t border-gov-border/60 text-[9.5px] font-mono text-gov-muted flex items-center justify-between">
                      <span>Partition #TN-8492</span>
                      <span className="text-gov-accent font-semibold">
                        0 Leaks
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* 2. TOP-RIGHT: FIPS 140-3 Hardware HSM */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.6,
                    ease: "easeInOut",
                    delay: 0.2,
                  }}
                  className={`absolute top-2 sm:top-3 right-1 sm:right-2 z-30 transition-all duration-300 ${
                    activeTab === "hsm"
                      ? "ring-2 ring-gov-accent shadow-md shadow-gov-accent/15"
                      : ""
                  } rounded-2xl`}
                >
                  <div className="p-2.5 sm:p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gov-border shadow-[0_10px_24px_rgba(0,0,0,0.06)] hover:border-gov-accent/70 transition-all max-w-[195px] sm:max-w-[215px]">
                    <div className="flex items-center gap-2">
                      <span className="flex size-7 sm:size-8 items-center justify-center rounded-xl bg-gov-accent/10 border border-gov-accent/25 text-gov-accent shrink-0">
                        <Cpu className="size-3.5 sm:size-4" />
                      </span>
                      <div>
                        <span className="text-[11.5px] sm:text-[12.5px] font-bold text-gov-text leading-tight block">
                          FIPS 140-3 HSM
                        </span>
                        <span className="text-[9px] font-mono text-gov-accent font-semibold">
                          Level 3 Hardware
                        </span>
                      </div>
                    </div>
                    <div className="mt-1.5 pt-1.5 border-t border-gov-border/60 text-[9.5px] font-mono text-gov-muted flex items-center justify-between">
                      <span>Auto-Rotation</span>
                      <span className="text-emerald-600 font-semibold">
                        90s Interval
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* 3. BOTTOM-LEFT: Pre-Retrieval Policy Gate */}
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.4,
                    ease: "easeInOut",
                    delay: 0.4,
                  }}
                  className={`absolute bottom-3 sm:bottom-5 left-1 sm:left-2 z-30 transition-all duration-300 ${
                    activeTab === "mesh"
                      ? "ring-2 ring-gov-accent shadow-md shadow-gov-accent/15"
                      : ""
                  } rounded-2xl`}
                >
                  <div className="p-2.5 sm:p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gov-border shadow-[0_10px_24px_rgba(0,0,0,0.06)] hover:border-gov-accent/70 transition-all max-w-[195px] sm:max-w-[215px]">
                    <div className="flex items-center gap-2">
                      <span className="flex size-7 sm:size-8 items-center justify-center rounded-xl bg-gov-accent/10 border border-gov-accent/25 text-gov-accent shrink-0">
                        <ShieldCheck className="size-3.5 sm:size-4" />
                      </span>
                      <div>
                        <span className="text-[11.5px] sm:text-[12.5px] font-bold text-gov-text leading-tight block">
                          Zero-Trust Gate
                        </span>
                        <span className="text-[9px] font-mono text-gov-secondary font-semibold">
                          Pre-Retrieval Filter
                        </span>
                      </div>
                    </div>
                    <div className="mt-1.5 pt-1.5 border-t border-gov-border/60 text-[9.5px] font-mono text-gov-muted flex items-center justify-between">
                      <span>Branch RBAC</span>
                      <span className="text-gov-accent font-semibold">
                        Dual-Custody
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* 4. BOTTOM-RIGHT: Continuous Monitoring Telemetry */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.8,
                    ease: "easeInOut",
                    delay: 0.6,
                  }}
                  className={`absolute bottom-3 sm:bottom-5 right-1 sm:right-2 z-30 transition-all duration-300 ${
                    activeTab === "radar"
                      ? "ring-2 ring-gov-accent shadow-md shadow-gov-accent/15"
                      : ""
                  } rounded-2xl`}
                >
                  <div className="p-2.5 sm:p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gov-border shadow-[0_10px_24px_rgba(0,0,0,0.06)] hover:border-gov-accent/70 transition-all max-w-[195px] sm:max-w-[215px]">
                    <div className="flex items-center gap-2">
                      <span className="flex size-7 sm:size-8 items-center justify-center rounded-xl bg-gov-accent/10 border border-gov-accent/25 text-gov-accent shrink-0">
                        <Activity className="size-3.5 sm:size-4" />
                      </span>
                      <div>
                        <span className="text-[11.5px] sm:text-[12.5px] font-bold text-gov-text leading-tight block">
                          Live Threat Radar
                        </span>
                        <span className="text-[9px] font-mono text-emerald-600 font-semibold">
                          Zero Drift Detected
                        </span>
                      </div>
                    </div>
                    <div className="mt-1.5 pt-1.5 border-t border-gov-border/60 text-[9.5px] font-mono text-gov-muted flex items-center justify-between">
                      <span>Audit Rate</span>
                      <span className="text-emerald-600 font-semibold">
                        12,480 ops/s
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Live Audit Feed Ticker */}
              <div className="px-5 py-2.5 border-t border-gov-border/80 bg-white/95 backdrop-blur-md flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 overflow-hidden text-[10.5px] font-mono">
                  <span className="px-1.5 py-0.5 rounded bg-gov-accent/10 text-gov-accent font-bold shrink-0 text-[9.5px]">
                    LIVE LOG
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeAuditIndex}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="truncate text-gov-text font-medium flex items-center gap-2"
                    >
                      <span className="text-gov-muted">
                        [{AUDIT_EVENTS[activeAuditIndex].tag}:{" "}
                        {AUDIT_EVENTS[activeAuditIndex].time}]
                      </span>
                      <span>{AUDIT_EVENTS[activeAuditIndex].text}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="shrink-0 flex items-center gap-1.5 text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-semibold">IMMUTABLE</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ============================================================== */}
        {/* 4-PILLAR TRUST STRIP AT THE BOTTOM OF HERO SECTION             */}
        {/* ============================================================== */}
        <div className="pt-8 sm:pt-10 border-t border-gov-border/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Pillar 1 */}
          <div className="group p-4 sm:p-5 rounded-2xl bg-white border border-gov-border hover:border-gov-accent/50 shadow-xs hover:shadow-md transition-all duration-300 flex items-start gap-3.5 text-left">
            <div className="size-11 rounded-xl bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0 group-hover:scale-105 transition-transform">
              <ShieldCheck className="size-5 text-gov-accent" />
            </div>
            <div>
              <span className="text-[13.5px] sm:text-[14px] font-bold text-gov-text block leading-snug">
                Bank-Grade Encryption
              </span>
              <span className="text-[11px] sm:text-[11.5px] font-mono text-gov-muted block mt-1">
                AES-256 GCM Rest & Transit
              </span>
              <span className="text-[10px] font-mono text-gov-accent font-semibold block mt-0.5">
                FIPS 140-3 Hardware Sealed
              </span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="group p-4 sm:p-5 rounded-2xl bg-white border border-gov-border hover:border-gov-accent/50 shadow-xs hover:shadow-md transition-all duration-300 flex items-start gap-3.5 text-left">
            <div className="size-11 rounded-xl bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0 group-hover:scale-105 transition-transform">
              <Lock className="size-5 text-gov-accent" />
            </div>
            <div>
              <span className="text-[13.5px] sm:text-[14px] font-bold text-gov-text block leading-snug">
                Secure Access Control
              </span>
              <span className="text-[11px] sm:text-[11.5px] font-mono text-gov-muted block mt-1">
                Branch Clearance RBAC
              </span>
              <span className="text-[10px] font-mono text-gov-accent font-semibold block mt-0.5">
                Dual-Custody Approvals
              </span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="group p-4 sm:p-5 rounded-2xl bg-white border border-gov-border hover:border-gov-accent/50 shadow-xs hover:shadow-md transition-all duration-300 flex items-start gap-3.5 text-left">
            <div className="size-11 rounded-xl bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0 group-hover:scale-105 transition-transform">
              <Award className="size-5 text-gov-accent" />
            </div>
            <div>
              <span className="text-[13.5px] sm:text-[14px] font-bold text-gov-text block leading-snug">
                Regulatory Compliance
              </span>
              <span className="text-[11px] sm:text-[11.5px] font-mono text-gov-muted block mt-1">
                RBI Master Directions Aligned
              </span>
              <span className="text-[10px] font-mono text-emerald-600 font-semibold block mt-0.5">
                SOC 2 Type II & ISO 27001
              </span>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="group p-4 sm:p-5 rounded-2xl bg-white border border-gov-border hover:border-gov-accent/50 shadow-xs hover:shadow-md transition-all duration-300 flex items-start gap-3.5 text-left">
            <div className="size-11 rounded-xl bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0 group-hover:scale-105 transition-transform">
              <Clock className="size-5 text-gov-accent" />
            </div>
            <div>
              <span className="text-[13.5px] sm:text-[14px] font-bold text-gov-text block leading-snug">
                24/7 Threat Radar
              </span>
              <span className="text-[11px] sm:text-[11.5px] font-mono text-gov-muted block mt-1">
                Continuous Sub-Second Stream
              </span>
              <span className="text-[10px] font-mono text-emerald-600 font-semibold block mt-0.5">
                Zero Compliance Drift
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
