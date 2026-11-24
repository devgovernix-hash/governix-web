import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Scale,
  CheckCircle2,
  ChevronDown,
  Clock,
  Shield,
  FileText,
  Mail,
  ArrowRight,
  Database,
  Building2,
} from "lucide-react";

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
  const [openSection, setOpenSection] = useState("license");

  return (
    <main
      id="top"
      className="governix-site bg-[#fcfcfd] text-gov-text min-h-screen select-none"
    >
      {/* Background Ambience */}
      <div
        className="pointer-events-none absolute top-10 left-1/3 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.035),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Hero Header */}
      <section className="relative z-10 pt-16 sm:pt-20 pb-10 border-b border-gray-200 bg-white">
        <div className="mx-auto w-[min(calc(100%_-_32px),1100px)] px-2 sm:px-4">
          <div className="text-center max-w-2xl mx-auto space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
              <Scale className="size-3.5 text-gov-accent" />
              <span>ENTERPRISE MASTER TERMS</span>
            </div>

            <h1
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.16] tracking-tight font-medium"
            >
              Terms of <span className="text-gov-accent font-medium">Service</span>
            </h1>

            <p className="text-[14.5px] sm:text-[15.5px] text-gray-500 leading-relaxed font-normal">
              Master licensing covenants, service guarantees, and regulatory terms governing institutional use of the Governix banking platform.
            </p>

            {/* 3 Metric Pills */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-[12px] font-mono">
              <span className="px-3 py-1.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700">
                <strong className="text-[#17181a]">99.99%</strong> Uptime SLA
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-orange-50/70 border border-orange-200 text-gov-accent">
                <strong>Read-Only</strong> CBS Connectors
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700">
                Arbitration: <strong>Mumbai, India</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Clean Numbered Accordion Cards */}
      <section className="relative z-10 py-12 sm:py-16">
        <div className="mx-auto w-[min(calc(100%_-_32px),900px)] px-2 sm:px-4 space-y-8">
          {/* Header Row */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-3 text-left">
            <div>
              <h2
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                className="text-[18px] sm:text-[20px] text-[#17181a]"
              >
                Core Agreement Articles
              </h2>
              <p className="text-[12.5px] text-gray-400 mt-0.5">
                Click any section to inspect operational terms and SLA covenants.
              </p>
            </div>
            <span className="text-[11.5px] font-mono text-gray-400">
              5 Articles
            </span>
          </div>

          {/* Numbered Terms Cards */}
          <div className="space-y-3.5 text-left">
            {TERMS_SECTIONS.map((sec) => {
              const isOpen = openSection === sec.id;

              return (
                <div
                  key={sec.id}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-white ${
                    isOpen
                      ? "border-gov-accent/40 shadow-xs"
                      : "border-gray-200/90 hover:border-gray-300"
                  }`}
                >
                  {/* Card Trigger */}
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? "" : sec.id)}
                    className="w-full p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <span
                        className={`size-8 rounded-lg flex items-center justify-center font-mono text-[12px] font-bold shrink-0 transition-colors ${
                          isOpen
                            ? "bg-gov-accent text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {sec.num}
                      </span>
                      <div>
                        <h3
                          style={{
                            fontFamily: "Sora, sans-serif",
                            fontWeight: 600,
                          }}
                          className="text-[15px] sm:text-[16px] text-[#17181a]"
                        >
                          {sec.title}
                        </h3>
                        <p className="text-[13px] text-gray-500 mt-0.5 line-clamp-1 sm:line-clamp-none font-normal">
                          {sec.summary}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`size-4 text-gray-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-gov-accent" : ""
                      }`}
                    />
                  </button>

                  {/* Expanded Content Details */}
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-gray-100 bg-gray-50/30 text-left">
                      <ul className="space-y-2.5 pt-3 text-[13px] text-gray-600 font-normal">
                        {sec.details.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="size-4 text-gov-accent shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* SLA Quick Reference Mini-Table */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-gray-200 text-left space-y-3.5 shadow-xs">
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-gov-accent" />
              <h3
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                className="text-[15px] text-[#17181a]"
              >
                Support Incident Escalation Windows
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12.5px] border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-700 font-semibold">
                    <th className="py-2 px-3">Severity</th>
                    <th className="py-2 px-3">First Response</th>
                    <th className="py-2 px-3">Target Resolution</th>
                    <th className="py-2 px-3">Service Remedy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-600">
                  <tr>
                    <td className="py-2 px-3 font-semibold text-gray-900">
                      Severity 1 (Critical)
                    </td>
                    <td className="py-2 px-3 font-mono text-gov-accent font-semibold">
                      &lt; 15 mins
                    </td>
                    <td className="py-2 px-3 font-mono">&lt; 2 hours</td>
                    <td className="py-2 px-3 text-emerald-700 font-medium">
                      15% monthly subscription credit
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-semibold text-gray-900">
                      Severity 2 (High)
                    </td>
                    <td className="py-2 px-3 font-mono text-gov-accent font-semibold">
                      &lt; 1 hour
                    </td>
                    <td className="py-2 px-3 font-mono">&lt; 6 hours</td>
                    <td className="py-2 px-3 text-emerald-700 font-medium">
                      10% monthly subscription credit
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-semibold text-gray-900">
                      Severity 3 (Standard)
                    </td>
                    <td className="py-2 px-3 font-mono text-gray-600">
                      &lt; 4 hours
                    </td>
                    <td className="py-2 px-3 font-mono">&lt; 24 hours</td>
                    <td className="py-2 px-3 text-gray-500">
                      Standard queue priority
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Legal Execution & Contact Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-gray-200 text-left space-y-3.5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div>
                <h3
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                  className="text-[15px] text-[#17181a]"
                >
                  Custom Enterprise Agreement & SOW
                </h3>
                <p className="text-[12.5px] text-gray-400">
                  Scheduled commercial banks requiring bilateral Master Services Agreements (MSAs).
                </p>
              </div>
              <a
                href="mailto:legal@governix.ai"
                className="text-[12.5px] font-mono text-gov-accent font-semibold hover:underline flex items-center gap-1.5 self-start sm:self-auto"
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
      </section>
    </main>
  );
}
