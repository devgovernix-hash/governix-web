import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  ShieldCheck,
  Zap,
  Search,
  CheckCircle2,
  ArrowRight,
  GitBranch,
  BookOpen,
  Lock,
  Workflow,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const PILLARS = [
  {
    id: "information",
    number: "01",
    title: "Banking Information Intelligence",
    tagline: "Unify fragmented institutional knowledge into verified answers",
    icon: Search,
    summary:
      "Eliminate information silos across retail, corporate, treasury, and compliance divisions with unified semantic indexing.",
    highlights: [
      "Sub-second neural semantic retrieval across millions of circular pages",
      "Multi-entity scoping for headquarters, regional offices, and branches",
      "Hallucination-free answers strictly bounded by official bank repositories",
      "Cross-department policy cross-referencing and contextual discovery",
    ],
    architecture: {
      headline: "Semantic Knowledge Graph Architecture",
      items: [
        { label: "Data Ingestion", val: "PDF, DOCX, Core Banking APIs & Portals" },
        { label: "Embedding Engine", val: "Banking-domain fine-tuned vector model" },
        { label: "Query Answering", val: "Deterministic clause extraction with 100% citations" },
      ],
      sampleQuery: "What are the updated sanction limits for retail clean overdraft facilities?",
      sampleAnswer:
        "Clean overdraft limits for prime retail savings accounts are restricted to ₹2.00 Lakhs subject to minimum 6-month vintage and average quarterly balance of ₹50,000.",
    },
  },
  {
    id: "documentation",
    number: "02",
    title: "Intelligent Banking Documentation",
    tagline: "Automated clause parsing, circular diffing & version lifecycle",
    icon: FileText,
    summary:
      "Transform unwieldy PDFs and manuals into modular, clause-level records with automated amendment detection and lifecycle management.",
    highlights: [
      "Granular clause-level segmentation with exact paragraph coordinates",
      "Visual circular diffing showing exact regulatory changes over time",
      "Automatic archival and superseding of outdated circular directives",
      "Centralized policy library with role-based document access controls",
    ],
    architecture: {
      headline: "Automated Policy Lifecycle Engine",
      items: [
        { label: "Parser Accuracy", val: "99.95% structure preservation" },
        { label: "Version History", val: "Immutable ledger of every circular revision" },
        { label: "Clause Attribution", val: "Direct deep-linking to original bank notices" },
      ],
      sampleQuery: "Identify differences between 2025 and 2026 locker allotment guidelines.",
      sampleAnswer:
        "Clause 7.1 amended: Stamped agreement format revised; mandatory nomination verification timeframe reduced from 30 to 15 business days.",
    },
  },
  {
    id: "compliance",
    number: "03",
    title: "Continuous Regulatory Compliance",
    tagline: "Synchronize with RBI & statutory norms with zero compliance drift",
    icon: ShieldCheck,
    summary:
      "Stay audit-ready 365 days a year with real-time regulatory ingestion, compliance verification, and immutable inspection logs.",
    highlights: [
      "Immediate ingestion and parsing of RBI Master Directions & updates",
      "Continuous gap analysis between central directives and internal credit SOPs",
      "Audit trail generation for statutory inspectors, internal auditors, and risk heads",
      "Zero compliance drift guaranteed through deterministic boundary enforcement",
    ],
    architecture: {
      headline: "Statutory Adherence & Audit Infrastructure",
      items: [
        { label: "Central Bank Sync", val: "Continuous monitor of RBI / Regulator releases" },
        { label: "Audit Preparedness", val: "One-click export of citation & reasoning trails" },
        { label: "Risk Classification", val: "Automated flagging of high-impact regulatory changes" },
      ],
      sampleQuery: "Verify conformity with PSL Priority Sector norms for agri-infrastructure loans.",
      sampleAnswer:
        "Direct agriculture infrastructure projects eligible up to ₹100 Crore per borrower from the banking system; fully aligned with Priority Sector Lending Master Direction 2026.",
    },
  },
  {
    id: "operations",
    number: "04",
    title: "Operational Process Automation",
    tagline: "Accelerate branch workflows, credit underwriting & teller execution",
    icon: Zap,
    summary:
      "Provide branch staff, credit analysts, and operations teams with real-time procedural guidance to settle transactions and claims rapidly.",
    highlights: [
      "Interactive SOP navigation for complex teller and branch operations",
      "Instant underwriting checklist generation based on specific loan parameters",
      "65% reduction in escalations from branch staff to regional compliance desks",
      "Reduced onboarding and training turnaround for new bank personnel",
    ],
    architecture: {
      headline: "Frontline Operational Copilot",
      items: [
        { label: "Escalation Deflection", val: "65% of queries resolved at branch tier" },
        { label: "Underwriting Assist", val: "Real-time eligibility & clause lookup" },
        { label: "Response Time", val: "Under 1.5 seconds per operational query" },
      ],
      sampleQuery: "What is the procedure for joint account closure on single party request?",
      sampleAnswer:
        "Operating mandate 'Either or Survivor' permits survivor operation post-death only; closure during lifetime requires consent and signatures of both joint holders as per Section 3.4.",
    },
  },
];

export default function SolutionsPillars() {
  const [selectedPillar, setSelectedPillar] = useState(0);
  const active = PILLARS[selectedPillar];

  return (
    <section id="solutions-pillars" className="py-20 bg-white border-y border-gov-border">
      <div className="mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase">
            <span className="size-1.5 rounded-full bg-gov-accent" />
            <span>Core Pillars</span>
          </div>
          <h2
            style={{ fontFamily: "Sora, sans-serif" }}
            className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-gov-text"
          >
            How Governix Simplifies Banking Operations
          </h2>
          <p className="mt-3 text-[15px] text-gov-secondary leading-relaxed">
            From fragmented regulatory circulars to daily branch execution, explore how Governix delivers
            grounded intelligence across every core dimension of modern banking.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 border-b border-gov-border pb-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isSelected = selectedPillar === idx;
            return (
              <button
                key={pillar.id}
                onClick={() => setSelectedPillar(idx)}
                className={`p-4 rounded-xl text-left transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? "bg-gov-background border-gov-accent/60 shadow-xs ring-1 ring-gov-accent/20"
                    : "bg-white border-transparent hover:bg-gov-background/50 hover:border-gov-border"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isSelected ? "text-gov-accent" : "text-gov-muted"
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <Icon
                    className={`size-4.5 ${
                      isSelected ? "text-gov-accent" : "text-gov-muted"
                    }`}
                  />
                </div>
                <h3 className="mt-2 text-[14px] font-semibold text-gov-text">
                  {pillar.title.split(" ")[0]} {pillar.title.split(" ")[1]}
                </h3>
                <p className="text-[11.5px] text-gov-secondary line-clamp-1 mt-0.5">
                  {pillar.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left 6 cols: Description & Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="font-mono text-xs font-semibold text-gov-accent uppercase tracking-wider">
                  Pillar {active.number} · Comprehensive Capability
                </span>
                <h3
                  style={{ fontFamily: "Sora, sans-serif" }}
                  className="mt-2 text-2xl sm:text-3xl font-semibold text-gov-text"
                >
                  {active.title}
                </h3>
                <p className="mt-3 text-[15px] text-gov-secondary leading-relaxed">
                  {active.summary}
                </p>
              </div>

              {/* Highlights Checkmarks */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gov-text">
                  Key Institutional Advantages
                </h4>
                <div className="space-y-2.5">
                  {active.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="size-4.5 text-gov-accent shrink-0 mt-0.5" />
                      <span className="text-[13.5px] text-gov-secondary">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-gov-accent hover:underline"
                >
                  Schedule an in-depth walkthrough of this solution
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Right 6 cols: Live Architecture & Query Demonstration */}
            <div className="lg:col-span-6 rounded-2xl border border-gov-border bg-gov-background p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-gov-border">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-gov-accent" />
                  <span className="text-xs font-semibold text-gov-text font-mono uppercase tracking-wide">
                    {active.architecture.headline}
                  </span>
                </div>
                <span className="text-[10.5px] font-mono text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded">
                  Validated Architecture
                </span>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {active.architecture.items.map((spec, i) => (
                  <div key={i} className="bg-white p-3 rounded-xl border border-gov-border">
                    <span className="text-[10px] font-mono uppercase text-gov-muted block">
                      {spec.label}
                    </span>
                    <span className="text-[12px] font-semibold text-gov-text block mt-1 leading-snug">
                      {spec.val}
                    </span>
                  </div>
                ))}
              </div>

              {/* Real Banking Query Simulation */}
              <div className="rounded-xl border border-gov-border bg-white p-4 space-y-3 shadow-xs">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-gov-accent block mb-1">
                    Sample Banking Query
                  </span>
                  <p className="text-[13px] font-medium text-gov-text italic">
                    "{active.architecture.sampleQuery}"
                  </p>
                </div>

                <div className="pt-2 border-t border-gov-border">
                  <span className="text-[10px] font-mono font-bold uppercase text-emerald-700 block mb-1">
                    Grounded Institutional Output
                  </span>
                  <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                    {active.architecture.sampleAnswer}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
