import { useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  KeyRound,
  LockKeyhole,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { motion, AnimatePresence } from "motion/react";

// The 4 Enterprise Security & Data Protection topics requested by user
export const securityUseCases = [
  {
    name: "Secure document access",
    short: "Encrypted, cryptographic document protection.",
    document: "Document Cryptographic Protection Protocol",
    description:
      "Every institutional policy, circular, and credit dossier is protected with AES-256 encryption at rest and TLS 1.3 in transit with cryptographic access verification.",
    icon: LockKeyhole,
    badgeSource: "AES-256 Encrypted",
    badgeRole: "Zero-Trust Verified",
    section: "Section 2.1 — Access Protocol",
    highlight:
      "All document transfers and queries require verified cryptographic authorization. Unauthenticated access attempts are blocked and logged immediately.",
  },
  {
    name: "Organization-level data isolation",
    short: "Strict multi-tenant cryptographic partitions.",
    document: "Multi-Tenant Data Segregation Architecture",
    description:
      "Logical and storage-level segregation guarantees complete data isolation across independent institutions, regional zones, and departments with zero cross-boundary leakage.",
    icon: ShieldCheck,
    badgeSource: "Air-Gapped Vault",
    badgeRole: "Multi-Tenant Isolated",
    section: "Section 4.3 — Partition Governance",
    highlight:
      "Institutional corpora and vector embeddings reside in dedicated cryptographic partitions with strict hardware-level data isolation.",
  },
  {
    name: "Controlled information access",
    short: "Need-to-know disclosure & role-gated queries.",
    document: "Role-Based Clearance & Disclosure Framework",
    description:
      "Officers only receive answers derived from documents within their authorized security clearance. Proprietary clauses remain strictly confidential.",
    icon: KeyRound,
    badgeSource: "Role-Filtered",
    badgeRole: "Need-to-Know Gate",
    section: "Section 5.2 — Grounded Boundary Check",
    highlight:
      "Automated access enforcement filters out non-permitted documents before retrieval generation occurs, preventing any unauthorized disclosure.",
  },
  {
    name: "Protected banking information",
    short: "Automated PII masking & audit compliance.",
    document: "Banking Information Protection & DPDP Standards",
    description:
      "Built for RBI cybersecurity guidelines and DPDP compliance with real-time customer PII redaction, immutable tamper-evident logs, and zero telemetry egress.",
    icon: FileCheck2,
    badgeSource: "RBI Cyber Compliant",
    badgeRole: "PII Masked & Audited",
    section: "Section 1.8 — Confidentiality Mandate",
    highlight:
      "Automatic redaction strips account numbers, PAN, and Aadhaar identifiers before query processing, ensuring complete regulatory compliance.",
  },
];

function UseCasesSection({ activeUseCase = 0, setActiveUseCase }) {
  const [internalActiveCase, setInternalActiveCase] = useState(0);

  const activeIndex =
    typeof activeUseCase === "number" && setActiveUseCase
      ? activeUseCase % securityUseCases.length
      : internalActiveCase;

  const handleSelectCase = (index) => {
    if (setActiveUseCase) {
      setActiveUseCase(index);
    } else {
      setInternalActiveCase(index);
    }
  };

  const activeCase = securityUseCases[activeIndex] ?? securityUseCases[0];
  const ActiveCaseIcon = activeCase.icon;

  return (
    <section
      id="use-cases"
      className="use-cases-section !pt-12 md:!pt-16 !pb-14"
    >
      <div className="use-cases-inner max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Section Heading: Enterprise Security & Data Protection */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionIntro
            className="use-cases-intro text-center"
            eyebrow="ENTERPRISE SECURITY & DATA PROTECTION"
            title="Enterprise Security & Data Protection"
            description="Institutional-grade security designed for banking environments—ensuring strict data isolation, controlled access, and complete policy confidentiality."
          />
        </motion.div>

        {/* 4 Topic Pills Bar */}
        <motion.div
          className="use-case-pills"
          role="tablist"
          aria-label="Enterprise security and data protection use cases"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {securityUseCases.map((item, index) => {
            const PillIcon = item.icon;
            const isActive = activeIndex === index;
            return (
              <motion.button
                key={item.name}
                className={`use-case-pill${isActive ? " use-case-pill--active" : ""}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCase(index)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
              >
                <PillIcon className="size-4 shrink-0" />
                <span>{item.name}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Spotlight Showcase Container with Preserved Layout */}
        <motion.article
          className="use-case-spotlight"
          role="tabpanel"
          initial={{ opacity: 0, y: 30, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Left Column: Topic Details & Controls */}
          <div className="spotlight-copy">
            <span className="spotlight-number">0{activeIndex + 1}</span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                <span className="spotlight-label text-gov-accent font-semibold uppercase tracking-wider text-[11px] block">
                  {activeCase.name}
                </span>
                <h3 className="text-[22px] sm:text-[26px] font-semibold text-gov-text leading-tight">
                  {activeCase.short}
                </h3>
                <p className="text-[13px] sm:text-[14px] text-gov-secondary leading-relaxed">
                  {activeCase.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <motion.a
              className="spotlight-link inline-flex items-center gap-1.5 text-gov-accent font-semibold text-[13px] hover:opacity-85 transition-opacity mt-4"
              href="#documents"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.18 }}
            >
              <span>Explore security architecture</span>
              <ArrowRight className="size-3.5" />
            </motion.a>

            {/* Pagination Controls */}
            <div className="spotlight-controls mt-6">
              <button
                aria-label="Previous security topic"
                onClick={() =>
                  handleSelectCase(
                    (activeIndex + securityUseCases.length - 1) %
                      securityUseCases.length,
                  )
                }
                className="cursor-pointer hover:border-gov-accent hover:text-gov-accent transition-colors"
              >
                <ChevronLeft />
              </button>
              <div className="spotlight-dots" aria-hidden="true">
                {securityUseCases.map((item, index) => (
                  <i
                    key={item.name}
                    className={`cursor-pointer ${
                      activeIndex === index ? "spotlight-dot--active" : ""
                    }`}
                    onClick={() => handleSelectCase(index)}
                  />
                ))}
              </div>
              <button
                aria-label="Next security topic"
                onClick={() =>
                  handleSelectCase((activeIndex + 1) % securityUseCases.length)
                }
                className="cursor-pointer hover:border-gov-accent hover:text-gov-accent transition-colors"
              >
                <ChevronRight />
              </button>
            </div>
          </div>

          {/* Right Column: Layered Security Sheet Visual */}
          <div className="spotlight-visual" aria-hidden="true">
            <div className="spotlight-sheet spotlight-sheet--back" />
            <div className="spotlight-sheet spotlight-sheet--mid" />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.document}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="spotlight-sheet spotlight-sheet--front"
              >
                <div className="sheet-head">
                  <span className="sheet-icon">
                    <ActiveCaseIcon className="size-5" />
                  </span>
                  <span>
                    <small>GOVERNED SECURITY RECORD</small>
                    <b>{activeCase.document}</b>
                  </span>
                </div>
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i className="sheet-line--short" />
                </div>
                <div className="sheet-highlight">
                  <span>{activeCase.section}</span>
                  <p>{activeCase.highlight}</p>
                </div>
                <div className="sheet-lines">
                  <i />
                  <i className="sheet-line--short" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dynamic Security Badges */}
            <motion.span
              key={`src-${activeCase.badgeSource}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="spotlight-badge spotlight-badge--source"
            >
              <FileCheck2 className="size-3.5 text-emerald-600" />
              <span>{activeCase.badgeSource}</span>
            </motion.span>

            <motion.span
              key={`role-${activeCase.badgeRole}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="spotlight-badge spotlight-badge--role"
            >
              <LockKeyhole className="size-3.5 text-gov-accent" />
              <span>{activeCase.badgeRole}</span>
            </motion.span>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default UseCasesSection;
