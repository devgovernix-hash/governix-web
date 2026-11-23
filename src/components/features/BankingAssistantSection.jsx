import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageSquareQuote,
  Cpu,
  BookOpenCheck,
  ShieldCheck,
  FileSearch,
  FileText,
  CheckCircle2,
  BookmarkCheck,
  Check,
} from "lucide-react";

// Content Group 1: Conversational Intelligence (First 3 features)
const CONVERSATIONAL_FEATURES = [
  {
    id: "natural-language",
    title: "Natural-language questions",
    description:
      "Ask complex regulatory circular queries and operational workflows in plain, conversational English without rigid search syntax.",
    icon: MessageSquareQuote,
    mockupData: {
      query:
        "What is the mandatory Video KYC document retention period and audit log requirement under latest RBI direction?",
      tag: "RBI Master Direction · Video KYC",
      loadingText: "Scanning circulars and verifying clause groundings...",
      response:
        "Under RBI/2024-25/Dir-88 (Clause 14.8), all Video KYC audio-visual recordings and cryptographic audit logs must be preserved for a mandatory minimum of 10 years in tamper-evident storage with verified timestamps.",
      citation: "RBI/2024-25/Dir-88 · Clause 14.8 (Page 48)",
      confidence: "100% Grounded",
    },
  },
  {
    id: "context-aware",
    title: "Context-aware responses",
    description:
      "Understands multi-turn operational dialogue, branch hierarchy, domestic vs foreign branch contexts, and preceding circular revisions.",
    icon: Cpu,
    mockupData: {
      query:
        "Does this customer require Enhanced Due Diligence (EDD) if their controlling equity is 12% in an NBFC?",
      tag: "AML / Beneficial Ownership Context",
      loadingText: "Evaluating branch tier, entity taxonomy, and multi-turn context...",
      response:
        "Yes. Following the amended 10% beneficial ownership threshold, any controlling interest exceeding 10% in non-banking financial entities automatically triggers Level-2 Enhanced Due Diligence.",
      citation: "Master Direction KYC · Clause 11.b (Page 32)",
      confidence: "100% Grounded",
    },
  },
  {
    id: "policy-understanding",
    title: "Banking policy understanding",
    description:
      "Built-in comprehension of regulatory frameworks, credit risk guidelines, PSL quotas, and institutional bank SOPs with zero confusion.",
    icon: BookOpenCheck,
    mockupData: {
      query:
        "What are the PSL statutory sub-targets for small & marginal farmers applicable to domestic commercial branches?",
      tag: "Credit Risk & Priority Sector Lending",
      loadingText: "Cross-referencing ANBC parameters and quota directives...",
      response:
        "The mandatory sub-target is strictly 10.0% of Adjusted Net Bank Credit (ANBC) or CEOBE, whichever is higher, applicable uniformly across all domestic commercial branches.",
      citation: "PSL Master Directions · Section 7.1 (Page 19)",
      confidence: "100% Grounded",
    },
  },
];

// Content Group 2: Grounding & Verification (Second 3 features)
const GROUNDING_FEATURES = [
  {
    id: "document-grounded",
    title: "Document-grounded answers",
    description:
      "Deterministic answers locked strictly to approved banking repositories—eliminating hallucinations, speculative answers, and outdated practices.",
    icon: ShieldCheck,
    mockupData: {
      tag: "Approved Repository · RBI Master Directions",
      title: "Statutory Grounding Verification",
      loadingText: "Verifying response against approved banking repositories...",
      quote:
        "The beneficial ownership threshold is strictly enforced at 10% across scheduled commercial entities, verified with zero hallucination against official central bank gazettes.",
      citation: "RBI/2024-25/Dir-88.pdf",
      confidence: "100% Grounded · Zero Drift",
    },
  },
  {
    id: "page-level-citations",
    title: "Page-level citations",
    description:
      "Every single figure and sentence is anchored to exact circular numbers, paragraph citations, section references, and verified page numbers.",
    icon: FileSearch,
    mockupData: {
      tag: "Exact Source Anchor · Page & Para",
      title: "Page-Level Citation Inspector",
      loadingText: "Anchoring response to exact page coordinates and clause lines...",
      quote:
        "Para 14.8: Scheduled commercial banks and NBFCs shall maintain audio-visual recordings and tamper-evident audit trails for customer onboarding for a mandatory minimum of 10 years.",
      citation: "RBI/2024-25/Dir-88.pdf · Page 48 (Lines 14–22)",
      confidence: "Page-Level Citation Verified",
    },
  },
  {
    id: "information-summaries",
    title: "Relevant information summaries",
    description:
      "Synthesizes exhaustive 80+ page regulatory circulars into concise, executive-ready operational action points and compliance checklists.",
    icon: FileText,
    mockupData: {
      tag: "Executive Summary · 80-Page Circular",
      title: "Regulatory Action Checklist",
      loadingText: "Distilling 80-page directive into key operational action items...",
      summaryItems: [
        "10-Year Retention: Mandatory audio-visual preservation with SHA-256 cryptographic logging.",
        "Beneficial Ownership: Controlling equity threshold tightened from 25% down to 10%.",
        "Uniform Enforcement: Full statutory compliance across all commercial branches with zero drift.",
      ],
      citation: "RBI/2024-25/Dir-88 Executive Brief",
      confidence: "Audit-Ready Summary",
    },
  },
];

export default function BankingAssistantSection() {
  const [activeConvIndex, setActiveConvIndex] = useState(0);
  const [isConvLoading, setIsConvLoading] = useState(false);

  const [activeGroundIndex, setActiveGroundIndex] = useState(0);
  const [isGroundLoading, setIsGroundLoading] = useState(false);

  const handleSelectConv = (index) => {
    if (index === activeConvIndex && !isConvLoading) return;
    setActiveConvIndex(index);
    setIsConvLoading(true);
    setTimeout(() => {
      setIsConvLoading(false);
    }, 550);
  };

  const handleSelectGround = (index) => {
    if (index === activeGroundIndex && !isGroundLoading) return;
    setActiveGroundIndex(index);
    setIsGroundLoading(true);
    setTimeout(() => {
      setIsGroundLoading(false);
    }, 550);
  };

  const activeConv = CONVERSATIONAL_FEATURES[activeConvIndex];
  const activeGround = GROUNDING_FEATURES[activeGroundIndex];

  return (
    <section
      id="ai-banking-assistant"
      className="relative py-14 lg:py-20 bg-white border-t border-gov-border/60 overflow-hidden"
    >
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==============================================================
            SECTION HEADER: AI-Powered Banking Assistant
            ============================================================== */}
        <div className="text-center max-w-[760px] mx-auto mb-12 lg:mb-16 space-y-3.5">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[clamp(26px,3.2vw,38px)] font-semibold text-gov-text tracking-tight font-sans"
          >
            AI-Powered Banking Assistant
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[13.5px] sm:text-[14.5px] text-gov-secondary leading-relaxed font-normal"
          >
            Built for banking compliance teams and branch managers—transforming
            complex regulatory directives into instant, grounded answers with
            page-level verifiable citations.
          </motion.p>
        </div>

        <div className="space-y-14 lg:space-y-20">
          {/* ==============================================================
              ROW 1: CONVERSATIONAL BANKING INTELLIGENCE
              Left: Visual Mockup (AI Assistant Chat)
              Right: 3 Features List (Natural-language, Context-aware, Policy understanding)
              ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT COLUMN: Visual Canvas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="rounded-2xl bg-gradient-to-br from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/80 p-5 sm:p-6 select-none shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                {/* Mockup Card */}
                <div className="bg-white rounded-xl border border-gov-border p-4 sm:p-5 shadow-xs space-y-3.5">
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-gov-border/60 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[12.5px] font-sans font-semibold text-gov-text">
                        Governix Copilot
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-gov-muted truncate max-w-[200px]">
                      {activeConv.mockupData.tag}
                    </span>
                  </div>

                  {/* User Query Bubble */}
                  <div className="rounded-lg bg-gov-soft/60 border border-gov-border/70 p-3 text-left">
                    <p className="text-[12.5px] font-sans text-gov-text font-medium leading-snug">
                      "{activeConv.mockupData.query}"
                    </p>
                  </div>

                  {/* Assistant Answer Box with Loading & Arrival Animation */}
                  <div className="min-h-[120px] rounded-lg bg-white border border-gov-border/70 p-3.5 space-y-2.5 relative overflow-hidden flex flex-col justify-between text-left">
                    <AnimatePresence mode="wait">
                      {isConvLoading ? (
                        /* LOADING STATE */
                        <motion.div
                          key="conv-loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="h-full flex flex-col justify-center items-center py-5 space-y-2"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-gov-accent animate-bounce" />
                            <span className="size-1.5 rounded-full bg-gov-accent animate-bounce [animation-delay:0.15s]" />
                            <span className="size-1.5 rounded-full bg-gov-accent animate-bounce [animation-delay:0.3s]" />
                            <span className="text-[11px] font-mono text-gov-accent font-medium ml-1.5">
                              Analyzing policy circulars...
                            </span>
                          </div>
                          <p className="text-[10.5px] font-mono text-gov-muted text-center">
                            {activeConv.mockupData.loadingText}
                          </p>
                        </motion.div>
                      ) : (
                        /* ARRIVAL ANIMATION */
                        <motion.div
                          key="conv-answer"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="space-y-2.5"
                        >
                          <p className="text-[12.5px] text-gov-text leading-relaxed font-sans">
                            {activeConv.mockupData.response}
                          </p>

                          <div className="pt-2 border-t border-gov-border/60 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-gov-secondary flex items-center gap-1">
                              <BookmarkCheck className="size-3 text-gov-accent" />
                              <span>{activeConv.mockupData.citation}</span>
                            </span>
                            <span className="text-emerald-700 font-semibold flex items-center gap-1">
                              <CheckCircle2 className="size-3 text-emerald-600" />
                              {activeConv.mockupData.confidence}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: 3 Clean Feature Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 space-y-3.5"
            >
              {CONVERSATIONAL_FEATURES.map((item, index) => {
                const IconComponent = item.icon;
                const isActive = activeConvIndex === index;

                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelectConv(index)}
                    className={`cursor-pointer rounded-xl p-4 sm:p-4.5 transition-all duration-200 text-left border ${
                      isActive
                        ? "bg-white border-gov-accent shadow-xs ring-1 ring-gov-accent/20"
                        : "bg-white/80 hover:bg-white border-gov-border hover:border-gov-border/90"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`size-9 rounded-lg shrink-0 flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-gov-accent text-white shadow-sm"
                            : "bg-gov-soft text-gov-secondary border border-gov-border"
                        }`}
                      >
                        <IconComponent className="size-4" />
                      </div>

                      <div className="space-y-1 flex-1">
                        <h3
                          className={`text-[15px] font-semibold tracking-tight font-sans transition-colors ${
                            isActive ? "text-gov-accent" : "text-gov-text"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="text-[12.5px] text-gov-secondary leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* ==============================================================
              ROW 2: GROUNDING & CITATIONS (ALTERNATING LAYOUT)
              Left: 3 Clean Feature Items (Document-grounded, Page-level citations, Information summaries)
              Right: Visual Mockup (Demonstrating Grounding, Citations & Summaries)
              ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-4 lg:pt-6">
            {/* LEFT COLUMN: 3 Clean Feature Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 space-y-3.5 order-2 lg:order-1"
            >
              {GROUNDING_FEATURES.map((item, index) => {
                const IconComponent = item.icon;
                const isActive = activeGroundIndex === index;

                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelectGround(index)}
                    className={`cursor-pointer rounded-xl p-4 sm:p-4.5 transition-all duration-200 text-left border ${
                      isActive
                        ? "bg-white border-gov-accent shadow-xs ring-1 ring-gov-accent/20"
                        : "bg-white/80 hover:bg-white border-gov-border hover:border-gov-border/90"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`size-9 rounded-lg shrink-0 flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-gov-accent text-white shadow-sm"
                            : "bg-gov-soft text-gov-secondary border border-gov-border"
                        }`}
                      >
                        <IconComponent className="size-4" />
                      </div>

                      <div className="space-y-1 flex-1">
                        <h3
                          className={`text-[15px] font-semibold tracking-tight font-sans transition-colors ${
                            isActive ? "text-gov-accent" : "text-gov-text"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="text-[12.5px] text-gov-secondary leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* RIGHT COLUMN: Visual Canvas (Demonstrating Grounding, Citations & Summaries) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7 order-1 lg:order-2"
            >
              <div className="rounded-2xl bg-gradient-to-bl from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/80 p-5 sm:p-6 select-none shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                {/* Mockup Card */}
                <div className="bg-white rounded-xl border border-gov-border p-4 sm:p-5 shadow-xs space-y-3.5">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-gov-border/60 pb-2.5 text-left">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[12.5px] font-sans font-semibold text-gov-text">
                        {activeGround.mockupData.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-gov-muted truncate max-w-[220px]">
                      {activeGround.mockupData.tag}
                    </span>
                  </div>

                  {/* Grounded Citation / Summary Content Box with Loading & Arrival Animation */}
                  <div className="min-h-[160px] rounded-lg bg-white border border-gov-border/70 p-4 space-y-3 relative overflow-hidden flex flex-col justify-between text-left">
                    <AnimatePresence mode="wait">
                      {isGroundLoading ? (
                        /* LOADING STATE */
                        <motion.div
                          key="ground-loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="h-full flex flex-col justify-center items-center py-6 space-y-2"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-gov-accent animate-bounce" />
                            <span className="size-1.5 rounded-full bg-gov-accent animate-bounce [animation-delay:0.15s]" />
                            <span className="size-1.5 rounded-full bg-gov-accent animate-bounce [animation-delay:0.3s]" />
                            <span className="text-[11px] font-mono text-gov-accent font-medium ml-1.5">
                              Verifying circular grounding...
                            </span>
                          </div>
                          <p className="text-[10.5px] font-mono text-gov-muted text-center">
                            {activeGround.mockupData.loadingText}
                          </p>
                        </motion.div>
                      ) : (
                        /* ARRIVAL ANIMATION */
                        <motion.div
                          key="ground-content"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="space-y-3"
                        >
                          {/* If Summary Items are present */}
                          {activeGround.mockupData.summaryItems ? (
                            <div className="space-y-2 pt-1">
                              {activeGround.mockupData.summaryItems.map((point, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-2 text-[12px] text-gov-text leading-snug"
                                >
                                  <span className="p-0.5 rounded-full bg-gov-accent/10 text-gov-accent mt-0.5 shrink-0">
                                    <Check className="size-3 text-gov-accent" />
                                  </span>
                                  <span>{point}</span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            /* If Verified Quote is present */
                            <div className="rounded-lg bg-gov-soft/50 border border-gov-border/70 p-3">
                              <p className="text-[12.5px] text-gov-text leading-relaxed font-sans italic">
                                "{activeGround.mockupData.quote}"
                              </p>
                            </div>
                          )}

                          {/* Footer Citation & Badge */}
                          <div className="pt-2 border-t border-gov-border/60 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-gov-secondary flex items-center gap-1">
                              <BookmarkCheck className="size-3 text-gov-accent" />
                              <span>{activeGround.mockupData.citation}</span>
                            </span>
                            <span className="text-emerald-700 font-semibold flex items-center gap-1">
                              <CheckCircle2 className="size-3 text-emerald-600" />
                              {activeGround.mockupData.confidence}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
