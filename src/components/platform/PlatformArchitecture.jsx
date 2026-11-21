import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Cpu,
  FileCheck2,
  FileSearch,
  GitCompare,
  Layers,
  Search,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";

const ENGINES = [
  {
    id: "ingestion",
    name: "Document Intelligence Ingestion",
    acronym: "DII",
    headline: "Automated Circular & SOP Normalization",
    desc: "Ingests scanned PDFs, digital circulars, internal credit manuals, and CBS operational notes. Automatically reconstructs complex multi-column tables, extracts nested legal clauses, and indexes document hierarchies.",
    features: [
      "Table & Annexure Structural Extraction",
      "Automatic Circular Revision & Superseded Clause Detection",
      "Cross-Reference Linking Across Regulatory Bodies",
    ],
    interactiveMock: {
      type: "ingestion",
      fileName: "RBI_Circular_Housing_Finance_2026_Rev4.pdf",
      clausesParsed: "1,420 Clauses",
      ocrQuality: "99.98% Confidence",
      detectedAnnexures: "Annexure I, II & III Normalized",
    },
  },
  {
    id: "grounding",
    name: "Deterministic Grounding Kernel",
    acronym: "DGK",
    headline: "Zero-Hallucination Clause Attribution",
    desc: "Unlike generic LLMs that guess or fabricate policies, Governix binds every response to exact clauses and section numbers. If a clause does not exist in your verified bank repository, the system refrains from answering.",
    features: [
      "Strict Clause-Level Attribution (e.g., Section 4.2(b))",
      "Deterministic Mathematical Threshold Verifications",
      "Dual Verification Pass Before Answer Dispatch",
    ],
    interactiveMock: {
      type: "grounding",
      query: "What is the maximum LTV ratio for home loans exceeding ₹75 Lakhs?",
      matchedClause: "Section 4.2(b) · Loan-to-Value & Margin Limits",
      confidence: "100.0% Grounded Match",
      extractedRule: "Strict 75% LTV Cap with 25% verified equity margin",
    },
  },
  {
    id: "sentinel",
    name: "Continuous Regulatory Sentinel",
    acronym: "CRS",
    headline: "Real-Time Policy Delta & Revision Tracking",
    desc: "Monitors daily regulator updates from RBI, SEBI, and FEMA. Highlights policy deltas between historical and updated circulars, alerting compliance officers to emerging requirements before drift occurs.",
    features: [
      "Automated Circular Delta Diff Comparison",
      "Impact Assessment on Existing Credit Norms",
      "Instant Branch Notification Dispatches",
    ],
    interactiveMock: {
      type: "sentinel",
      activeRevision: "RBI Master Direction PSL Norms (Update 2026)",
      previousVersion: "Circular RBI/2023-24/118 (Superseded)",
      deltaDetected: "+15% Priority Sector target on renewable credit",
      riskStatus: "Compliance Action Required",
    },
  },
  {
    id: "copilot",
    name: "Frontline Banker Gateway",
    acronym: "FBG",
    headline: "Sub-140ms Branch & Credit Desk Retrieval",
    desc: "Brings instant answers directly to branch managers, tellers, and underwriters inside everyday banking workflows. Provides one-click clause citations, audit logging, and actionable procedure checklists.",
    features: [
      "Sub-140ms Natural Language Retrieval TAT",
      "One-Click Citation Copy for Loan Approval Files",
      "Role-Based Visibility Scoping for Branch vs HO Desks",
    ],
    interactiveMock: {
      type: "copilot",
      activeDesk: "Branch Credit Desk #0412",
      retrievalTAT: "128ms Response Time",
      auditRecord: "Immutable Log SHA-256 #0x77b4",
      userAction: "Direct Export to Credit Sanction Dossier",
    },
  },
];

export default function PlatformArchitecture() {
  const [activeEngine, setActiveEngine] = useState(ENGINES[1]); // Default to Deterministic Grounding

  return (
    <section className="relative overflow-hidden bg-gov-surface py-16 lg:py-24 border-t border-gov-border/60">
      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        
        {/* Header */}
        <div className="max-w-[760px] text-left">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase">
            <span className="size-1.5 rounded-full bg-gov-accent" />
            <span>Architecture & Engines</span>
          </div>

          <h2
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              letterSpacing: "-1.1px",
              color: "#17181a",
            }}
            className="mt-3.5 text-[30px] sm:text-[40px] lg:text-[46px] leading-[38px] sm:leading-[48px] lg:leading-[54px]"
          >
            Built Upon Four Proprietary{" "}
            <span className="text-gov-accent">Banking Intelligence Engines.</span>
          </h2>

          <p className="mt-4 font-sans text-[15px] sm:text-[16px] leading-relaxed text-gov-secondary max-w-[620px]">
            Engineered specifically for institutional banking tolerances where probabilistic AI guesses are unacceptable. Every component operates with deterministic precision.
          </p>
        </div>

        {/* Engine Selector Navigation (Clean, minimal pills) */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {ENGINES.map((engine) => {
            const isActive = activeEngine.id === engine.id;
            return (
              <button
                key={engine.id}
                type="button"
                onClick={() => setActiveEngine(engine)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? "border-gov-accent bg-gov-background shadow-xs ring-1 ring-gov-accent/20"
                    : "border-gov-border/80 bg-gov-background/50 hover:bg-gov-background hover:border-gov-border"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10.5px] font-bold text-gov-accent bg-gov-accent/10 px-2 py-0.5 rounded">
                    {engine.acronym}
                  </span>
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                </div>
                <b className="text-[13px] font-semibold text-gov-text block leading-snug">
                  {engine.name}
                </b>
              </button>
            );
          })}
        </div>

        {/* Engine Interactive Inspector Panel */}
        <div className="mt-6 rounded-2xl border border-gov-border bg-gov-background p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Engine Details & Capabilities */}
            <div className="lg:col-span-6 text-left space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] text-gov-accent font-semibold">
                <Cpu className="size-3.5" />
                <span>{activeEngine.acronym} KERNEL SUBSYSTEM</span>
              </div>

              <h3
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 500,
                  letterSpacing: "-0.5px",
                }}
                className="text-[22px] sm:text-[26px] text-gov-text leading-tight"
              >
                {activeEngine.headline}
              </h3>

              <p className="text-[14px] text-gov-secondary leading-relaxed">
                {activeEngine.desc}
              </p>

              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-mono uppercase text-gov-muted font-bold tracking-wider block">
                  Core Technical Capabilities
                </span>
                {activeEngine.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-[13px] text-gov-text">
                    <span className="size-1.5 rounded-full bg-gov-accent shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live Interactive Mock Console */}
            <div className="lg:col-span-6 rounded-xl border border-gov-border bg-gov-surface p-5 shadow-inner text-left font-mono text-[11.5px]">
              
              <div className="flex items-center justify-between pb-3 border-b border-gov-border/60 text-[10.5px] text-gov-muted">
                <div className="flex items-center gap-1.5">
                  <Terminal className="size-3.5 text-gov-accent" />
                  <span>LIVE SUBSYSTEM TELEMETRY</span>
                </div>
                <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  ONLINE
                </span>
              </div>

              <div className="py-4 space-y-3">
                {activeEngine.id === "ingestion" && (
                  <>
                    <div>
                      <span className="text-gov-muted text-[10px] block">ACTIVE INGESTION STREAM</span>
                      <b className="text-gov-text">{activeEngine.interactiveMock.fileName}</b>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div className="p-2 rounded bg-gov-soft/60 border border-gov-border/60">
                        <span className="text-gov-muted text-[10px] block">PARSED UNITS</span>
                        <b className="text-gov-text">{activeEngine.interactiveMock.clausesParsed}</b>
                      </div>
                      <div className="p-2 rounded bg-gov-soft/60 border border-gov-border/60">
                        <span className="text-gov-muted text-[10px] block">OCR ACCURACY</span>
                        <b className="text-emerald-700">{activeEngine.interactiveMock.ocrQuality}</b>
                      </div>
                    </div>
                    <div className="text-[10.5px] text-gov-secondary pt-1">
                      ✓ {activeEngine.interactiveMock.detectedAnnexures}
                    </div>
                  </>
                )}

                {activeEngine.id === "grounding" && (
                  <>
                    <div>
                      <span className="text-gov-muted text-[10px] block">USER INCOMING QUERY</span>
                      <p className="text-gov-text">"{activeEngine.interactiveMock.query}"</p>
                    </div>
                    <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-gov-text">
                      <span className="text-gov-accent text-[10px] font-bold block">CLAUSE ATTRIBUTION MATCHED</span>
                      <b>{activeEngine.interactiveMock.matchedClause}</b>
                    </div>
                    <div className="flex items-center justify-between text-[11px] pt-1">
                      <span className="text-gov-muted">GROUNDING SCORE:</span>
                      <b className="text-emerald-700">{activeEngine.interactiveMock.confidence}</b>
                    </div>
                  </>
                )}

                {activeEngine.id === "sentinel" && (
                  <>
                    <div>
                      <span className="text-gov-muted text-[10px] block">ACTIVE REVISION MONITORED</span>
                      <b className="text-gov-text">{activeEngine.interactiveMock.activeRevision}</b>
                    </div>
                    <div className="p-2 rounded bg-gov-soft/60 border border-gov-border/60">
                      <span className="text-gov-muted text-[10px] block">SUPERSEDES PREVIOUS CIRCULAR</span>
                      <span className="text-gov-secondary">{activeEngine.interactiveMock.previousVersion}</span>
                    </div>
                    <div className="p-2 rounded bg-red-500/10 border border-red-500/20 text-red-700">
                      <span className="text-[10px] font-bold block">DELTA CHANGE DETECTED</span>
                      <span>{activeEngine.interactiveMock.deltaDetected}</span>
                    </div>
                  </>
                )}

                {activeEngine.id === "copilot" && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-gov-muted text-[10px]">CONNECTED CLIENT:</span>
                      <b className="text-gov-text">{activeEngine.interactiveMock.activeDesk}</b>
                    </div>
                    <div className="p-2.5 rounded bg-gov-soft/60 border border-gov-border/60 flex items-center justify-between">
                      <span className="text-gov-muted text-[10.5px]">RETRIEVAL SPEED:</span>
                      <b className="text-emerald-700 text-[12px]">{activeEngine.interactiveMock.retrievalTAT}</b>
                    </div>
                    <div>
                      <span className="text-gov-muted text-[10px] block">CRYPTOGRAPHIC AUDIT ID:</span>
                      <span className="text-gov-text">{activeEngine.interactiveMock.auditRecord}</span>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-2.5 border-t border-gov-border/60 flex items-center justify-between text-[10.5px] text-gov-muted">
                <span>Deterministic Zero-Hallucination Pipeline</span>
                <span className="text-gov-accent">Status: Active</span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
