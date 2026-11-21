import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Lock,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { motion } from "motion/react";

// The 4 core modern banking topics requested by user
const modernBankingCards = [
  {
    num: "01",
    tag: "SCALABILITY",
    badge: "Enterprise Scale",
    title: "High-concurrency distributed retrieval across national branch networks.",
    desc: "Governix scales elastically across multi-region banking clusters. Sub-second clause discovery for 50,000+ concurrent banking desks with zero latency penalty even during peak quarter-end audits.",
    icon: TrendingUp,
    stats: [
      { label: "Query Latency", value: "<18ms" },
      { label: "Concurrent Desks", value: "50,000+" },
      { label: "Cluster SLA", value: "99.999%" },
    ],
    clusters: [
      { name: "North Zone", count: "380 Branches", latency: "12ms" },
      { name: "West Zone", count: "420 Branches", latency: "14ms" },
      { name: "South Zone", count: "360 Branches", latency: "11ms" },
      { name: "East Zone", count: "260 Branches", latency: "15ms" },
    ],
  },
  {
    num: "02",
    tag: "ADAPTABILITY",
    badge: "Core Agnostic",
    title: "Seamless integration with existing core banking platforms.",
    desc: "Plugs directly into Finacle, BaNCS, Flexcube, and Active Directory without disruption. Modular connectors adapt to your existing branch hierarchy and departmental workflows with zero rip-and-replace.",
    icon: Cpu,
    stats: [
      { label: "Onboarding Time", value: "<48 Hours" },
      { label: "Supported APIs", value: "40+ Core" },
      { label: "Workflow Match", value: "100%" },
    ],
    connectors: [
      { name: "Finacle Core Banking", status: "Live Synced", type: "CBS Integration" },
      { name: "TCS BaNCS Engine", status: "Active Stream", type: "Direct Pipeline" },
      { name: "LDAP / SSO Gateway", status: "Role Verified", type: "RBAC Clearance" },
      { name: "Institutional CIF Stores", status: "Air-Gapped", type: "Secure Vault" },
    ],
  },
  {
    num: "03",
    tag: "CENTRALIZED INFRASTRUCTURE",
    badge: "Single Source of Truth",
    title: "Unified sovereign repository eliminating document silos.",
    desc: "Consolidates circulars, Master Directions, SOPs, and departmental manuals into a single authoritative knowledge core. Eliminates conflicting local revisions with complete cryptographic audit lineage.",
    stats: [
      { label: "Branch Parity", value: "100%" },
      { label: "Audit Readiness", value: "Instant" },
      { label: "Deployment", value: "On-Prem / VPC" },
    ],
    vaultHighlights: [
      { title: "Unified Regulatory Corpus", desc: "RBI Master Directions, statutory notifications, and circulars" },
      { title: "Standard Operating Procedures", desc: "Credit underwriting, KYC due diligence, and retail locker norms" },
      { title: "Cryptographic Audit Lineage", desc: "Tamper-evident version history verified against institutional keys" },
    ],
  },
  {
    num: "04",
    tag: "EVOLVING BANKING NEEDS",
    badge: "Dynamic Compliance",
    title: "Future-proof platform adapting dynamically to regulatory shifts.",
    desc: "Built to adapt dynamically as statutory regulations shift. Automated ingestion of new RBI circulars, statutory policy diffs, and DPDP mandates with real-time branch-wide dissemination.",
    stats: [
      { label: "Ingestion Velocity", value: "<60 Sec" },
      { label: "Regulatory Scope", value: "RBI & DPDP" },
      { label: "Branch Alert", value: "Real-Time" },
    ],
    liveStream: [
      {
        type: "incoming",
        title: "RBI Circular — KYC & Beneficial Ownership Update",
        action: "Parsed & Diffed across 1,420 branches instantly",
        status: "Active Policy",
      },
      {
        type: "archived",
        title: "Superseded Circular Ref: 2024/112",
        action: "Archived with immutable timestamp & version diff",
        status: "Superseded",
      },
    ],
  },
];

function WhySection() {
  return (
    <section id="why" className="why-section !py-16 md:!py-24 bg-gov-background border-t border-gov-border">
      <div className="why-inner max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Section Heading: Built for Modern Banking */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionIntro
              eyebrow="BUILT FOR MODERN BANKING"
              title="Built for Modern Banking"
              description="Communicate scalability, adaptability, centralized infrastructure, and support for evolving banking needs across institutions of any scale."
            />
          </motion.div>

          {/* Theme-aligned Sovereign Core Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gov-surface border border-gov-border shadow-xs text-[11px] font-semibold text-gov-secondary shrink-0"
          >
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Sovereign Banking Architecture</span>
            <span className="text-gov-border">·</span>
            <span className="text-gov-accent font-mono font-medium">100% Governed</span>
          </motion.div>
        </div>

        {/* 2x2 Grid of 4 Rich Theme-Aligned Architecture Cards (No Tab Filters) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 01: Scalability */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="p-7 sm:p-8 rounded-3xl bg-gov-surface border border-gov-border hover:border-gov-accent/30 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="size-9 rounded-xl bg-gov-soft text-gov-accent flex items-center justify-center font-mono font-bold text-sm border border-gov-accent/20">
                    {modernBankingCards[0].num}
                  </span>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
                    {modernBankingCards[0].tag}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-gov-secondary px-2.5 py-1 rounded-full bg-gov-background border border-gov-border">
                  {modernBankingCards[0].badge}
                </span>
              </div>

              <h3 className="text-[20px] sm:text-[22px] font-semibold text-gov-text leading-tight mb-2.5">
                {modernBankingCards[0].title}
              </h3>
              <p className="text-[13px] text-gov-secondary leading-relaxed mb-6">
                {modernBankingCards[0].desc}
              </p>

              {/* Visual Component: Multi-Zone Regional Banking Nodes */}
              <div className="p-4 rounded-2xl bg-gov-background border border-gov-border space-y-3 mb-6">
                <div className="flex items-center justify-between text-[11px] font-mono text-gov-secondary pb-2 border-b border-gov-border/60">
                  <span className="flex items-center gap-1.5 font-semibold text-gov-text">
                    <Server className="size-3.5 text-gov-accent" />
                    Distributed Cluster Nodes
                  </span>
                  <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px]">
                    All Zones Active
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {modernBankingCards[0].clusters.map((cluster) => (
                    <div
                      key={cluster.name}
                      className="p-2.5 rounded-xl bg-gov-surface border border-gov-border/70 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono text-emerald-600 mb-0.5">
                        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>{cluster.latency}</span>
                      </div>
                      <b className="text-[11.5px] text-gov-text font-semibold">{cluster.name}</b>
                      <small className="text-[10px] text-gov-muted">{cluster.count}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* KPI Stats Row */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gov-border">
              {modernBankingCards[0].stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[16px] font-bold font-mono text-gov-text">{s.value}</div>
                  <div className="text-[9.5px] font-medium text-gov-muted uppercase mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 02: Adaptability */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="p-7 sm:p-8 rounded-3xl bg-gov-surface border border-gov-border hover:border-gov-accent/30 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="size-9 rounded-xl bg-gov-soft text-gov-accent flex items-center justify-center font-mono font-bold text-sm border border-gov-accent/20">
                    {modernBankingCards[1].num}
                  </span>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
                    {modernBankingCards[1].tag}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-gov-secondary px-2.5 py-1 rounded-full bg-gov-background border border-gov-border">
                  {modernBankingCards[1].badge}
                </span>
              </div>

              <h3 className="text-[20px] sm:text-[22px] font-semibold text-gov-text leading-tight mb-2.5">
                {modernBankingCards[1].title}
              </h3>
              <p className="text-[13px] text-gov-secondary leading-relaxed mb-6">
                {modernBankingCards[1].desc}
              </p>

              {/* Visual Component: Core Banking Connectors */}
              <div className="p-4 rounded-2xl bg-gov-background border border-gov-border space-y-2 mb-6">
                <div className="flex items-center justify-between text-[11px] font-mono text-gov-secondary pb-2 border-b border-gov-border/60">
                  <span className="flex items-center gap-1.5 font-semibold text-gov-text">
                    <Workflow className="size-3.5 text-gov-accent" />
                    Core Platform Connectors
                  </span>
                  <span className="text-gov-accent font-mono text-[10px] font-semibold">
                    Zero Rip & Replace
                  </span>
                </div>

                <div className="space-y-1.5">
                  {modernBankingCards[1].connectors.map((conn) => (
                    <div
                      key={conn.name}
                      className="p-2 px-3 rounded-xl bg-gov-surface border border-gov-border/70 flex items-center justify-between text-[11px]"
                    >
                      <span className="font-semibold text-gov-text flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                        {conn.name}
                      </span>
                      <div className="flex items-center gap-2 text-[10px] font-mono">
                        <span className="text-gov-muted hidden sm:inline">{conn.type}</span>
                        <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-medium border border-emerald-200">
                          {conn.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* KPI Stats Row */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gov-border">
              {modernBankingCards[1].stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[16px] font-bold font-mono text-gov-text">{s.value}</div>
                  <div className="text-[9.5px] font-medium text-gov-muted uppercase mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 03: Centralized Infrastructure */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="p-7 sm:p-8 rounded-3xl bg-gov-surface border border-gov-border hover:border-gov-accent/30 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="size-9 rounded-xl bg-gov-soft text-gov-accent flex items-center justify-center font-mono font-bold text-sm border border-gov-accent/20">
                    {modernBankingCards[2].num}
                  </span>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
                    {modernBankingCards[2].tag}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-gov-secondary px-2.5 py-1 rounded-full bg-gov-background border border-gov-border">
                  {modernBankingCards[2].badge}
                </span>
              </div>

              <h3 className="text-[20px] sm:text-[22px] font-semibold text-gov-text leading-tight mb-2.5">
                {modernBankingCards[2].title}
              </h3>
              <p className="text-[13px] text-gov-secondary leading-relaxed mb-6">
                {modernBankingCards[2].desc}
              </p>

              {/* Visual Component: Centralized Sovereign Knowledge Core */}
              <div className="p-4 rounded-2xl bg-gov-background border border-gov-border space-y-2 mb-6">
                <div className="flex items-center justify-between text-[11px] font-mono text-gov-secondary pb-2 border-b border-gov-border/60">
                  <span className="flex items-center gap-1.5 font-semibold text-gov-text">
                    <Database className="size-3.5 text-gov-accent" />
                    Sovereign Knowledge Vault
                  </span>
                  <span className="text-gov-accent font-semibold text-[10px]">
                    248 Governed Docs
                  </span>
                </div>

                <div className="space-y-1.5">
                  {modernBankingCards[2].vaultHighlights.map((item) => (
                    <div
                      key={item.title}
                      className="p-2.5 rounded-xl bg-gov-surface border border-gov-border/70 text-[11px]"
                    >
                      <div className="flex items-center gap-2 font-semibold text-gov-text">
                        <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-[10px] text-gov-muted pl-5 mt-0.5 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* KPI Stats Row */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gov-border">
              {modernBankingCards[2].stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[16px] font-bold font-mono text-gov-text">{s.value}</div>
                  <div className="text-[9.5px] font-medium text-gov-muted uppercase mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 04: Evolving Banking Needs */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="p-7 sm:p-8 rounded-3xl bg-gov-surface border border-gov-border hover:border-gov-accent/30 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="size-9 rounded-xl bg-gov-soft text-gov-accent flex items-center justify-center font-mono font-bold text-sm border border-gov-accent/20">
                    {modernBankingCards[3].num}
                  </span>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
                    {modernBankingCards[3].tag}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-gov-secondary px-2.5 py-1 rounded-full bg-gov-background border border-gov-border">
                  {modernBankingCards[3].badge}
                </span>
              </div>

              <h3 className="text-[20px] sm:text-[22px] font-semibold text-gov-text leading-tight mb-2.5">
                {modernBankingCards[3].title}
              </h3>
              <p className="text-[13px] text-gov-secondary leading-relaxed mb-6">
                {modernBankingCards[3].desc}
              </p>

              {/* Visual Component: Real-Time Regulatory Lifecycle Stream */}
              <div className="p-4 rounded-2xl bg-gov-background border border-gov-border space-y-2 mb-6">
                <div className="flex items-center justify-between text-[11px] font-mono text-gov-secondary pb-2 border-b border-gov-border/60">
                  <span className="flex items-center gap-1.5 font-semibold text-gov-text">
                    <RefreshCw className="size-3.5 text-gov-accent" />
                    Automated Ingestion Stream
                  </span>
                  <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-medium border border-emerald-200 text-[10px]">
                    Real-Time Alert
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="p-2.5 rounded-xl bg-gov-surface border border-emerald-200/80 text-[11px]">
                    <div className="flex items-center justify-between font-semibold text-gov-text">
                      <span className="flex items-center gap-1.5 text-emerald-700">
                        <span className="size-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                        {modernBankingCards[3].liveStream[0].title}
                      </span>
                      <span className="text-[9.5px] font-mono text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                        {modernBankingCards[3].liveStream[0].status}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-gov-secondary mt-1 leading-snug">
                      {modernBankingCards[3].liveStream[0].action}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-gov-surface border border-gov-border/70 text-[11px]">
                    <div className="flex items-center justify-between font-semibold text-gov-text">
                      <span className="text-gov-muted">
                        {modernBankingCards[3].liveStream[1].title}
                      </span>
                      <span className="text-[9.5px] font-mono text-gov-muted bg-gov-background px-1.5 py-0.5 rounded border border-gov-border">
                        {modernBankingCards[3].liveStream[1].status}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-gov-muted mt-1 leading-snug">
                      {modernBankingCards[3].liveStream[1].action}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* KPI Stats Row */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gov-border">
              {modernBankingCards[3].stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[16px] font-bold font-mono text-gov-text">{s.value}</div>
                  <div className="text-[9.5px] font-medium text-gov-muted uppercase mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default WhySection;
