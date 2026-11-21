import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FileCheck2,
  FileClock,
  FileText,
  FolderOpen,
  KeyRound,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { motion } from "motion/react";

// Platform benefits requested by the user + supporting institutional tiles
const platformBenefits = [
  {
    num: "01",
    title: "Faster information discovery",
    text: "Sub-second natural language query across thousands of circulars, Master Directions, and SOPs with zero hallucination.",
    icon: Search,
    variant: "feature",
  },
  {
    num: "02",
    title: "Better policy visibility",
    text: "Eliminate regulatory blind spots with transparent version lineage, active circular alerts, and complete branch-wide traceability.",
    icon: Eye,
    variant: "plain",
  },
  {
    num: "03",
    title: "Organized documentation",
    text: "Centralize institutional policies, banking notices, SOPs, forms, and manuals in one structured, governed library.",
    icon: FolderOpen,
    variant: "plain",
  },
  {
    num: "04",
    title: "Improved operational efficiency",
    text: "Reduce audit prep from weeks to seconds and eliminate repetitive manual policy inquiries across branch banking desks.",
    icon: TrendingUp,
    variant: "plain",
  },
  {
    num: "05",
    title: "Reliable knowledge access",
    text: "100% deterministic answers grounded directly in verified banking documentation with clause and page-level source citations.",
    icon: FileCheck2,
    variant: "plain",
  },
  {
    num: "06",
    title: "Zero-Hallucination Banking Intelligence",
    text: "Ask complex operational questions in plain language and receive audited answers verified against active regulatory repositories.",
    icon: Sparkles,
    variant: "highlight",
  },
  {
    num: "07",
    title: "Document version control",
    text: "Every approved revision is recorded with full historical lineage, effective dates, and automated diff comparisons.",
    icon: FileClock,
    variant: "plain",
  },
  {
    num: "08",
    title: "Role-based document access",
    text: "Visibility follows responsibility—ensuring teams only access authorized circulars and procedural documents.",
    icon: KeyRound,
    variant: "plain",
  },
];

function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="capabilities-section !pt-12 md:!pt-16 !pb-14"
    >
      <div className="capabilities-inner max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Section Heading: Why Governix - Highlight platform benefits with Smooth Scroll Entrance */}
        <motion.div
          className="capabilities-head"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionIntro
            eyebrow="WHY GOVERNIX"
            title="Highlight platform benefits"
            description="A considered set of capabilities built around institutional knowledge, speed, and regulatory accountability."
          />
          <motion.div
            className="capabilities-head-side"
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.85,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              Discover how banking teams accelerate information discovery,
              ensure total policy visibility, and access verified institutional
              clarity.
            </motion.p>
            <motion.a
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
              className="text-link inline-flex items-center gap-1.5 text-gov-accent font-semibold hover:opacity-85 transition-opacity"
              href="#contact"
            >
              <span>Talk to our team</span>
              <ArrowRight className="size-3.5" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Bento Grid with Preserved Layout, Calibrated Spacing & Dedicated Text Animations */}
        <div className="bento-grid">
          {platformBenefits.map(
            ({ num, title, text, icon: Icon, variant }, index) => {
              // Directional scroll entrance: Left for Card 01, Right for 02-05, Up for 06-08
              const isFeature = variant === "feature";
              const isHighlight = variant === "highlight";
              const isRightColumn = index >= 1 && index <= 4;

              const initialX = isFeature ? -45 : isRightColumn ? 35 : 0;
              const initialY = isHighlight
                ? 30
                : isRightColumn
                  ? 16
                  : isFeature
                    ? 0
                    : 26;

              // Calibrated gentle stagger delays
              const cardDelay = isFeature
                ? 0.08
                : isRightColumn
                  ? 0.14 + (index - 1) * 0.09
                  : isHighlight
                    ? 0.22
                    : 0.32 + (index - 6) * 0.09;

              const cardDuration = isFeature ? 1.15 : isHighlight ? 1.05 : 1.0;

              return (
                <motion.article
                  key={title}
                  initial={{
                    opacity: 0,
                    x: initialX,
                    y: initialY,
                    scale: isFeature || isHighlight ? 0.98 : 1,
                  }}
                  whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: cardDuration,
                    delay: cardDelay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{
                    y: -5,
                    boxShadow: isHighlight
                      ? "0 22px 45px -12px rgba(249,115,22,0.35)"
                      : "0 22px 42px -15px rgba(249,115,22,0.14), 0 0 0 1px rgba(249,115,22,0.25)",
                    transition: { duration: 0.22 },
                  }}
                  className={`bento-tile bento-tile--${variant} ${
                    isFeature ? "!py-5 !gap-3" : ""
                  }`}
                >
                  <div className="bento-tile-top">
                    <motion.span
                      className="bento-icon"
                      whileHover={{ scale: 1.1, rotate: 6 }}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 22,
                      }}
                    >
                      <Icon />
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: cardDelay + 0.1 }}
                      className="bento-number"
                    >
                      {num}
                    </motion.span>
                  </div>

                  {/* Tile 01 Feature Visual: Balanced Vertical Rhythm (Small Amount of Space Removed) */}
                  {isFeature && (
                    <div
                      className="bento-visual !flex-initial w-full space-y-2.5 my-auto"
                      aria-hidden="true"
                    >
                      {/* Filter Category Tabs */}
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.7,
                          delay: 0.32,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[10px] font-medium text-gov-muted"
                      >
                        <span className="px-2.5 py-0.5 rounded-full bg-gov-accent text-white font-semibold flex items-center gap-1 shrink-0 shadow-2xs">
                          <Sparkles className="size-2.5" /> All Banking Corpus
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-gov-border text-gov-secondary shrink-0">
                          Master Directions
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-gov-border text-gov-secondary shrink-0">
                          Circulars
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-gov-border text-gov-secondary shrink-0">
                          SOPs
                        </span>
                      </motion.div>

                      {/* Search Query Bar with Animated Input Text */}
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: 0.42,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="flex items-center gap-2.5 p-2.5 sm:p-3 rounded-xl bg-white border border-gov-border shadow-xs w-full"
                      >
                        <span className="size-6 rounded-md bg-gov-soft flex items-center justify-center text-gov-accent shrink-0">
                          <Search className="size-3.5" />
                        </span>
                        <motion.span
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.75,
                            delay: 0.5,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="text-[11.5px] font-medium text-gov-text truncate"
                        >
                          "What is the permissible LTV ceiling for housing
                          loans?"
                        </motion.span>
                        <div className="ml-auto flex items-center gap-1 text-[9.5px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 shrink-0">
                          <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
                          <span>0.18s</span>
                        </div>
                      </motion.div>

                      {/* Instant Grounded Result Preview (Fills natural space with authentic banking clauses) */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.85,
                          delay: 0.52,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="p-3 sm:p-3.5 rounded-xl bg-white border border-gov-border shadow-xs space-y-2 text-left w-full"
                      >
                        <div className="flex items-center justify-between pb-1.5 border-b border-gov-border/60">
                          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gov-accent uppercase tracking-wider">
                            <CheckCircle2 className="size-3.5 text-emerald-600" />
                            <span>Grounded Regulatory Match</span>
                          </div>
                          <span className="text-[9.5px] font-mono text-gov-muted bg-gov-background px-2 py-0.5 rounded border border-gov-border">
                            RBI Master Direction · Clause 4.2.1
                          </span>
                        </div>

                        {/* Dual Clause Grounding (Removes empty space gracefully) */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.6 }}
                          className="space-y-1 text-[11px] text-gov-secondary leading-snug font-medium"
                        >
                          <div className="flex items-start gap-1.5">
                            <span className="size-1 rounded-full bg-gov-accent mt-1.5 shrink-0" />
                            <span>
                              <strong className="text-gov-text">
                                75% LTV Cap:
                              </strong>{" "}
                              Strictly enforced for individual residential
                              housing loans exceeding ₹75 Lakhs.
                            </span>
                          </div>
                          <div className="flex items-start gap-1.5">
                            <span className="size-1 rounded-full bg-gov-accent mt-1.5 shrink-0" />
                            <span>
                              <strong className="text-gov-text">
                                Dual Valuation:
                              </strong>{" "}
                              Two independent empaneled valuation reports
                              required for assets &gt; ₹1 Crore.
                            </span>
                          </div>
                        </motion.div>

                        <div className="flex items-center justify-between pt-1.5 text-[10px] text-gov-muted border-t border-gov-border/40">
                          <span className="flex items-center gap-1 text-emerald-700 font-medium">
                            <FileText className="size-3" /> Page 19 Attribution
                          </span>
                          <span className="text-[9.5px] font-mono bg-gov-soft px-1.5 py-0.5 rounded text-gov-accent font-semibold">
                            100% Policy Grounded
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  )}

                  {/* Tile 06 Highlight Visual: Zero-Hallucination Query Prompt */}
                  {isHighlight && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: 0.38,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="bento-prompt"
                      aria-hidden="true"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Search className="size-3.5 text-gov-accent shrink-0" />
                        <motion.span
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.75, delay: 0.45 }}
                          className="truncate"
                        >
                          "What is the priority sector lending target?"
                        </motion.span>
                      </div>
                      <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded shrink-0">
                        40% ANBC · Clause 3.1
                      </span>
                    </motion.div>
                  )}

                  {/* Dedicated Text Animation Block (Distinct animated entrance for Title & Description) */}
                  <div className="bento-copy">
                    <motion.h3
                      initial={{ opacity: 0, y: 12, x: -4 }}
                      whileInView={{ opacity: 1, y: 0, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: cardDelay + 0.16,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {title}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.85,
                        delay: cardDelay + 0.24,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {text}
                    </motion.p>
                  </div>
                </motion.article>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}

export default CapabilitiesSection;
