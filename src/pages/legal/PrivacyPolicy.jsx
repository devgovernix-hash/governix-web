import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ShieldCheck,
  EyeOff,
  Server,
  Cpu,
  Lock,
  CheckCircle2,
  XCircle,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  FileText,
} from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main
      id="top"
      className="governix-site bg-[#fbfbfe] text-gov-text min-h-screen select-none"
    >
      {/* Ambient Lighting */}
      <div
        className="pointer-events-none absolute top-12 right-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.04),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Hero Header */}
      <section className="relative z-10 pt-16 sm:pt-20 pb-10 border-b border-gov-border/60">
        <div className="mx-auto w-[min(calc(100%_-_32px),1100px)] px-2 sm:px-4">
          <div className="text-left space-y-3.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
              <ShieldCheck className="size-3.5 text-gov-accent" />
              <span>DATA GOVERNANCE & PRIVACY</span>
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
              Privacy <span className="text-gov-accent font-medium">Policy</span>
            </h1>

            <p className="text-[14.5px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal">
              How Governix safeguards banking intelligence, internal regulatory
              documents, and customer privacy under a strict zero-retention
              architecture.
            </p>

            <div className="pt-2 flex items-center gap-4 text-[12px] font-mono text-gray-400">
              <span className="flex items-center gap-1.5">
                <Clock className="size-3 text-gov-accent" />
                <span>Last updated: November 2026</span>
              </span>
              <span>·</span>
              <span>Version 3.0</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Clean, concise cards */}
      <section className="relative z-10 py-12 sm:py-16">
        <div className="mx-auto w-[min(calc(100%_-_32px),1100px)] px-2 sm:px-4 space-y-10 sm:space-y-12">
          {/* 1. Four Core Privacy Commitments */}
          <div className="space-y-4 text-left">
            <h2
              style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
              className="text-[20px] sm:text-[22px] text-[#17181a] tracking-tight"
            >
              Our Core Privacy Commitments
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-gray-200/90 shadow-xs space-y-2.5">
                <div className="size-9 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center border border-gov-accent/20">
                  <EyeOff className="size-4.5" />
                </div>
                <h3
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                  className="text-[15px] text-[#17181a]"
                >
                  Zero Model Training
                </h3>
                <p className="text-[13px] text-gray-500 leading-relaxed font-normal">
                  Your bank's circulars, operational SOPs, and user queries are
                  never used to train, retrain, or improve public foundation
                  models.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-gray-200/90 shadow-xs space-y-2.5">
                <div className="size-9 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center border border-gov-accent/20">
                  <Server className="size-4.5" />
                </div>
                <h3
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                  className="text-[15px] text-[#17181a]"
                >
                  100% Indian Data Localization
                </h3>
                <p className="text-[13px] text-gray-500 leading-relaxed font-normal">
                  All vector embeddings, document indices, and audit records
                  remain strictly within sovereign Indian borders, compliant
                  with RBI mandates.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-gray-200/90 shadow-xs space-y-2.5">
                <div className="size-9 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center border border-gov-accent/20">
                  <Cpu className="size-4.5" />
                </div>
                <h3
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                  className="text-[15px] text-[#17181a]"
                >
                  Ephemeral Query Memory
                </h3>
                <p className="text-[13px] text-gray-500 leading-relaxed font-normal">
                  Queries are processed exclusively in volatile RAM during
                  inference and immediately purged with zero long-term disk
                  persistence.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-gray-200/90 shadow-xs space-y-2.5">
                <div className="size-9 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center border border-gov-accent/20">
                  <Lock className="size-4.5" />
                </div>
                <h3
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                  className="text-[15px] text-[#17181a]"
                >
                  BYOK Hardware HSM Custody
                </h3>
                <p className="text-[13px] text-gray-500 leading-relaxed font-normal">
                  FIPS 140-3 Hardware Security Module isolation. Your
                  institution maintains exclusive custody of encryption keys
                  (AES-256 GCM).
                </p>
              </div>
            </div>
          </div>

          {/* 2. Clear Comparison: What We Process vs What We Never Touch */}
          <div className="space-y-4 text-left">
            <h2
              style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
              className="text-[20px] sm:text-[22px] text-[#17181a] tracking-tight"
            >
              Data Handling Overview
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Processed */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-emerald-200/80 shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="size-4.5" />
                  <span
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[14.5px]"
                  >
                    What We Process
                  </span>
                </div>
                <ul className="space-y-2.5 text-[13px] text-gray-600 font-normal">
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>
                      Internal bank policies, credit manuals, and RBI circulars
                      uploaded by your administrators.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>
                      Compliance queries submitted by authorized bank officers
                      during active sessions.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>
                      Tamper-proof audit logs (timestamps and citation
                      references) for regulatory vigilance.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Never Touched */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-gray-200 shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-gray-800">
                  <XCircle className="size-4.5 text-red-500" />
                  <span
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[14.5px]"
                  >
                    What We Never Touch
                  </span>
                </div>
                <ul className="space-y-2.5 text-[13px] text-gray-600 font-normal">
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    <span>
                      Customer account passwords, net-banking credentials, or
                      debit/credit card PINs.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    <span>
                      Direct financial ledger write operations (our Core Banking
                      connectors are strictly read-only).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    <span>
                      Unmasked personal identification data outside approved
                      regulatory scope.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3. Regulatory Alignment Pills */}
          <div className="space-y-4 text-left">
            <h2
              style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
              className="text-[20px] sm:text-[22px] text-[#17181a] tracking-tight"
            >
              Statutory Alignment
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-white border border-gray-200 text-left space-y-1">
                <span className="text-[12px] font-mono font-bold text-gov-accent uppercase">
                  DPDP Act 2023
                </span>
                <p className="text-[12.5px] text-gray-500">
                  Compliant with Data Fiduciary & Processor governance mandates.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-gray-200 text-left space-y-1">
                <span className="text-[12px] font-mono font-bold text-gov-accent uppercase">
                  RBI Master Directions
                </span>
                <p className="text-[12.5px] text-gray-500">
                  Full adherence to IT Governance and Outsourcing supervisory
                  standards.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-gray-200 text-left space-y-1">
                <span className="text-[12px] font-mono font-bold text-gov-accent uppercase">
                  ISO 27001 & SOC 2
                </span>
                <p className="text-[12.5px] text-gray-500">
                  Quarterly third-party audits and enterprise vulnerability
                  testing.
                </p>
              </div>
            </div>
          </div>

          {/* 4. DPO Grievance & Inquiries Card */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-gray-200 shadow-xs text-left space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div>
                <h3
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                  className="text-[16px] text-[#17181a]"
                >
                  Data Protection Officer (DPO) Contact
                </h3>
                <p className="text-[12.5px] text-gray-400">
                  For institutional privacy inquiries, audit verification, or
                  statutory requests.
                </p>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
                Response SLA: &lt; 48 hours
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
              <div className="flex items-start gap-2.5">
                <Mail className="size-4 text-gov-accent shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-400 block text-[11px]">
                    Direct Email
                  </span>
                  <a
                    href="mailto:dpo@governix.ai"
                    className="text-gov-accent font-medium hover:underline font-mono"
                  >
                    dpo@governix.ai
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="size-4 text-gov-accent shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-400 block text-[11px]">
                    Office Address
                  </span>
                  <span className="text-gray-700">
                    Bandra-Kurla Complex (BKC), G Block, Mumbai, MH 400051
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
