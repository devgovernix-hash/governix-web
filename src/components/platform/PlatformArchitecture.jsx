import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  FileText,
  Landmark,
  MessageSquareText,
  ScrollText,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";

const SOURCES = [
  { label: "Policies", icon: FileText },
  { label: "Circulars", icon: ScrollText },
  { label: "Procedures", icon: BookOpen },
  { label: "Regulatory notices", icon: Landmark },
];

const TEAMS = [
  { label: "Credit officers", icon: Users },
  { label: "Branch managers", icon: Building2 },
  { label: "Compliance", icon: ShieldCheck },
  { label: "Operations", icon: Workflow },
];

// The four engines sit on the orbit around the Governix core.
const ENGINES = [
  {
    id: "ingestion",
    acronym: "DII",
    short: "Ingest",
    pos: "top",
    name: "Document Intelligence Ingestion",
    desc: "Reconstructs tables, annexures and nested clauses from scanned and digital circulars, and flags superseded revisions automatically.",
  },
  {
    id: "grounding",
    acronym: "DGK",
    short: "Ground",
    pos: "right",
    name: "Deterministic Grounding Kernel",
    desc: "Binds every answer to an exact clause and section number. If the clause isn't in your verified repository, Governix doesn't answer.",
  },
  {
    id: "sentinel",
    acronym: "CRS",
    short: "Monitor",
    pos: "bottom",
    name: "Continuous Regulatory Sentinel",
    desc: "Tracks RBI, SEBI and FEMA updates daily, diffs them against your current policies and alerts compliance before drift occurs.",
  },
  {
    id: "copilot",
    acronym: "FBG",
    short: "Deliver",
    pos: "left",
    name: "Frontline Banker Gateway",
    desc: "Sub-140ms answers inside branch and credit desk workflows, with one-click citations, role-based scoping and an immutable audit log.",
  },
];

const ORBIT_POS = {
  top: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
  right: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
  bottom: "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2",
  left: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
};

// Card centres when four rows share the column height equally.
const ROW_Y = [12.5, 37.5, 62.5, 87.5];

function NodeCard({ icon: Icon, label, side, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -16 : 16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: 0.08 * index }}
      className="flex items-center gap-3 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-3 text-[13px] text-white/85 transition-colors hover:border-gov-accent/40 hover:bg-white/[0.05]"
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-gov-accent/10 text-gov-accent">
        <Icon className="size-3.5" />
      </span>
      <span className="flex-1 font-medium">{label}</span>
      {side === "right" && (
        <ArrowUpRight className="size-3.5 text-gov-accent/80" />
      )}
    </motion.div>
  );
}

function Connectors({ side, label }) {
  // Curves fan from each card toward the orbit's horizontal centre line.
  const from = side === "left" ? 0 : 100;
  const to = side === "left" ? 100 : 0;
  return (
    <div className="relative hidden h-[260px] lg:block">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        {ROW_Y.map((y) => (
          <path
            key={y}
            d={`M ${from} ${y} C 50 ${y}, 50 50, ${to} 50`}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(50%+14px)] text-[10.5px] text-white/45">
        {label}
      </span>
    </div>
  );
}

export default function PlatformArchitecture() {
  const [activeId, setActiveId] = useState("grounding");
  const active = ENGINES.find((e) => e.id === activeId);

  return (
    <section className="relative overflow-hidden bg-[#17181a] py-20 lg:py-28 text-white">
      {/* Soft accent glow behind the core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gov-accent/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1180px)]">
        {/* Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
            <span className="size-1.5 rounded-full bg-gov-accent" />
            How it works
          </div>
          <h2
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              letterSpacing: "-1.1px",
            }}
            className="mt-4 text-[30px] leading-[38px] sm:text-[40px] sm:leading-[48px] lg:text-[46px] lg:leading-[54px]"
          >
            From scattered files to trusted answers.
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
            Your documents go in. Four proprietary engines check, version and
            protect them. Your teams get the right answer — and nothing they
            shouldn't see.
          </p>
        </div>

        {/* Diagram */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:mt-20 lg:grid-cols-[220px_1fr_auto_1fr_220px] lg:gap-0">
          {/* Sources */}
          <div className="relative">
            <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45 lg:absolute lg:-top-7 lg:mb-0">
              Your sources
            </span>
            <div className="grid grid-cols-2 gap-2.5 lg:h-[260px] lg:grid-cols-1 lg:grid-rows-4 lg:gap-3">
              {SOURCES.map((s, i) => (
                <NodeCard key={s.label} {...s} side="left" index={i} />
              ))}
            </div>
          </div>

          <Connectors side="left" label="Files" />

          {/* Core + orbit */}
          <div className="relative mx-auto my-6 size-[280px] sm:size-[340px] lg:my-0">
            <div className="absolute inset-0 rounded-full border border-white/[0.09]" />
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-dashed border-gov-accent/25"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-[22%] rounded-full border border-white/[0.07]" />

            {/* Core */}
            <div className="absolute left-1/2 top-1/2 grid size-[96px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-gov-accent/40 bg-[#1f2023] shadow-[0_0_60px_-10px] shadow-gov-accent/50">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-6 items-end gap-[3px]">
                  {[14, 22, 18].map((h, i) => (
                    <motion.span
                      key={i}
                      className="w-[5px] rounded-sm bg-gov-accent"
                      style={{ height: h }}
                      animate={{ scaleY: [1, 0.7, 1] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        delay: i * 0.25,
                      }}
                    />
                  ))}
                </div>
                <span className="text-[12px] font-semibold tracking-wide">
                  Governix
                </span>
              </div>
            </div>

            {/* Engine chips on the orbit */}
            {ENGINES.map((e) => {
              const isActive = e.id === activeId;
              return (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setActiveId(e.id)}
                  className={`absolute ${ORBIT_POS[e.pos]} flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all ${
                    isActive
                      ? "border-gov-accent bg-gov-accent text-white shadow-[0_0_24px_-4px] shadow-gov-accent/70"
                      : "border-white/15 bg-[#1f2023] text-white/70 hover:border-gov-accent/50 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[9.5px] opacity-80">
                    {e.acronym}
                  </span>
                  {e.short}
                </button>
              );
            })}
          </div>

          <Connectors side="right" label="Answers" />

          {/* Teams */}
          <div className="relative">
            <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45 lg:absolute lg:-top-7 lg:right-0 lg:mb-0">
              Your teams
            </span>
            <div className="grid grid-cols-2 gap-2.5 lg:h-[260px] lg:grid-cols-1 lg:grid-rows-4 lg:gap-3">
              {TEAMS.map((t, i) => (
                <NodeCard key={t.label} {...t} side="right" index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Active engine detail */}
        <div className="mx-auto mt-14 max-w-[720px] lg:mt-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 text-left sm:flex-row sm:items-start sm:gap-5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-gov-accent/10 text-gov-accent">
                <MessageSquareText className="size-4.5" />
              </span>
              <div className="relative">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-gov-accent/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-gov-accent">
                    {active.acronym}
                  </span>
                  <b className="text-[14px] font-semibold">{active.name}</b>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/60">
                  {active.desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
