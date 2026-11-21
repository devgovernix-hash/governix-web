import { useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  FileText,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { motion } from "motion/react";

function WorkflowSection() {
  const [currentPage, setCurrentPage] = useState(19);

  return (
    <section
      id="workflow"
      className="workflow-section !pt-8 md:!pt-10 !pb-16 bg-white"
    >
      <div className="workflow-inner max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Clean Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <SectionIntro
              className="workflow-intro"
              eyebrow="HOW GOVERNIX WORKS"
              title="Intelligent Banking Knowledge"
              description="Present how banking teams can ask questions and receive relevant answers from banking documents, with source references and citations."
            />
          </motion.div>
        </div>

        {/* Intelligent Banking Knowledge Workspace */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-gov-border bg-white shadow-[var(--gov-shadow-soft)] overflow-hidden"
        >
          {/* Top Workspace Header Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-gov-border bg-gov-background/50">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-gov-accent" />
              <span className="text-[12px] font-semibold text-gov-text">
                Northstar Bank · Institutional Knowledge Engine
              </span>
              <span className="text-gov-border hidden sm:inline">|</span>
              <span className="text-[11px] text-gov-muted hidden sm:inline">
                1,420 Verified Circulars & SOPs
              </span>
            </div>
          </div>

          {/* Main Workspace Body: Split Two Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            {/* Left Side (7 Cols): Banker Inquiry & Grounded Assistant Stream */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gov-border bg-white space-y-6">
              {/* 1. Banker Question Box */}
              <div className="p-4 sm:p-5 rounded-xl border border-gov-border bg-gov-background/40">
                <div className="flex items-center justify-between pb-2.5 border-b border-gov-border/60 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="size-7 rounded-full bg-gov-soft text-gov-accent font-semibold text-[11px] flex items-center justify-center border border-gov-border">
                      AP
                    </div>
                    <div>
                      <div className="text-[12px] font-medium text-gov-text">
                        Amit Patel
                      </div>
                      <div className="text-[10px] text-gov-muted">
                        Senior Credit Officer · Retail Lending Cell
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gov-accent uppercase tracking-wider bg-white px-2 py-0.5 rounded border border-gov-border">
                    <MessageSquare className="size-2.5" />
                    Inquiry
                  </span>
                </div>

                <p className="text-[14px] sm:text-[15px] text-gov-text font-medium leading-relaxed">
                  "What is the maximum permissible LTV ratio and valuation
                  requirement for residential housing loans above ₹75 Lakhs
                  under current RBI guidelines?"
                </p>
              </div>

              {/* 2. Synthesized Grounded Response */}
              <div className="p-4 sm:p-5 rounded-xl border border-gov-border bg-white shadow-sm space-y-3">
                <div className="flex items-center gap-2 pb-2.5 border-b border-gov-border/60">
                  <span className="size-6 rounded-md bg-gov-accent flex items-center justify-center text-white">
                    <Sparkles className="size-3.5" />
                  </span>
                  <span className="text-[12px] font-semibold text-gov-text">
                    Governix Knowledge Assistant
                  </span>
                </div>

                <p className="text-[12px] text-gov-muted">
                  Based on approved institutional regulatory guidelines and RBI
                  Master Directions:
                </p>

                <ul className="space-y-2.5 text-[13px] text-gov-secondary leading-relaxed pl-1">
                  <li className="flex items-start gap-2.5">
                    <span className="size-1.5 rounded-full bg-gov-accent shrink-0 mt-2" />
                    <span>
                      <strong className="text-gov-text font-semibold">
                        Maximum LTV Capped at 75%:
                      </strong>{" "}
                      For individual residential housing loans exceeding ₹75
                      Lakhs, the loan-to-value ratio is strictly capped at 75%.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="size-1.5 rounded-full bg-gov-accent shrink-0 mt-2" />
                    <span>
                      <strong className="text-gov-text font-semibold">
                        Risk Weight Requirement:
                      </strong>{" "}
                      Standard individual mortgage accounts in this tier carry
                      an approved risk weight of 50%.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="size-1.5 rounded-full bg-gov-accent shrink-0 mt-2" />
                    <span>
                      <strong className="text-gov-text font-semibold">
                        Mandatory Dual Valuation:
                      </strong>{" "}
                      Properties valued above ₹1 Crore require two independent
                      valuation reports from empaneled valuers prior to
                      sanction.
                    </span>
                  </li>
                </ul>

                {/* Inline Citation Reference Badge */}
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gov-soft text-gov-accent text-[11px] font-semibold border border-gov-border/60">
                    <FileCheck2 className="size-3.5" />
                    Attributed to RBI Master Direction – Housing Finance (p. 19,
                    Clause 4.2.1)
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side (5 Cols): Live Document Citation & Page Viewer */}
            <div className="lg:col-span-5 p-6 sm:p-7 bg-gov-background/30 flex flex-col justify-between">
              <div>
                {/* PDF Document Viewer Title Bar */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-gov-border">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="size-7 rounded-md bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
                      <FileText className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold text-gov-text truncate">
                        RBI-Housing-Finance-2026.pdf
                      </div>
                      <div className="text-[10px] text-gov-muted">
                        Master Direction · 48 Pages
                      </div>
                    </div>
                  </div>

                  {/* Page Controls */}
                  <div className="flex items-center gap-1 bg-white border border-gov-border rounded-md px-1.5 py-0.5 text-[11px] text-gov-secondary">
                    <button
                      type="button"
                      aria-label="Previous Page"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="p-0.5 hover:text-gov-accent cursor-pointer"
                    >
                      <ChevronLeft className="size-3" />
                    </button>
                    <span className="font-mono text-[10px] font-medium px-1">
                      p. {currentPage} / 48
                    </span>
                    <button
                      type="button"
                      aria-label="Next Page"
                      onClick={() => setCurrentPage((p) => Math.min(48, p + 1))}
                      className="p-0.5 hover:text-gov-accent cursor-pointer"
                    >
                      <ChevronRight className="size-3" />
                    </button>
                  </div>
                </div>

                {/* Visual Document Page Canvas */}
                <div className="rounded-lg border border-gov-border bg-white p-4 sm:p-5 shadow-sm space-y-3 font-serif">
                  <div className="text-center pb-2 border-b border-gov-border/50">
                    <div className="text-[9px] uppercase tracking-wider text-gov-muted font-sans font-semibold">
                      RESERVE BANK OF INDIA · REGULATORY DIRECTION
                    </div>
                    <div className="text-[11px] font-sans font-bold text-gov-text mt-0.5">
                      Prudential Norms for Residential Mortgages
                    </div>
                  </div>

                  <div className="text-[11px] text-gov-muted font-sans leading-relaxed">
                    Section 4.1 outlines general eligibility criteria for retail
                    credit facilities...
                  </div>

                  {/* The Exact Attributed Clause Highlighted */}
                  <div className="p-3 rounded-md bg-amber-50/90 border-l-3 border-gov-accent text-gov-text font-sans space-y-1 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold text-gov-accent uppercase tracking-wider font-mono">
                        Clause 4.2.1 · Attributed Source
                      </span>
                      <span className="text-[9px] font-mono text-gov-muted font-medium">
                        Page 19
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-amber-950 font-medium">
                      "In respect of individual housing loans exceeding ₹75
                      lakh, the LTV ratio shall not exceed 75 per cent.
                      Valuation shall be supported by independent valuation
                      reports from two empaneled valuers for facilities above ₹1
                      Crore."
                    </p>
                  </div>

                  <div className="text-[10px] text-gov-muted font-sans leading-relaxed">
                    Section 4.3 Documentation protocols and quarterly monitoring
                    norms...
                  </div>

                  <div className="pt-2 border-t border-gov-border/40 text-[9px] text-gov-muted font-mono flex items-center justify-between font-sans">
                    <span>Circular: RBI/2024-25/112</span>
                    <span>Effective: Jan 2026</span>
                  </div>
                </div>
              </div>

              {/* Bottom Citation Verification Badge & Link */}
              <div className="mt-5 pt-3.5 border-t border-gov-border flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-[11px] text-gov-secondary">
                  <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
                  <span>Audit Trail Verified</span>
                </div>

                <a
                  href="#documents"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-gov-accent hover:underline cursor-pointer"
                >
                  <span>Open Full PDF</span>
                  <ExternalLink className="size-3" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WorkflowSection;
