import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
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
    hash: "SHA-256 · 0x8F4A..71",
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
    hash: "VAULT-PARTITION · ISOLATED",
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
    hash: "CLEARANCE · LEVEL-4",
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
    hash: "DPDP-ACT · AUDIT-LOGGED",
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
      className="use-cases-section !pt-12 md:!pt-16 !pb-14 overflow-hidden"
    >
      <div className="use-cases-inner max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Section Heading: Enterprise Security & Data Protection with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionIntro
            className="use-cases-intro text-center"
            eyebrow="ENTERPRISE SECURITY & DATA PROTECTION"
            title="Enterprise Security & Data Protection"
            description="Institutional-grade security designed for banking environments—ensuring strict data isolation, controlled access, and complete policy confidentiality."
          />
        </motion.div>

        {/* 4 Topic Pills Bar with Animated Hover & Selection */}
        <motion.div
          className="use-case-pills"
          role="tablist"
          aria-label="Enterprise security and data protection use cases"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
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
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18 }}
              >
                <PillIcon
                  className={`size-4 shrink-0 ${isActive ? "text-gov-accent" : ""}`}
                />
                <span>{item.name}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Spotlight Showcase Container with Directional Split Entrance */}
        <motion.article
          className="use-case-spotlight"
          role="tabpanel"
          initial={{ opacity: 0, y: 32, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.0, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Left Column: Topic Details & Controls (Slides in smoothly from Left) */}
          <motion.div
            className="spotlight-copy"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.95,
              delay: 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.span
              key={`num-${activeIndex}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="spotlight-number"
            >
              0{activeIndex + 1}
            </motion.span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55 }}
                  className="spotlight-label text-gov-accent font-semibold uppercase tracking-wider text-[11px] block"
                >
                  {activeCase.name}
                </motion.span>
                <motion.h3
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08 }}
                  className="text-[22px] sm:text-[26px] font-semibold text-gov-text leading-tight"
                >
                  {activeCase.short}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.16 }}
                  className="text-[13px] sm:text-[14px] text-gov-secondary leading-relaxed"
                >
                  {activeCase.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            <motion.a
              className="spotlight-link inline-flex items-center gap-1.5 text-gov-accent font-semibold text-[13px] hover:opacity-85 transition-opacity mt-4 cursor-pointer"
              href="#documents"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.18 }}
            >
              <span>Explore security architecture</span>
              <ArrowRight className="size-3.5" />
            </motion.a>

            {/* Pagination Controls */}
            <div className="spotlight-controls mt-6">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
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
              </motion.button>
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
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Next security topic"
                onClick={() =>
                  handleSelectCase((activeIndex + 1) % securityUseCases.length)
                }
                className="cursor-pointer hover:border-gov-accent hover:text-gov-accent transition-colors"
              >
                <ChevronRight />
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Layered Security Sheet Visual with Unique Cryptographic Scanner & Floating 3D Cards */}
          <motion.div
            className="spotlight-visual relative"
            initial={{ opacity: 0, x: 45, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            {/* Unique Ambient 3D Floating Back Sheet */}
            <motion.div
              animate={{ rotate: [-6, -4, -6], y: [10, 6, 10] }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="spotlight-sheet spotlight-sheet--back"
            />

            {/* Unique Ambient 3D Floating Mid Sheet */}
            <motion.div
              animate={{ rotate: [3, 5, 3], y: [4, 8, 4] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="spotlight-sheet spotlight-sheet--mid"
            />

            {/* Front Interactive Security Document */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.document}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="spotlight-sheet spotlight-sheet--front relative overflow-hidden"
              >
                {/* Sheet Top Header */}
                <div className="sheet-head">
                  <motion.span
                    className="sheet-icon"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <ActiveCaseIcon className="size-5" />
                  </motion.span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <small className="text-gov-muted font-mono tracking-wider text-[9px]">
                        GOVERNED SECURITY PROTOCOL
                      </small>
                      <span className="text-[8.5px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-semibold">
                        {activeCase.hash}
                      </span>
                    </div>
                    <b className="truncate block mt-0.5 text-gov-text font-semibold text-[13px] sm:text-[14px]">
                      {activeCase.document}
                    </b>
                  </div>
                </div>

                {/* Animated Placeholder Lines */}
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i className="sheet-line--short" />
                </div>

                {/* Security Highlight Box */}
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="sheet-highlight"
                >
                  <span className="text-gov-accent font-semibold">
                    {activeCase.section}
                  </span>
                  <p>{activeCase.highlight}</p>
                </motion.div>

                {/* Lower Placeholder Lines */}
                <div className="sheet-lines">
                  <i />
                  <i className="sheet-line--short" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dynamic Security Badge 1: Top Right (Ambient Floating + Pulsing Radar) */}
            <motion.span
              key={`src-${activeCase.badgeSource}`}
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{
                opacity: 1,
                y: [0, -5, 0],
                scale: 1,
              }}
              transition={{
                y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 0.4 },
              }}
              whileHover={{ scale: 1.06 }}
              className="spotlight-badge spotlight-badge--source cursor-default"
            >
              <span className="relative flex size-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
              </span>
              <FileCheck2 className="size-3.5 text-emerald-600" />
              <span>{activeCase.badgeSource}</span>
            </motion.span>

            {/* Dynamic Security Badge 2: Bottom Left (Ambient Floating + Pulsing Radar) */}
            <motion.span
              key={`role-${activeCase.badgeRole}`}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{
                opacity: 1,
                y: [-5, 2, -5],
                scale: 1,
              }}
              transition={{
                y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 0.4 },
              }}
              whileHover={{ scale: 1.06 }}
              className="spotlight-badge spotlight-badge--role cursor-default"
            >
              <span className="relative flex size-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gov-accent opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-gov-accent" />
              </span>
              <LockKeyhole className="size-3.5 text-gov-accent" />
              <span>{activeCase.badgeRole}</span>
            </motion.span>
          </motion.div>
        </motion.article>
      </div>
    </section>
  );
}

export default UseCasesSection;
