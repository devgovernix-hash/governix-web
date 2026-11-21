import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Cpu,
  FileText,
  Key,
  Sparkles,
} from "lucide-react";

const PLATFORM_LAYERS = [
  {
    id: "organization",
    number: "01",
    label: "Organization",
    subtitle: "Banks, branches & credit teams",
    summary:
      "Model your bank exactly as it runs — head office, branches, departments and roles.",
    icon: Building2,
    badge: "Multi-Entity",
    description:
      "Hierarchical banking structure supporting scheduled commercial banks, regional offices, and branch teller networks with granular zone and role scoping.",
    visual: {
      title: "Organizational Hierarchy Scoping",
      badgeText: "Enterprise Topology",
      kpis: [
        { label: "Branch Scopes", val: "1,200+ Branches" },
        { label: "Role Tiers", val: "8 Distinct Roles" },
        { label: "Access Control", val: "RBAC & ABAC" },
      ],
      sample: {
        header: "ACTIVE TENANT HIERARCHY",
        item1: "Scheduled Commercial Bank · Tier-1 National",
        item2: "Regional Office · Western Zone Credit Desk",
        item3: "Branch Unit #0412 · Retail & MSME Desk",
      },
    },
  },
  {
    id: "documents",
    number: "02",
    label: "Documents",
    subtitle: "Versioned, approved library",
    summary:
      "Every circular, manual and SOP in one versioned, approved library.",
    icon: FileText,
    badge: "Continuous Sync",
    description:
      "Ingests RBI Master Directions, circular revisions, credit manuals, and branch SOPs into a single version-controlled, clause-indexed repository.",
    visual: {
      title: "Document Ingestion & Indexing Engine",
      badgeText: "Continuous Sync",
      kpis: [
        { label: "Active Directives", val: "4,820+ Circulars" },
        { label: "Indexed Clauses", val: "148,000+ Segments" },
        { label: "Delta Scan", val: "Automated Revision" },
      ],
      sample: {
        header: "INGESTED POLICY STREAMS",
        item1: "RBI Master Direction - Housing Finance (Updated 2026)",
        item2: "Master Circular - Priority Sector Lending (PSL Norms)",
        item3: "Internal SOP - Branch Deceased Claims & Locker Access",
      },
    },
  },
  {
    id: "intelligence",
    number: "03",
    label: "Intelligence",
    subtitle: "Direct, grounded answers",
    summary:
      "Direct answers grounded in exact clauses — no guesswork, no drift.",
    icon: Sparkles,
    badge: "Zero Drift",
    description:
      "Deterministic search engine that matches banker queries to exact regulatory clauses, stripping hallucinations and generating instant answers.",
    visual: {
      title: "Deterministic Grounding Kernel",
      badgeText: "< 140ms Latency",
      kpis: [
        { label: "Grounding Accuracy", val: "99.98%" },
        { label: "Retrieval Latency", val: "138ms Avg" },
        { label: "Hallucination Rate", val: "0.00% Locked" },
      ],
      sample: {
        header: "CLAUSE-LEVEL GROUNDING TRACE",
        item1: "Query: Maximum LTV for home loan > ₹75 Lakhs",
        item2: "Attributed Clause: Section 4.2(b) Loan-to-Value Limit",
        item3: "Output: Strict 75% cap with 25% verified equity margin",
      },
    },
  },
  {
    id: "access",
    number: "04",
    label: "Access",
    subtitle: "Role-aware visibility & audit",
    summary:
      "Role-aware visibility with an immutable audit trail on every answer.",
    icon: Key,
    badge: "100% Audit-Ready",
    description:
      "Immutable cryptographic audit trails, role-based visibility shields, and full compliance with the RBI Cyber Security Framework and DPDP Act 2023.",
    visual: {
      title: "Sovereign Access & Cryptographic Ledger",
      badgeText: "RBI Cyber Aligned",
      kpis: [
        { label: "Audit Ledger", val: "Immutable SHA-256" },
        { label: "Data Sovereign", val: "Air-Gapped / VPC" },
        { label: "Model Training", val: "Zero Data Retention" },
      ],
      sample: {
        header: "VERIFIED TAMPER-PROOF RECORD",
        item1: "User: Underwriter UID #8841 · Branch Credit Desk",
        item2: "Consulted Policy: RBI Housing Finance Section 4.2(b)",
        item3: "Audit Hash: 0x8f4a...71 · Timestamped 10:42:18 IST",
      },
    },
  },
];

export default function PlatformOverview() {
  const [selectedLayer, setSelectedLayer] = useState(PLATFORM_LAYERS[1]); // Default to Documents / Intelligence

  return (
    <section className="relative overflow-hidden bg-gov-background py-16 lg:py-24 border-t border-gov-border/60">
      {/* Ambient Radial Background Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 right-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* ============================================================== */}
        {/* SECTION HEADER: Clean, Typographic & Contextual with Animations */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 items-end gap-5 text-left lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {/* Animated Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase"
            >
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut",
                }}
                className="size-1.5 rounded-full bg-gov-accent"
              />
              <span>Platform Overview</span>
            </motion.div>

            {/* Animated Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.1px",
                color: "#17181a",
              }}
              className="mt-3.5 text-[30px] sm:text-[40px] lg:text-[46px] leading-[38px] sm:leading-[48px] lg:leading-[54px]"
            >
              One Platform for Every Piece of{" "}
              <span className="text-gov-accent">Banking Knowledge.</span>
            </motion.h2>
          </div>

          {/* Animated Description Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
            className="font-sans text-[15px] sm:text-[16px] leading-relaxed text-gov-secondary max-w-[520px] lg:col-span-5 lg:justify-self-end lg:pb-1.5"
          >
            Governix connects your organization, institutional documents,
            deterministic intelligence, and role-based access into a single
            unified operating environment — with approvals and auditability
            built into every layer.
          </motion.p>
        </div>

        {/* ============================================================== */}
        {/* INTERACTIVE CENTRALIZED DECK (Referenced 4-Layer UI Architecture) */}
        {/* ============================================================== */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: 4 selectable layers with Staggered Entrance Animation */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2">
            {PLATFORM_LAYERS.map((layer, index) => {
              const Icon = layer.icon;
              const isSelected = selectedLayer.id === layer.id;

              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedLayer(layer)}
                  aria-pressed={isSelected}
                  className={`group relative w-full overflow-hidden rounded-2xl border px-5 py-5 text-left transition-all duration-200 cursor-pointer sm:px-6 ${
                    isSelected
                      ? "border-gov-border bg-[#f6f7f9] shadow-xs"
                      : "border-transparent bg-transparent hover:border-gov-border/70 hover:bg-[#f6f7f9]/60"
                  }`}
                >
                  {/* Left accent bar with spring animation */}
                  <span
                    className={`absolute left-0 top-1/2 h-[calc(100%-24px)] w-1 -translate-y-1/2 rounded-r-full bg-gov-accent transition-all duration-300 ${
                      isSelected
                        ? "opacity-100 scale-y-100"
                        : "opacity-0 scale-y-50"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-center gap-4">
                    <span
                      className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
                        isSelected
                          ? "bg-gov-accent text-white shadow-xs scale-105"
                          : "bg-gov-accent/10 text-gov-accent group-hover:scale-105"
                      }`}
                    >
                      <Icon className="size-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <b
                        style={{ fontFamily: "Sora, sans-serif" }}
                        className="block text-[16px] font-semibold leading-tight text-gov-text"
                      >
                        {layer.label}
                      </b>
                      <span className="mt-1.5 block text-[13.5px] leading-relaxed text-gov-secondary">
                        {layer.summary}
                      </span>
                    </div>

                    <ArrowRight
                      className={`size-4 shrink-0 text-gov-accent transition-all duration-200 ${
                        isSelected
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* RIGHT: Live Visual Architecture Inspector Card with Load Entrance Animation */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.65,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7 rounded-2xl border border-gov-border bg-gov-surface p-6 sm:p-7 flex flex-col justify-between shadow-xs relative overflow-hidden"
          >
            {/* Visual Top Bar */}
            <div className="flex items-center justify-between pb-3.5 border-b border-gov-border/70">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-gov-accent/10 text-gov-accent">
                  <Cpu className="size-3.5" />
                </span>
                <div>
                  <b className="text-[12.5px] font-semibold text-gov-text block leading-tight">
                    {selectedLayer.visual.title}
                  </b>
                  <span className="text-[10px] font-mono text-gov-muted block">
                    Governix Operating System · Layer {selectedLayer.number}{" "}
                    Active
                  </span>
                </div>
              </div>

              <span className="font-mono text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                {selectedLayer.visual.badgeText}
              </span>
            </div>

            {/* Central Animated Spec View */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLayer.id}
                initial={{ opacity: 0, y: 12, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(2px)" }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="my-5 space-y-4 text-left"
              >
                {/* Layer Description */}
                <p className="text-[13px] text-gov-secondary leading-relaxed">
                  {selectedLayer.description}
                </p>

                {/* KPI Metrics Strip */}
                <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-gov-background border border-gov-border/70">
                  {selectedLayer.visual.kpis.map((kpi, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 * idx, duration: 0.3 }}
                      className="text-left"
                    >
                      <span className="text-[9.5px] font-mono uppercase text-gov-muted block">
                        {kpi.label}
                      </span>
                      <b className="text-[12px] sm:text-[13px] font-mono font-semibold text-gov-text block mt-0.5">
                        {kpi.val}
                      </b>
                    </motion.div>
                  ))}
                </div>

                {/* Sample Live Telemetry Feed */}
                <div className="p-3.5 rounded-xl border border-gov-border/80 bg-gov-soft/40 space-y-1.5 font-mono text-[11px]">
                  <span className="text-[10px] font-bold text-gov-muted tracking-wider block">
                    {selectedLayer.visual.sample.header}
                  </span>
                  <div className="flex items-center gap-2 text-gov-text">
                    <span className="size-1 rounded-full bg-gov-accent shrink-0 animate-pulse" />
                    <span className="truncate">
                      {selectedLayer.visual.sample.item1}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gov-secondary">
                    <span className="size-1 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">
                      {selectedLayer.visual.sample.item2}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gov-muted">
                    <span className="size-1 rounded-full bg-gov-border shrink-0" />
                    <span className="truncate">
                      {selectedLayer.visual.sample.item3}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Visual Footer (Governed End-to-End Status) */}
            <div className="pt-3 border-t border-gov-border/60 flex items-center justify-between text-[11px] font-mono text-gov-muted">
              <span>GOVERNED END-TO-END</span>
              <span className="text-gov-accent font-semibold flex items-center gap-1">
                Deterministic Policy Flow <ChevronRight className="size-3" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
