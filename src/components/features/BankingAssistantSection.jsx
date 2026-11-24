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
      loadingSteps: [
        "Scanning regulatory circular repository...",
        "Extracting verified clause embeddings...",
        "Validating 10-year retention statutory mandate...",
      ],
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
      loadingSteps: [
        "Analyzing branch hierarchy and entity taxonomy...",
        "Evaluating amended 10% beneficial ownership threshold...",
        "Synthesizing mandatory Level-2 EDD requirement...",
      ],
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
      loadingSteps: [
        "Cross-referencing ANBC parameters across domestic branches...",
        "Verifying small & marginal farmer quota directives...",
        "Finalizing mandatory 10.0% statutory threshold...",
      ],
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
      loadingSteps: [
        "Connecting to central regulatory corpus...",
        "Verifying beneficial ownership gazette revisions...",
        "Confirming zero compliance drift...",
      ],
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
      loadingSteps: [
        "Resolving PDF coordinate mapping for Dir-88...",
        "Pinpointing Paragraph 14.8 on Page 48...",
        "Validating line references 14 through 22...",
      ],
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
      loadingSteps: [
        "Parsing 80-page regulatory circular...",
        "Extracting operational impact items...",
        "Generating executive audit checklist...",
      ],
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
    }, 600);
  };

  const handleSelectGround = (index) => {
    if (index === activeGroundIndex && !isGroundLoading) return;
    setActiveGroundIndex(index);
    setIsGroundLoading(true);
    setTimeout(() => {
      setIsGroundLoading(false);
    }, 600);
  };

  const activeConv = CONVERSATIONAL_FEATURES[activeConvIndex];
  const activeGround = GROUNDING_FEATURES[activeGroundIndex];

  return (
    <section
      id="ai-banking-assistant"
      className="relative py-12 lg:py-18 bg-white border-t border-gov-border/60 overflow-hidden"
    >
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==============================================================
            SECTION HEADER: AI-Powered Banking Assistant
            ============================================================== */}
        <div className="text-center max-w-[760px] mx-auto mb-10 lg:mb-14 space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[clamp(26px,3.2vw,38px)] font-semibold text-gov-text tracking-tight font-sans"
          >
            AI-Powered Banking Assistant
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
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

        <div className="space-y-12 lg:space-y-16">
          {/* ==============================================================
              ROW 1: CONVERSATIONAL BANKING INTELLIGENCE
              Both Left & Right are EXACT EQUAL SIZE (grid-cols-2, items-stretch)
              ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* LEFT COLUMN: Visual Mockup Canvas (Equal 50% width & height) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="w-full flex"
            >
              <div className="w-full rounded-2xl bg-gradient-to-br from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/80 p-5 sm:p-6 lg:p-7 select-none shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                {/* Mockup Card */}
                <div className="bg-white rounded-xl border border-gov-border p-4 sm:p-5 shadow-xs flex flex-col justify-between h-full space-y-3.5">
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-gov-border/60 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[13.5px] sm:text-[14.5px] font-sans font-semibold text-gov-text">
                        Governix Copilot
                      </span>
                    </div>
                    <span className="text-[10px] sm:text-[10.5px] font-mono text-gov-muted truncate max-w-[200px]">
                      {activeConv.mockupData.tag}
                    </span>
                  </div>

                  {/* User Query Bubble */}
                  <div className="rounded-xl bg-gov-soft/70 border border-gov-border/80 p-3 sm:p-3.5 text-left">
                    <p className="text-[12.5px] sm:text-[13px] font-sans text-gov-text font-medium leading-snug">
                      "{activeConv.mockupData.query}"
                    </p>
                  </div>

                  {/* Assistant Answer Box with Best Loading & Animated Text Arrival */}
                  <div className="min-h-[145px] sm:min-h-[160px] rounded-xl bg-white border border-gov-border/70 p-3.5 sm:p-4 relative overflow-hidden flex flex-col justify-between text-left">
                    <AnimatePresence mode="wait">
                      {isConvLoading ? (
                        /* HIGH-END LOADING STATE */
                        <motion.div
                          key="conv-loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="h-full flex flex-col justify-center items-center py-6 space-y-3"
                        >
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-gov-accent animate-ping" />
                            <span className="text-[11.5px] font-mono text-gov-accent font-semibold tracking-wide">
                              Retrieving Verified Grounding...
                            </span>
                          </div>

                          <div className="space-y-1.5 w-full max-w-[280px]">
                            {/* Animated skeleton lines with shimmer */}
                            <div className="h-2 w-full bg-gov-soft rounded-full overflow-hidden">
                              <motion.div
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 1.2,
                                  ease: "easeInOut",
                                }}
                                className="h-full w-20 bg-gradient-to-r from-transparent via-gov-accent/60 to-transparent"
                              />
                            </div>
                            <div className="h-2 w-3/4 mx-auto bg-gov-soft rounded-full overflow-hidden">
                              <motion.div
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 1.2,
                                  ease: "easeInOut",
                                  delay: 0.2,
                                }}
                                className="h-full w-16 bg-gradient-to-r from-transparent via-gov-accent/60 to-transparent"
                              />
                            </div>
                          </div>

                          <p className="text-[10px] font-mono text-gov-muted text-center animate-pulse pt-0.5">
                            Cross-referencing 150,000+ circular clauses
                          </p>
                        </motion.div>
                      ) : (
                        /* BEST TEXT ANIMATION ON ARRIVAL (Blur to Focus + Smooth Slide) */
                        <motion.div
                          key="conv-answer"
                          initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                          className="space-y-3 flex flex-col justify-between h-full"
                        >
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.05 }}
                            className="text-[12.5px] sm:text-[13px] text-gov-text leading-relaxed font-sans"
                          >
                            {activeConv.mockupData.response}
                          </motion.p>

                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.15 }}
                            className="pt-2 border-t border-gov-border/60 flex items-center justify-between text-[10px] sm:text-[10.5px] font-mono"
                          >
                            <span className="text-gov-secondary flex items-center gap-1.5 truncate max-w-[210px]">
                              <BookmarkCheck className="size-3 text-gov-accent shrink-0" />
                              <span className="truncate">
                                {activeConv.mockupData.citation}
                              </span>
                            </span>
                            <span className="text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 shrink-0">
                              <CheckCircle2 className="size-3 text-emerald-600" />
                              {activeConv.mockupData.confidence}
                            </span>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: 3 Feature Items (Equal 50% width & height) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full flex flex-col justify-between gap-3 sm:gap-3.5"
            >
              {CONVERSATIONAL_FEATURES.map((item, index) => {
                const IconComponent = item.icon;
                const isActive = activeConvIndex === index;

                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelectConv(index)}
                    className={`cursor-pointer rounded-xl p-4 sm:p-4.5 transition-all duration-200 text-left border flex-1 flex flex-col justify-center ${
                      isActive
                        ? "bg-white border-gov-accent shadow-xs ring-1 ring-gov-accent/20"
                        : "bg-white/80 hover:bg-white border-gov-border hover:border-gov-border/90"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`size-9.5 sm:size-10 rounded-xl shrink-0 flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-gov-accent text-white shadow-sm"
                            : "bg-gov-soft text-gov-secondary border border-gov-border"
                        }`}
                      >
                        <IconComponent className="size-4.5" />
                      </div>

                      <div className="space-y-1 flex-1">
                        <h3
                          className={`text-[15px] sm:text-[15.5px] font-semibold tracking-tight font-sans transition-colors ${
                            isActive ? "text-gov-accent" : "text-gov-text"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="text-[12px] sm:text-[12.5px] text-gov-secondary leading-relaxed font-normal">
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
              Both Left & Right are EXACT EQUAL SIZE (grid-cols-2, items-stretch)
              ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch pt-3 lg:pt-5">
            {/* LEFT COLUMN: 3 Clean Feature Items (Equal 50% width & height) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="w-full flex flex-col justify-between gap-3 sm:gap-3.5 order-2 lg:order-1"
            >
              {GROUNDING_FEATURES.map((item, index) => {
                const IconComponent = item.icon;
                const isActive = activeGroundIndex === index;

                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelectGround(index)}
                    className={`cursor-pointer rounded-xl p-4 sm:p-4.5 transition-all duration-200 text-left border flex-1 flex flex-col justify-center ${
                      isActive
                        ? "bg-white border-gov-accent shadow-xs ring-1 ring-gov-accent/20"
                        : "bg-white/80 hover:bg-white border-gov-border hover:border-gov-border/90"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`size-9.5 sm:size-10 rounded-xl shrink-0 flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-gov-accent text-white shadow-sm"
                            : "bg-gov-soft text-gov-secondary border border-gov-border"
                        }`}
                      >
                        <IconComponent className="size-4.5" />
                      </div>

                      <div className="space-y-1 flex-1">
                        <h3
                          className={`text-[15px] sm:text-[15.5px] font-semibold tracking-tight font-sans transition-colors ${
                            isActive ? "text-gov-accent" : "text-gov-text"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="text-[12px] sm:text-[12.5px] text-gov-secondary leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* RIGHT COLUMN: Visual Canvas (Equal 50% width & height) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full flex order-1 lg:order-2"
            >
              <div className="w-full rounded-2xl bg-gradient-to-bl from-gov-soft/70 via-gov-soft/30 to-white border border-gov-border/80 p-5 sm:p-6 lg:p-7 select-none shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                {/* Mockup Card */}
                <div className="bg-white rounded-xl border border-gov-border p-4 sm:p-5 shadow-xs flex flex-col justify-between h-full space-y-3.5">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-gov-border/60 pb-2.5 text-left">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[13.5px] sm:text-[14.5px] font-sans font-semibold text-gov-text">
                        {activeGround.mockupData.title}
                      </span>
                    </div>
                    <span className="text-[10px] sm:text-[10.5px] font-mono text-gov-muted truncate max-w-[220px]">
                      {activeGround.mockupData.tag}
                    </span>
                  </div>

                  {/* Grounded Citation / Summary Box with Best Loading & Text Arrival */}
                  <div className="min-h-[145px] sm:min-h-[160px] rounded-xl bg-white border border-gov-border/70 p-3.5 sm:p-4 relative overflow-hidden flex flex-col justify-between text-left flex-1">
                    <AnimatePresence mode="wait">
                      {isGroundLoading ? (
                        /* HIGH-END LOADING STATE */
                        <motion.div
                          key="ground-loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="h-full flex flex-col justify-center items-center py-6 space-y-3"
                        >
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-gov-accent animate-ping" />
                            <span className="text-[11.5px] font-mono text-gov-accent font-semibold tracking-wide">
                              Extracting Verified Citations...
                            </span>
                          </div>

                          <div className="space-y-1.5 w-full max-w-[280px]">
                            <div className="h-2 w-full bg-gov-soft rounded-full overflow-hidden">
                              <motion.div
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 1.2,
                                  ease: "easeInOut",
                                }}
                                className="h-full w-20 bg-gradient-to-r from-transparent via-gov-accent/60 to-transparent"
                              />
                            </div>
                            <div className="h-2 w-2/3 mx-auto bg-gov-soft rounded-full overflow-hidden">
                              <motion.div
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 1.2,
                                  ease: "easeInOut",
                                  delay: 0.2,
                                }}
                                className="h-full w-16 bg-gradient-to-r from-transparent via-gov-accent/60 to-transparent"
                              />
                            </div>
                          </div>

                          <p className="text-[10px] font-mono text-gov-muted text-center animate-pulse pt-0.5">
                            Anchoring page coordinates & statutory paragraphs
                          </p>
                        </motion.div>
                      ) : (
                        /* BEST TEXT ANIMATION ON ARRIVAL (Blur to Focus + Stagger) */
                        <motion.div
                          key="ground-content"
                          initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                          className="space-y-3 flex flex-col justify-between h-full"
                        >
                          {/* If Summary Items are present */}
                          {activeGround.mockupData.summaryItems ? (
                            <div className="space-y-2 pt-0.5">
                              {activeGround.mockupData.summaryItems.map(
                                (point, idx) => (
                                  <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      duration: 0.3,
                                      delay: idx * 0.08,
                                    }}
                                    className="flex items-start gap-2 text-[12px] sm:text-[12.5px] text-gov-text leading-snug"
                                  >
                                    <span className="p-0.5 rounded-full bg-gov-accent/10 text-gov-accent mt-0.5 shrink-0">
                                      <Check className="size-3 text-gov-accent" />
                                    </span>
                                    <span>{point}</span>
                                  </motion.div>
                                ),
                              )}
                            </div>
                          ) : (
                            /* If Verified Quote is present */
                            <div className="rounded-xl bg-gov-soft/50 border border-gov-border/70 p-3 sm:p-3.5">
                              <p className="text-[12.5px] sm:text-[13px] text-gov-text leading-relaxed font-sans italic">
                                "{activeGround.mockupData.quote}"
                              </p>
                            </div>
                          )}

                          {/* Footer Citation & Badge */}
                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.15 }}
                            className="pt-2 border-t border-gov-border/60 flex items-center justify-between text-[10px] sm:text-[10.5px] font-mono"
                          >
                            <span className="text-gov-secondary flex items-center gap-1.5 truncate max-w-[210px]">
                              <BookmarkCheck className="size-3 text-gov-accent shrink-0" />
                              <span className="truncate">
                                {activeGround.mockupData.citation}
                              </span>
                            </span>
                            <span className="text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 shrink-0">
                              <CheckCircle2 className="size-3 text-emerald-600" />
                              {activeGround.mockupData.confidence}
                            </span>
                          </motion.div>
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
