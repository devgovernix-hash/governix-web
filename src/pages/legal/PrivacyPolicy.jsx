import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  CheckCircle2,
  XCircle,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  FileText,
  Scale,
  Database,
  UserCheck,
} from "lucide-react";

const POLICY_SECTIONS = [
  { id: "scope", num: "01", title: "Scope & Information We Collect" },
  { id: "usage", num: "02", title: "How We Process & Use Data" },
  {
    id: "zero-retention",
    num: "03",
    title: "Zero-Training & Ephemeral Memory",
  },
  { id: "handling", num: "04", title: "What We Process vs. Never Touch" },
  { id: "localization", num: "05", title: "Data Localization & Retention" },
  { id: "security", num: "06", title: "Security & Statutory Alignment" },
  { id: "rights", num: "07", title: "Your Privacy Rights (DPDP)" },
  { id: "dpo", num: "08", title: "DPO & Grievance Redressal" },
];

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("scope");

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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
        className="pointer-events-none absolute -top-24 right-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.08),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* ============================================================== */}
      {/* HERO HEADER                                                    */}
      {/* ============================================================== */}
      <section className="relative z-10 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-12 border-b border-gov-border/70 bg-white/60 backdrop-blur-xs">
        <div className="mx-auto w-[min(calc(100%_-_32px),1280px)] px-1 sm:px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-center sm:text-left space-y-3.5 max-w-3xl mx-auto sm:mx-0"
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
              Privacy{" "}
              <span className="text-gov-accent font-medium">Policy</span>
            </h1>

            <p className="text-[14px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-2xl mx-auto sm:mx-0">
              How Governix safeguards banking intelligence, internal regulatory
              documents, and institutional privacy under a strict zero-retention
              architecture.
            </p>

            <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-[11.5px] sm:text-[12px] font-mono text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 text-gov-accent" />
                <span>Last updated: November 2026</span>
              </span>
              <span className="text-gray-300">·</span>
              <span>Version 3.0</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* MAIN POLICY BODY (Sticky Sidebar TOC + Structured Clauses)     */}
      {/* ============================================================== */}
      <section className="relative z-10 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto w-[min(calc(100%_-_32px),1280px)] px-1 sm:px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Mobile Horizontal Quick-Jump Pills */}
            <div className="lg:hidden -mx-1 px-1 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-2 pb-1 w-max">
                {POLICY_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`px-3 py-1.5 rounded-full text-[11.5px] font-mono whitespace-nowrap border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-gov-accent text-white border-gov-accent font-semibold"
                          : "bg-white text-gov-secondary border-gov-border hover:border-gov-accent"
                      }`}
                    >
                      {sec.num}. {sec.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-24">
              <div className="rounded-2xl bg-white border border-gov-border/80 p-5 shadow-2xs space-y-4 text-left">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gov-muted">
                    Policy Contents
                  </span>
                  <span className="text-[10.5px] font-mono text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20 font-semibold">
                    8 Sections
                  </span>
                </div>

                <nav aria-label="Privacy Policy Sections" className="space-y-1">
                  {POLICY_SECTIONS.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-[13px] transition-all cursor-pointer ${
                          isActive
                            ? "bg-gov-soft text-gov-accent font-semibold"
                            : "text-gov-secondary hover:bg-gray-50 hover:text-gov-text"
                        }`}
                      >
                        <span
                          className={`text-[11px] font-mono font-bold ${
                            isActive ? "text-gov-accent" : "text-gray-400"
                          }`}
                        >
                          {sec.num}
                        </span>
                        <span className="truncate">{sec.title}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[12px]">
                  <span className="text-gray-400">Also review</span>
                  <Link
                    to="/terms-conditions"
                    className="inline-flex items-center gap-1 text-gov-accent font-medium hover:underline"
                  >
                    <span>Terms of Service</span>
                    <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Column: Structured Privacy Policy Sections */}
            <div className="lg:col-span-8 space-y-6 text-left">
              {/* 01. Scope & Information We Collect */}
              <article
                id="scope"
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                    01
                  </span>
                  <h2
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[18px] sm:text-[20px] text-[#17181a]"
                  >
                    Scope & Information We Collect
                  </h2>
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-gov-secondary leading-relaxed">
                  This Privacy Policy applies to all banking institutions,
                  authorized officers, and administrators accessing the Governix
                  platform. We act strictly as a Data Processor on behalf of
                  your institution (the Data Fiduciary) and collect only the
                  minimum operational metadata required to deliver grounded
                  policy intelligence:
                </p>
                <ul className="space-y-2 text-[13px] sm:text-[13.5px] text-gray-600 pt-1">
                  <li className="flex items-start gap-2.5">
                    <FileText className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-gray-800">
                        Institutional Knowledge Documents:
                      </strong>{" "}
                      RBI Master Directions, internal credit manuals, and branch
                      SOPs uploaded by your designated compliance
                      administrators.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <UserCheck className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-gray-800">
                        Enterprise Identity Metadata:
                      </strong>{" "}
                      Role identifiers, branch codes, and SSO/LDAP directory
                      claims used solely to enforce Role-Based Access Control
                      (RBAC).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Database className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-gray-800">
                        Audit & Citation Telemetry:
                      </strong>{" "}
                      Cryptographic timestamps, document version IDs, and clause
                      references generated for regulatory vigilance and internal
                      auditability.
                    </span>
                  </li>
                </ul>
              </article>

              {/* 02. How We Process & Use Data */}
              <article
                id="usage"
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                    02
                  </span>
                  <h2
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[18px] sm:text-[20px] text-[#17181a]"
                  >
                    How We Process & Use Data
                  </h2>
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-gov-secondary leading-relaxed">
                  Governix processes institutional data exclusively to fulfill
                  contracted banking knowledge workflows:
                </p>
                <ul className="space-y-2 text-[13px] sm:text-[13.5px] text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-gov-accent mt-2 shrink-0" />
                    <span>
                      Indexing and retrieving exact regulatory clauses,
                      circulars, and SOPs in response to authorized banker
                      queries.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-gov-accent mt-2 shrink-0" />
                    <span>
                      Enforcing tenant isolation and department-level access
                      permissions across branches and regional offices.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-gov-accent mt-2 shrink-0" />
                    <span>
                      Maintaining tamper-evident compliance logs required by
                      internal audit teams and banking supervisors.
                    </span>
                  </li>
                </ul>
                <p className="text-[12.5px] text-gray-500 bg-gray-50 border border-gray-200/70 rounded-xl p-3.5">
                  We never sell, rent, share, or monetize institutional
                  documents, query histories, or user metadata with third-party
                  advertisers or external data brokers.
                </p>
              </article>

              {/* 03. Zero-Training & Ephemeral Memory */}
              <article
                id="zero-retention"
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                    03
                  </span>
                  <h2
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[18px] sm:text-[20px] text-[#17181a]"
                  >
                    Zero-Training & Ephemeral Memory
                  </h2>
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-gov-secondary leading-relaxed">
                  All inference requests run inside isolated, single-tenant
                  environments. Prompts, retrieved policy chunks, and generated
                  answers reside solely in volatile memory during active session
                  execution and are immediately cleared once the response is
                  delivered—ensuring zero cross-tenant leakage and zero model
                  training on your bank's proprietary data.
                </p>
              </article>

              {/* 04. What We Process vs Never Touch */}
              <article
                id="handling"
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                    04
                  </span>
                  <h2
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[18px] sm:text-[20px] text-[#17181a]"
                  >
                    What We Process vs. What We Never Touch
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/30 border border-emerald-200/80 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-700">
                      <CheckCircle2 className="size-4.5 shrink-0" />
                      <span
                        style={{
                          fontFamily: "Sora, sans-serif",
                          fontWeight: 600,
                        }}
                        className="text-[14px]"
                      >
                        What We Process
                      </span>
                    </div>
                    <ul className="space-y-2 text-[12.5px] sm:text-[13px] text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="size-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>
                          Internal bank policies, credit manuals, and RBI
                          circulars uploaded by administrators.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="size-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>
                          Compliance queries submitted by authorized bank
                          officers during active sessions.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="size-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>
                          Immutable audit logs (timestamps and clause citations)
                          for regulatory vigilance.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 sm:p-5 rounded-xl bg-gray-50/70 border border-gray-200 space-y-3">
                    <div className="flex items-center gap-2 text-gray-800">
                      <XCircle className="size-4.5 text-red-500 shrink-0" />
                      <span
                        style={{
                          fontFamily: "Sora, sans-serif",
                          fontWeight: 600,
                        }}
                        className="text-[14px]"
                      >
                        What We Never Touch
                      </span>
                    </div>
                    <ul className="space-y-2 text-[12.5px] sm:text-[13px] text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="size-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                        <span>
                          Customer account passwords, net-banking credentials,
                          or card PINs.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="size-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                        <span>
                          Direct financial ledger write operations (CBS
                          connectors remain strictly read-only).
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="size-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                        <span>
                          Unmasked personal identification data outside approved
                          regulatory scope.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </article>

              {/* 05. Data Localization & Retention */}
              <article
                id="localization"
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                    05
                  </span>
                  <h2
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[18px] sm:text-[20px] text-[#17181a]"
                  >
                    Data Localization & Retention
                  </h2>
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-gov-secondary leading-relaxed">
                  In accordance with Reserve Bank of India (RBI) data
                  localization directives, all document repositories, vector
                  indices, and audit trails are hosted exclusively within
                  sovereign Indian data centers (or within your bank's
                  on-premises air-gapped infrastructure). Upon contract
                  termination or administrator deletion, customer-uploaded
                  indices and keys are cryptographically shredded within 24
                  hours.
                </p>
              </article>

              {/* 06. Security & Statutory Alignment */}
              <article
                id="security"
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                    06
                  </span>
                  <h2
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[18px] sm:text-[20px] text-[#17181a]"
                  >
                    Security & Statutory Alignment
                  </h2>
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-gov-secondary leading-relaxed">
                  All data is encrypted in transit via TLS 1.3 and at rest using
                  AES-256 GCM with institution-controlled HSM keys. Our
                  governance framework undergoes regular independent
                  verification:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-gov-background border border-gov-border/80 space-y-1">
                    <span className="text-[11.5px] font-mono font-bold text-gov-accent uppercase">
                      DPDP Act 2023
                    </span>
                    <p className="text-[12.5px] text-gray-600 leading-snug">
                      Aligned with Data Fiduciary & Processor governance
                      mandates.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-gov-background border border-gov-border/80 space-y-1">
                    <span className="text-[11.5px] font-mono font-bold text-gov-accent uppercase">
                      RBI Master Directions
                    </span>
                    <p className="text-[12.5px] text-gray-600 leading-snug">
                      Full adherence to IT Governance and Outsourcing standards.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-gov-background border border-gov-border/80 space-y-1">
                    <span className="text-[11.5px] font-mono font-bold text-gov-accent uppercase">
                      ISO 27001 & SOC 2
                    </span>
                    <p className="text-[12.5px] text-gray-600 leading-snug">
                      Quarterly third-party audits and vulnerability testing.
                    </p>
                  </div>
                </div>
              </article>

              {/* 07. Your Privacy Rights */}
              <article
                id="rights"
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                    07
                  </span>
                  <h2
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[18px] sm:text-[20px] text-[#17181a]"
                  >
                    Your Privacy Rights (DPDP Act)
                  </h2>
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-gov-secondary leading-relaxed">
                  Under the Digital Personal Data Protection (DPDP) Act, 2023
                  and applicable institutional agreements, authorized users and
                  Data Fiduciaries retain the right to:
                </p>
                <ul className="space-y-2 text-[13px] sm:text-[13.5px] text-gray-600">
                  <li className="flex items-start gap-2">
                    <Scale className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <span>
                      Request access to, correction of, or erasure of
                      institutional user metadata held by Governix.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Scale className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <span>
                      Export complete audit logs and policy attribution records
                      in machine-readable formats at any time.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Scale className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <span>
                      Revoke session tokens or cryptographic keys immediately
                      via your institution's identity provider.
                    </span>
                  </li>
                </ul>
              </article>

              {/* 08. DPO Contact & Grievance Redressal */}
              <article
                id="dpo"
                className="scroll-mt-24 rounded-2xl bg-white border border-gov-border/80 p-5 sm:p-7 shadow-2xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-gray-100 pb-3.5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                        08
                      </span>
                      <h2
                        style={{
                          fontFamily: "Sora, sans-serif",
                          fontWeight: 600,
                        }}
                        className="text-[17px] sm:text-[19px] text-[#17181a]"
                      >
                        Data Protection Officer (DPO) Contact
                      </h2>
                    </div>
                    <p className="text-[12.5px] text-gray-500">
                      For institutional privacy inquiries, audit verification,
                      or statutory grievance redressal.
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto font-semibold">
                    Response SLA: &lt; 48 hours
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-gov-background border border-gov-border/60">
                    <Mail className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="text-gray-400 block text-[11px]">
                        Direct Email
                      </span>
                      <a
                        href="mailto:dpo@governix.ai"
                        className="text-gov-accent font-medium hover:underline font-mono break-all"
                      >
                        dpo@governix.ai
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-gov-background border border-gov-border/60">
                    <MapPin className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="text-gray-400 block text-[11px]">
                        Office Address
                      </span>
                      <span className="text-gray-700 leading-snug block">
                        Bandra-Kurla Complex (BKC), G Block, Mumbai, MH 400051
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
