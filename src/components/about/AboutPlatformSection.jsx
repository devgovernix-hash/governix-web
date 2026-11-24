import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Database,
  ShieldCheck,
  FileText,
  Lock,
  ArrowRight,
  Layers,
  Cpu,
  CheckCircle2,
  RefreshCw,
  GitBranch,
  Building2,
  Users,
  Search,
  Sparkles,
  Server,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

// 4 Core Banking Platform Architecture Pillars
const PLATFORM_PILLARS = [
  {
    id: "grounding",
    tag: "LAYER 01",
    title: "Deterministic Grounding Engine",
    subtitle: "Zero Hallucination Policy Synthesis",
    desc: "Ingests daily RBI Master Directions, notifications, and branch SOPs in sub-seconds. Every single answer is cryptographically locked to verified clauses with exact page references.",
    icon: FileText,
    badge: "100% Deterministic",
    stats: "148,200+ Clauses Indexed",
    highlights: [
      "Sub-second regulatory circular delta-diffing",
      "Clause-level paragraph and page number attribution",
      "Instant prevention of outdated circular retrieval",
    ],
    technicalProof: {
      source: "RBI Master Direction FIDD.CO.Plan.BC.08/2026",
      status: "Ingested & Sealed",
      latency: "0.14ms",
    },
  },
  {
    id: "cbs",
    tag: "LAYER 02",
    title: "Core Banking (CBS) Gateway",
    subtitle: "Zero CBS Code Refactoring",
    desc: "Secure read-only connectors for Finacle, TCS BaNCS, Flexcube, and custom bank databases. Enforces hardware-isolated query boundaries without altering underlying legacy core systems.",
    icon: Database,
    badge: "Finacle & BaNCS Ready",
    stats: "Zero Core Refactoring",
    highlights: [
      "Read-only cryptographic data validation gates",
      "Compatible with Finacle 10/11 & TCS BaNCS cores",
      "Hardware-enforced tenant and branch data isolation",
    ],
    technicalProof: {
      source: "CBS Connector: Finacle Core Gateway v11.4",
      status: "Active Read-Only Channel",
      latency: "0.08ms",
    },
  },
  {
    id: "rbac",
    tag: "LAYER 03",
    title: "Branch Governance & Dual Custody",
    subtitle: "Institutional Four-Eyes Protocol",
    desc: "Departmental access controls, tiered loan approval delegation, and role-based clearance preventing unauthorized policy exceptions across regional and rural branch networks.",
    icon: Users,
    badge: "Role-Based Clearance",
    stats: "1,200+ Branches Supported",
    highlights: [
      "Four-eyes verification on high-value credit queries",
      "Branch-level hierarchical document segregation",
      "Full mitigation of cross-desk information leakage",
    ],
    technicalProof: {
      source: "Credit Approval Matrix: Tier-1 Commercial",
      status: "Dual-Signoff Enforced",
      latency: "0.22ms",
    },
  },
  {
    id: "hsm",
    tag: "LAYER 04",
    title: "Cryptographic HSM & Audit Trail",
    subtitle: "Immutable Regulatory Defense",
    desc: "FIPS 140-3 hardware security module key custody. Generates tamper-evident SHA-256 audit packs ready for internal vigilance reviews, statutory compliance audits, and RBI inspections.",
    icon: Lock,
    badge: "FIPS 140-3 Sealed",
    stats: "Tamper-Evident Ledger",
    highlights: [
      "Cryptographic signing of all AI query-response pairs",
      "Automated inspection packs for RBI compliance teams",
      "Air-gapped on-premises or sovereign cloud deployment",
    ],
    technicalProof: {
      source: "Hardware Security: HSM Key ID #HSM-902-SEAL",
      status: "SHA-256 Signed",
      latency: "Sub-Second",
    },
  },
];

export default function AboutPlatformSection() {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const activePillar = PLATFORM_PILLARS[activePillarIndex];

  return (
    <section className="relative w-full bg-[#fbfbfe] text-gov-text py-16 sm:py-22 lg:py-28 border-b border-gov-border/60 overflow-hidden select-none">
      {/* Ambient Theme Halos */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/3 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.04),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-12 sm:space-y-16">
        {/* ============================================================== */}
        {/* SECTION HEADER: 2-COLUMN SPLIT (CONSISTENT TYPOGRAPHY)         */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-end">
          {/* Left: Eyebrow + Unified Sora Semibold Headline */}
          <div className="lg:col-span-7 text-left space-y-3.5">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase"
            >
              <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
              <span>Enterprise Banking Architecture</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.06 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.5px",
                color: "#17181a",
              }}
              className="text-[34px] sm:text-[44px] lg:text-[50px] leading-[1.14]"
            >
              Architected for Sovereign
              <span className="block mt-1 text-gov-accent font-semibold">
                Banking AI Governance
              </span>
            </motion.h2>
          </div>

          {/* Right: Narrative Description */}
          <div className="lg:col-span-5 text-left lg:pb-1.5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-[14.5px] sm:text-[15.5px] lg:text-[16px] text-gov-secondary leading-relaxed font-normal"
            >
              Governix seamlessly connects Core Banking Systems (CBS), daily RBI
              regulatory circulars, and branch operations with
              hardware-enforced cryptographic isolation, deterministic
              grounding, and zero compliance drift.
            </motion.p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* INTERACTIVE 4-PILLAR ARCHITECTURE SHOWCASE                     */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: 4 PILLAR SELECTOR TABS (4 COLUMNS) */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {PLATFORM_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = idx === activePillarIndex;

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  onClick={() => setActivePillarIndex(idx)}
                  className={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    isActive
                      ? "bg-white border-gov-accent/50 shadow-[0_12px_32px_rgba(235,94,40,0.08)] ring-1 ring-gov-accent/25"
                      : "bg-white/60 hover:bg-white border-gov-border/80 hover:border-gov-accent/30 shadow-xs"
                  }`}
                >
                  {/* Active Indicator Bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activePillarBar"
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-gov-accent rounded-l-full"
                    />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`size-8 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-gov-accent text-white"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        <Icon className="size-4" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-gov-accent uppercase tracking-wider">
                        {pillar.tag}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-orange-50 text-gov-accent border border-gov-accent/25"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "Sora, sans-serif",
                      fontWeight: 600,
                    }}
                    className={`text-[16px] sm:text-[17px] tracking-tight leading-snug transition-colors ${
                      isActive ? "text-gov-accent" : "text-[#17181a]"
                    }`}
                  >
                    {pillar.title}
                  </h3>

                  <p className="text-[12.5px] text-gray-500 mt-1 line-clamp-2 font-normal leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT: INTERACTIVE PLATFORM DEEP DIVE CARD (7 COLUMNS) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="h-full rounded-3xl bg-white border border-gov-border/90 p-7 sm:p-9 shadow-[0_20px_45px_rgba(235,94,40,0.06)] flex flex-col justify-between text-left space-y-6 relative overflow-hidden"
              >
                {/* Ambient Radial Accent inside card */}
                <div className="absolute top-0 right-0 w-72 h-72 bg-gov-accent/5 rounded-full blur-3xl pointer-events-none" />

                {/* Top Details */}
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold text-gov-accent uppercase tracking-wider">
                      <Sparkles className="size-3 text-gov-accent" />
                      <span>{activePillar.subtitle}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold">
                      <CheckCircle2 className="size-3 text-emerald-600" />
                      <span>{activePillar.stats}</span>
                    </div>
                  </div>

                  <h3
                    style={{
                      fontFamily: "Sora, sans-serif",
                      fontWeight: 600,
                      letterSpacing: "-1px",
                    }}
                    className="text-[24px] sm:text-[28px] text-[#17181a] tracking-tight leading-tight"
                  >
                    {activePillar.title}
                  </h3>

                  <p className="text-[14.5px] text-gov-secondary leading-relaxed font-normal">
                    {activePillar.desc}
                  </p>
                </div>

                {/* Architecture Highlights Checklist */}
                <div className="space-y-2.5 pt-2 border-t border-gray-100 relative z-10">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-2">
                    Core Platform Capabilities
                  </span>
                  {activePillar.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-[13px] text-gray-700 font-medium"
                    >
                      <CheckCircle2 className="size-4 text-gov-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Live Verification Diagnostic Stream */}
                <div className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100 space-y-2 relative z-10">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-gray-400 font-bold">
                    <span>Live Architecture Telemetry</span>
                    <span className="text-emerald-600 flex items-center gap-1 font-bold">
                      <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Latency: {activePillar.technicalProof.latency}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[12px] bg-white p-2.5 rounded-xl border border-gray-100">
                    <span className="font-semibold text-gray-800 truncate pr-2">
                      {activePillar.technicalProof.source}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded shrink-0 border border-gov-accent/20">
                      {activePillar.technicalProof.status}
                    </span>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="pt-2 flex items-center justify-between relative z-10">
                  <Link
                    to="/platform"
                    className="group inline-flex items-center gap-2 rounded-xl bg-gov-accent hover:opacity-95 text-white px-6 py-2.5 text-[13.5px] font-semibold shadow-md shadow-gov-accent/25 hover:-translate-y-0.5 transition-all cursor-pointer"
                    style={{ color: "#ffffff" }}
                  >
                    <span style={{ color: "#ffffff" }}>
                      Explore Architecture Details
                    </span>
                    <ArrowRight className="size-4 text-white transition-transform group-hover:translate-x-1" />
                  </Link>

                  <span className="text-[11.5px] font-mono text-gray-400">
                    Sovereign On-Prem / Hybrid
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
