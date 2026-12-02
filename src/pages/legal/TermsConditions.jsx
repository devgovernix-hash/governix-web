import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { CheckCircle2, Clock, Mail, ArrowRight } from "lucide-react";

const TERMS_SECTIONS = [
  {
    id: "license",
    num: "01",
    title: "Enterprise License & Air-Gapped Deployment",
    summary:
      "Governix grants your institution a non-exclusive license to deploy our banking governance engine on-premises or within your private bank VPC.",
    details: [
      "Full sovereign deployment rights without mandatory outbound internet access or external phone-home licensing.",
      "Multi-branch access for compliance officers, credit teams, and internal audit staff up to your contracted seat tier.",
      "Right to install within MeitY-empanelled sovereign Indian cloud providers or bare-metal bank hardware.",
    ],
  },
  {
    id: "cbs-guarantee",
    num: "02",
    title: "Core Banking System (CBS) Zero-Disruption Covenant",
    summary:
      "Our connectors operate strictly in read-only mode and are guaranteed never to modify or disrupt live core banking ledgers.",
    details: [
      "Zero write permissions on production financial ledger tables (Finacle, BaNCS, FLEXCUBE, or custom databases).",
      "Decoupled, asynchronous read replicas preventing connection pool starvation or ledger deadlocks.",
      "Under normal and peak loads up to 300% concurrency, added query latency will not exceed 50 milliseconds.",
    ],
  },
  {
    id: "ownership",
    num: "03",
    title: "Complete Institutional Data & Weights Ownership",
    summary:
      "Your bank exclusively retains 100% intellectual and legal ownership of all uploaded circulars, policies, and fine-tuned AI weights.",
    details: [
      "All ingested documents, credit manuals, and branch queries remain the sole property of the Client Bank.",
      "Any domain fine-tuning (LoRA adapters) trained on your knowledge base belongs entirely to your bank.",
      "Governix retains proprietary ownership only of its base engine and deterministic retrieval algorithms.",
    ],
  },
  {
    id: "sla",
    num: "04",
    title: "Service Level Agreement (SLA) & Uptime",
    summary:
      "We commit to 99.99% platform availability, backed by contractual service credits if response targets are missed.",
    details: [
      "Severity 1 (Critical): Response within 15 minutes; 15% monthly subscription credit for unresolved outages > 2h.",
      "Severity 2 (High): Response within 1 hour; target resolution within 6 business hours.",
      "Severity 3 (Standard): Administrative inquiries addressed within 4 business hours.",
    ],
  },
  {
    id: "governing-law",
    num: "05",
    title: "RBI Audit Access & Indian Dispute Resolution",
    summary:
      "In accordance with RBI Outsourcing Guidelines, regulatory authorities retain full supervisory inspection access.",
    details: [
      "The Reserve Bank of India and internal bank vigilance have unrestricted rights to inspect audit logs and security controls.",
      "This agreement is governed exclusively by the laws of the Republic of India.",
      "Disputes are resolved through binding institutional arbitration administered in Mumbai, Maharashtra.",
    ],
  },
];

export default function TermsConditions() {
  return (
    <main
      id="top"
      className="governix-site relative bg-[#fbfbfe] text-gov-text min-h-screen overflow-x-clip"
    >
      {/* Subtle Grid & Ambient Lighting */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* ============================================================== */}
      {/* HERO HEADER                                                    */}
      {/* ============================================================== */}
      <section className="relative z-10 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-12 border-b border-gov-border/70 bg-white/60 backdrop-blur-xs">
        <div className="mx-auto w-[min(calc(100%_-_32px),900px)] px-1 sm:px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-3.5 max-w-2xl mx-auto"
          >
            <h1
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.15] tracking-tight font-medium"
            >
              Terms &amp;{" "}
              <span className="text-gov-accent font-medium">Conditions</span>
            </h1>

            <p className="text-[14px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-2xl mx-auto">
              Master licensing covenants, service guarantees, and regulatory
              terms governing institutional use of the Governix banking
              platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* MAIN CONTENT (Centered Single Column)                          */}
      {/* ============================================================== */}
      <section className="relative z-10 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto w-[min(calc(100%_-_32px),900px)] px-1 sm:px-4">
          <div className="space-y-6 text-left">
            {TERMS_SECTIONS.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-3.5"
              >
                <div className="flex items-start sm:items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20 shrink-0 mt-0.5 sm:mt-0">
                    {sec.num}
                  </span>
                  <h2
                    style={{
                      fontFamily: "Sora, sans-serif",
                      fontWeight: 600,
                    }}
                    className="text-[17px] sm:text-[20px] text-[#17181a] leading-snug"
                  >
                    {sec.title}
                  </h2>
                </div>

                <p className="text-[13.5px] sm:text-[14px] text-gov-secondary leading-relaxed">
                  {sec.summary}
                </p>

                <ul className="space-y-2.5 pt-1 text-[13px] sm:text-[13.5px] text-gray-600 font-normal">
                  {sec.details.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-gov-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {/* Legal Execution & Contact Card */}
            <div className="p-5 sm:p-7 rounded-2xl bg-white border border-gov-border/80 text-left space-y-4 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-gray-100 pb-3.5">
                <div>
                  <h2
                    style={{
                      fontFamily: "Sora, sans-serif",
                      fontWeight: 600,
                    }}
                    className="text-[16px] sm:text-[18px] text-[#17181a]"
                  >
                    Custom Enterprise Agreement & SOW
                  </h2>
                  <p className="text-[12.5px] text-gray-500 mt-0.5">
                    Scheduled commercial banks requiring bilateral Master
                    Services Agreements (MSAs).
                  </p>
                </div>
                <a
                  href="mailto:legal@governix.ai"
                  className="text-[12.5px] font-mono text-gov-accent font-semibold hover:underline inline-flex items-center gap-1.5 shrink-0"
                >
                  <Mail className="size-3.5" />
                  <span>legal@governix.ai</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-gray-500">
                <span>Jurisdiction: High Court of Bombay, Mumbai, India</span>
                <Link
                  to="/contact"
                  className="text-gov-accent font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>Request Custom SOW</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
