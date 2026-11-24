import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const CORE_PILLARS = [
  {
    id: "discovery",
    label: "Policy Search",
    y: 25,
    title: "Beneficial Ownership Threshold",
    response:
      "Under RBI Master Direction (KYC Norms, Clause 14.a), the beneficial ownership threshold is revised from 25% to 10% for controlling equity interests across scheduled commercial entities.",
    keyPoints: [
      "Mandatory across scheduled commercial banks and NBFCs",
      "Immediate effect for newly onboarded corporate accounts",
      "Existing accounts granted 90-day transition window",
    ],
    confidence: "99.8%",
    latency: "128ms",
  },
  {
    id: "grounding",
    label: "Clause Grounding",
    y: 89,
    title: "Priority Sector Lending Limits",
    response:
      "Mandatory sub-target is 10.0% of Adjusted Net Bank Credit (ANBC) or CEOBE, whichever is higher, applicable across all domestic commercial branches with zero policy drift.",
    keyPoints: [
      "Small & Marginal Farmer sub-target enforced at 10.0%",
      "Calculated on quarterly average outstanding credit",
      "No exemptions granted for urban commercial branches",
    ],
    confidence: "100%",
    latency: "142ms",
  },
  {
    id: "diffing",
    label: "Delta Diffing",
    y: 153,
    title: "Video-KYC Statutory Amendment",
    response:
      "Delta diff detected: Video-KYC audit recordings must now be archived for 10 consecutive years (previously 5 years) in encrypted immutable storage across all banking zones.",
    keyPoints: [
      "Retention schedule updated from 5 to 10 years",
      "Applies retroactively to past 12 months records",
      "Storage must comply with ISO 27001 & SOC 2 Type II",
    ],
    confidence: "100%",
    latency: "96ms",
  },
  {
    id: "guidance",
    label: "Branch Guidance",
    y: 217,
    title: "Dormant Account Reactivation SOP",
    response:
      "Execute physical customer verification at base branch, re-authenticate biometric KYC, and obtain Branch Manager dual-custody authorization prior to ledger unfreezing.",
    keyPoints: [
      "Requires in-person biometric re-authentication",
      "Dual-custody approval mandatory for balances > ₹50,000",
      "Transaction activity monitor active for 30 days post-unfreeze",
    ],
    confidence: "99.6%",
    latency: "110ms",
  },
  {
    id: "alerts",
    label: "Compliance Alerts",
    y: 281,
    title: "Statutory Broadcast & Notification",
    response:
      "Proactive automated alerts dispatched across branch zones for urgent circular amendments, regulatory deadline expirations, and statutory compliance gaps.",
    keyPoints: [
      "Sub-second multi-tier notification routing",
      "Automated acknowledgement tracking per branch",
      "Zero overlooked circular amendments guaranteed",
    ],
    confidence: "100%",
    latency: "84ms",
  },
  {
    id: "compliance",
    label: "Governance",
    y: 345,
    title: "Zonal Policy Synchronization",
    response:
      "Zero policy conflict detected. All 42 regional credit addendums are fully synchronized with Central Bank Master Directions with continuous cryptographic audit logging.",
    keyPoints: [
      "100% circular concordance across all regional offices",
      "Automated policy delta broadcast active across branches",
      "Immutable audit hash sealed on statutory ledger",
    ],
    confidence: "100%",
    latency: "134ms",
  },
];

export default function FeaturesHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeFeature = CORE_PILLARS[activeIdx];

  return (
    <section className="relative w-full overflow-hidden bg-gov-background text-gov-text flex flex-col justify-start pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-20 border-b border-gov-border selection:bg-gov-soft selection:text-gov-text">
      {/* Background Subtle Ambience & Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e4e9_1px,transparent_1px)] [background-size:24px_24px] opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[750px] w-[750px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.07),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* CENTERED HEADER (Properly Centered Description)              */}
        {/* ============================================================ */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 flex flex-col items-center">
          {/* Eyebrow Tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-gov-border bg-gov-soft/70 px-3 py-0.5 text-[10.5px] font-mono tracking-widest uppercase text-gov-accent backdrop-blur-xs shadow-2xs mb-2.5"
          >
            <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
            <span>Enterprise Intelligence</span>
          </motion.div>

          {/* Masked Headline */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.06,
                },
              },
            }}
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              letterSpacing: "-1.2px",
              color: "#17181a",
            }}
            className="text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.16] tracking-tight font-medium text-center"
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
                      duration: 0.7,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              >
                Powerful Features. Smarter Banking Operations.
              </motion.span>
            </span>
          </motion.h1>

          {/* Subtitle Description (Explicitly Centered) */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-2.5 text-[13.5px] sm:text-[15px] text-gov-secondary leading-relaxed max-w-xl mx-auto font-normal text-center"
          >
            From deterministic semantic search to automated policy diffing,
            Governix gives banking teams complete control over regulatory
            circulars, branch SOPs, and compliance governance.
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* CENTERED FLOW DIAGRAM: 6 Badges Dead-Centered in the Screen  */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[1200px] mx-auto"
        >
          {/* DESKTOP VIEW: 6 Badges Exact Center, Governix on Left, Response Card on Right */}
          <div className="hidden lg:block relative h-[380px] w-full">
            {/* 1) CENTER: The 6 Capability Badges (Dead Center of Screen at 50%) */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[170px] h-[370px] flex flex-col justify-between py-0.5 z-20">
              {CORE_PILLARS.map((pillar, idx) => {
                const isSelected = activeIdx === idx;

                return (
                  <motion.button
                    key={pillar.id}
                    onClick={() => setActiveIdx(idx)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full h-[38px] flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-white border-2 border-gov-accent text-gov-accent font-semibold shadow-[0_6px_20px_rgba(235,94,40,0.18)]"
                        : "bg-white hover:bg-gov-soft/40 border border-gov-accent/40 text-gov-text font-medium hover:border-gov-accent shadow-2xs"
                    }`}
                  >
                    <span className="text-[12.5px] tracking-tight">
                      {pillar.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* 2) LEFT CURVED CONNECTOR LINES (Bridges Governix on left into Center Badges) */}
            <svg
              className="absolute right-[calc(50%+85px)] top-0 w-[120px] h-[370px] pointer-events-none z-10"
              viewBox="0 0 120 370"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="leftLineGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#eb5e28" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#f3722c" stopOpacity="0.95" />
                </linearGradient>
              </defs>

              {/* Curves branching from left Governix (0, 185) into Center Badges (120, Y) */}
              {CORE_PILLARS.map((p, idx) => {
                const isSelected = activeIdx === idx;
                const pathD = `M 0 185 H 25 C 75 185, 75 ${p.y}, 120 ${p.y}`;

                return (
                  <path
                    key={`left-${p.id}`}
                    d={pathD}
                    stroke="url(#leftLineGrad)"
                    strokeWidth={isSelected ? "2.6" : "1.8"}
                    strokeOpacity={isSelected ? 1 : 0.65}
                    className="transition-all duration-300"
                  />
                );
              })}
            </svg>

            {/* 3) LEFT NODE: Governix Pill (Positioned to the Left of Left Curves) */}
            <div className="absolute right-[calc(50%+205px)] top-[163px] w-[138px] h-[44px] z-20">
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full flex items-center justify-center gap-2.5 px-4 rounded-full bg-white border border-gov-border shadow-xs"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white shadow-2xs shrink-0">
                  <Sparkles className="size-3.5" />
                </span>
                <span className="text-[14px] font-semibold text-gov-text font-sans tracking-tight">
                  Governix
                </span>
              </motion.div>
            </div>

            {/* 4) RIGHT CURVED CONNECTOR LINES (Bridges Center Badges to Grounded AI Response) */}
            <svg
              className="absolute left-[calc(50%+85px)] top-0 w-[110px] h-[370px] pointer-events-none z-10"
              viewBox="0 0 110 370"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="rightLineGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#f3722c" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#eb5e28" stopOpacity="0.85" />
                </linearGradient>

                <marker
                  id="govArrow"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 1.5 L 8 5 L 0 8.5 z"
                    fill="#eb5e28"
                    opacity="0.95"
                  />
                </marker>
              </defs>

              {/* Curves converging from Center Badges (0, Y) to (80, 185) */}
              {CORE_PILLARS.map((p, idx) => {
                const isSelected = activeIdx === idx;
                const pathD = `M 0 ${p.y} C 45 ${p.y}, 45 185, 80 185`;

                return (
                  <path
                    key={`right-${p.id}`}
                    d={pathD}
                    stroke="url(#rightLineGrad)"
                    strokeWidth={isSelected ? "2.6" : "1.8"}
                    strokeOpacity={isSelected ? 1 : 0.65}
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Arrow entering Response Card flush at (106, 185) */}
              <line
                x1="80"
                y1="185"
                x2="106"
                y2="185"
                stroke="url(#rightLineGrad)"
                strokeWidth="2.2"
                markerEnd="url(#govArrow)"
              />
            </svg>

            {/* 5) RIGHT PANEL: Grounded AI Response Card (Positioned to the Right of Right Curves) */}
            <div className="absolute left-[calc(50%+195px)] top-[15px] w-[390px] z-20">
              <motion.div
                layout
                className="w-full rounded-2xl bg-white border border-gov-border p-5 shadow-[0_14px_32px_rgba(0,0,0,0.05)] space-y-3.5 text-left"
              >
                {/* Header Telemetry */}
                <div className="flex items-center justify-between pb-2.5 border-b border-gov-border/70">
                  <div className="flex items-center gap-2">
                    <span className="flex size-6.5 items-center justify-center rounded-lg bg-gov-soft text-gov-accent">
                      <Sparkles className="size-3.5" />
                    </span>
                    <div>
                      <h4 className="text-[12.5px] font-semibold text-gov-text font-mono leading-tight">
                        Grounded AI Response
                      </h4>
                      <span className="text-[9.5px] text-gov-muted font-mono leading-tight">
                        Apex Banking Intelligence Engine
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[9.5px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{activeFeature.confidence} Grounded</span>
                  </div>
                </div>

                {/* Primary Response Box */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="p-3.5 rounded-xl bg-gov-soft/45 border border-gov-accent/25 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-gov-accent flex items-center gap-1.5">
                        <CheckCircle2 className="size-3 text-emerald-600" />
                        <span>{activeFeature.title}</span>
                      </span>
                      <span className="text-[9.5px] font-mono text-gov-muted font-medium">
                        {activeFeature.latency} latency
                      </span>
                    </div>

                    <p className="text-[12.5px] text-gov-text leading-relaxed font-normal">
                      {activeFeature.response}
                    </p>

                    {/* Key Executive Insights */}
                    <div className="pt-2 border-t border-gov-accent/15 space-y-1">
                      {activeFeature.keyPoints.map((pt, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-1.5 text-[11px] text-gov-secondary leading-snug"
                        >
                          <span className="size-1 rounded-full bg-gov-accent mt-1.5 shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>

          {/* MOBILE ADAPTIVE VIEW (< 1024px) */}
          <div className="block lg:hidden space-y-4 px-2">
            <div className="flex items-center justify-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gov-border shadow-xs">
                <span className="flex size-5.5 items-center justify-center rounded-full bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white">
                  <Sparkles className="size-3" />
                </span>
                <span className="text-[13px] font-semibold text-gov-text">
                  Governix Intelligence
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 justify-center">
              {CORE_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-[12px] border transition-all ${
                    activeIdx === idx
                      ? "bg-white border-2 border-gov-accent text-gov-accent font-semibold shadow-xs"
                      : "bg-white border-gov-accent/30 text-gov-secondary font-medium"
                  }`}
                >
                  {pillar.label}
                </button>
              ))}
            </div>

            {/* Mobile Grounded Response Card */}
            <div className="rounded-2xl bg-white border border-gov-border p-4 shadow-sm space-y-3 text-left">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-mono font-bold text-gov-accent">
                  {activeFeature.title}
                </span>
                <span className="text-[9.5px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {activeFeature.confidence} Grounded
                </span>
              </div>

              <p className="text-[12px] text-gov-text leading-relaxed">
                {activeFeature.response}
              </p>

              <div className="space-y-1">
                {activeFeature.keyPoints.map((pt, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-1.5 text-[10.5px] text-gov-secondary"
                  >
                    <span className="size-1 rounded-full bg-gov-accent mt-1.5 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
