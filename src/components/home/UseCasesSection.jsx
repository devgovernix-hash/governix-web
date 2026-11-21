import { useState, useEffect, useRef } from "react";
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
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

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
  const [direction, setDirection] = useState(1);
  const [progressPercent, setProgressPercent] = useState(0);
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const isManualInteracting = useRef(false);
  const lastScrollTime = useRef(0);
  const manualTimeoutRef = useRef(null);

  const activeIndex =
    typeof activeUseCase === "number" && setActiveUseCase
      ? activeUseCase % securityUseCases.length
      : internalActiveCase;

  const handleSelectCase = (index, dir = 1) => {
    setDirection(dir);
    if (setActiveUseCase) {
      setActiveUseCase(index);
    } else {
      setInternalActiveCase(index);
    }
  };

  // Scroll-linked progress: Tracks scroll through the section to automatically change topics on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const isInView = useInView(stickyRef, { amount: 0.2 });

  // When user is scrolling down, automatically change the active topic based on scroll position
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    lastScrollTime.current = Date.now();
    if (isManualInteracting.current) return;

    // Latest goes from 0.0 to 1.0 through the 4 topics
    const clamped = Math.max(0, Math.min(0.999, latest));
    const targetIndex = Math.floor(clamped * securityUseCases.length);

    if (targetIndex !== activeIndex) {
      handleSelectCase(targetIndex, targetIndex > activeIndex ? 1 : -1);
    }
  });

  // Auto-scroll / auto-cycle timer: when stationary in view, smoothly advance to next topic every 3.5s
  useEffect(() => {
    if (!isInView) return;

    const intervalTime = 3500;
    const stepTime = 50;
    let elapsed = 0;

    const timer = setInterval(() => {
      // If user recently scrolled (< 1200ms ago) or manually clicked, pause timer tick
      if (
        isManualInteracting.current ||
        Date.now() - lastScrollTime.current < 1200
      ) {
        elapsed = 0;
        setProgressPercent(0);
        return;
      }

      elapsed += stepTime;
      const pct = Math.min(100, (elapsed / intervalTime) * 100);
      setProgressPercent(pct);

      if (elapsed >= intervalTime) {
        elapsed = 0;
        setProgressPercent(0);
        const nextIndex = (activeIndex + 1) % securityUseCases.length;
        handleSelectCase(nextIndex, 1);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, activeIndex]);

  const onManualChange = (index) => {
    isManualInteracting.current = true;
    setProgressPercent(0);
    if (manualTimeoutRef.current) clearTimeout(manualTimeoutRef.current);
    manualTimeoutRef.current = setTimeout(() => {
      isManualInteracting.current = false;
    }, 1500);

    const dir = index >= activeIndex ? 1 : -1;
    handleSelectCase(index, dir);
  };

  const activeCase = securityUseCases[activeIndex] ?? securityUseCases[0];
  const ActiveCaseIcon = activeCase.icon;

  return (
    <section
      id="use-cases"
      ref={containerRef}
      className="use-cases-section relative !p-0 bg-gov-soft"
    >
      {/* Scroll track allows smooth pinned scroll-driven progression across topics */}
      <div className="relative h-[240vh] md:h-[280vh]">
        {/* Sticky viewport container pins the card while scrolling down */}
        <div
          ref={stickyRef}
          className="sticky top-10 md:top-14 min-h-[calc(100vh-2.5rem)] flex flex-col justify-center py-6 px-4 sm:px-6 md:px-8 overflow-hidden"
        >
          <div className="use-cases-inner max-w-[1380px] mx-auto w-full">
            {/* Section Heading: Enterprise Security & Data Protection with Scroll Entrance */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionIntro
                className="use-cases-intro text-center"
                eyebrow="ENTERPRISE SECURITY & DATA PROTECTION"
                title="Enterprise Security & Data Protection"
                description="Institutional-grade security designed for banking environments—ensuring strict data isolation, controlled access, and complete policy confidentiality."
              />
            </motion.div>

            {/* 4 Topic Pills Bar with Staggered Ripple Entrance on First Load */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="use-case-pills relative"
              role="tablist"
              aria-label="Enterprise security and data protection use cases"
            >
              {securityUseCases.map((item, index) => {
                const PillIcon = item.icon;
                const isActive = activeIndex === index;
                return (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.18 + index * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -2, transition: { duration: 0.18 } }}
                    whileTap={{ scale: 0.97 }}
                    className={`use-case-pill relative overflow-hidden transition-colors ${
                      isActive
                        ? "!text-white !border-gov-accent font-semibold shadow-sm shadow-gov-accent/25"
                        : "text-gov-secondary hover:text-gov-text hover:border-gov-accent"
                    }`}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onManualChange(index)}
                  >
                    {/* Fluid sliding active orange backdrop */}
                    {isActive && (
                      <motion.div
                        layoutId="activeSecurityPill"
                        className="absolute inset-0 bg-gov-accent z-0"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-2">
                      <PillIcon
                        className={`size-4 shrink-0 transition-colors ${
                          isActive ? "!text-white" : "text-gov-accent"
                        }`}
                      />
                      <span>{item.name}</span>
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Spotlight Showcase Container with 3D Depth Card Entrance on First Load */}
            <motion.article
              className="use-case-spotlight mt-6"
              role="tabpanel"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 1.05,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Left Column: Topic Details & Controls (Slides in smoothly from Left on First Load) */}
              <motion.div
                className="spotlight-copy"
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.95,
                  delay: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* Topic Number with Vertical Flip Entrance */}
                <div className="overflow-hidden h-[76px] flex items-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={`num-${activeIndex}`}
                      initial={{ y: direction > 0 ? 30 : -30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: direction > 0 ? -30 : 30, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      className="spotlight-number select-none"
                    >
                      0{activeIndex + 1}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeCase.name}
                    initial={{
                      opacity: 0,
                      x: direction > 0 ? 28 : -28,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{
                      opacity: 0,
                      x: direction > 0 ? -28 : 28,
                    }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3 min-h-[140px]"
                  >
                    <span className="spotlight-label text-gov-accent font-semibold uppercase tracking-wider text-[11px] block">
                      {activeCase.name}
                    </span>
                    <h3 className="text-[22px] sm:text-[26px] font-semibold text-gov-text leading-tight">
                      {activeCase.short}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] text-gov-secondary leading-relaxed max-w-[500px]">
                      {activeCase.description}
                    </p>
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
                <div className="spotlight-controls mt-6 flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label="Previous security topic"
                    onClick={() =>
                      onManualChange(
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
                        className={`cursor-pointer transition-all ${
                          activeIndex === index
                            ? "spotlight-dot--active !w-6 !bg-gov-accent"
                            : "hover:bg-gov-secondary"
                        }`}
                        onClick={() => onManualChange(index)}
                      />
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label="Next security topic"
                    onClick={() =>
                      onManualChange(
                        (activeIndex + 1) % securityUseCases.length,
                      )
                    }
                    className="cursor-pointer hover:border-gov-accent hover:text-gov-accent transition-colors"
                  >
                    <ChevronRight />
                  </motion.button>
                </div>
              </motion.div>

              {/* Right Column: Layered Security Sheet Visual with Coordinated Right-Slide Entrance */}
              <motion.div
                className="spotlight-visual relative"
                aria-hidden="true"
                initial={{ opacity: 0, x: 38, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.0,
                  delay: 0.26,
                  ease: [0.16, 1, 0.3, 1],
                }}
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

                {/* Front Clean Interactive Security Document */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeCase.document}
                    initial={{
                      opacity: 0,
                      scale: 0.95,
                      y: direction > 0 ? 18 : -18,
                    }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      scale: 0.97,
                      y: direction > 0 ? -16 : 16,
                    }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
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
                      transition={{ duration: 0.35, delay: 0.1 }}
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
                  initial={{ opacity: 0, scale: 0.85, y: -12 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -6, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.35 },
                    scale: {
                      type: "spring",
                      stiffness: 350,
                      damping: 20,
                      delay: 0.35,
                    },
                    y: {
                      duration: 4.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    },
                  }}
                  whileHover={{ scale: 1.08 }}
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
                  initial={{ opacity: 0, scale: 0.85, y: 12 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [-4, 3, -4],
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.42 },
                    scale: {
                      type: "spring",
                      stiffness: 350,
                      damping: 20,
                      delay: 0.42,
                    },
                    y: {
                      duration: 4.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    },
                  }}
                  whileHover={{ scale: 1.08 }}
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
        </div>
      </div>
    </section>
  );
}

export default UseCasesSection;
