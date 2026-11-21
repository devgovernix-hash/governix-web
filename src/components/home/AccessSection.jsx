import {
  BookOpen,
  Building2,
  Check,
  FileSearch,
  FileText,
  Landmark,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { motion } from "motion/react";

const intelligenceSteps = [
  {
    label: "Banker Query",
    detail: "Natural language policy question",
    icon: Search,
  },
  {
    label: "Policy Discovery",
    detail: "Instant lookup across circulars & SOPs",
    icon: FileSearch,
  },
  {
    label: "Regulatory Grounding",
    detail: "RBI & internal policy validation",
    icon: ShieldCheck,
  },
  {
    label: "Clause Attribution",
    detail: "Exact page & circular citation",
    icon: FileText,
  },
  {
    label: "Verified Answer",
    detail: "Deterministic zero-hallucination guidance",
    icon: Sparkles,
  },
];

const intelligenceCards = [
  {
    title: "RBI & Circular Intelligence",
    scope: "Real-time regulatory & circular discovery",
    badge: "99.8% precision",
    icon: BookOpen,
    features: [
      "RBI Master Directions & Circulars",
      "KYC, AML & Customer Due Diligence",
      "FEMA & Trade Finance Directives",
      "Circular Revision & Delta Tracking",
    ],
    featureStatuses: [
      "Page cited",
      "Live check",
      "FEMA verified",
      "Auto-updated",
    ],
  },
  {
    title: "Credit & Lending Desk",
    scope: "Instant loan policy & credit guidelines",
    badge: "Zero hallucination",
    icon: Landmark,
    features: [
      "Retail & Home Loan Eligibility Norms",
      "MSME & Priority Sector Lending (PSL)",
      "LTV Margins & Valuation Guidelines",
      "CIBIL & Credit Bureau Cut-off Rules",
    ],
    featureStatuses: [
      "Policy matched",
      "PSL qualified",
      "LTV verified",
      "Score checked",
    ],
  },
  {
    title: "Branch Banking Operations",
    scope: "Standard operating procedures for branches",
    badge: "100% grounded",
    icon: Building2,
    features: [
      "Account Opening & NRI/NRE Protocols",
      "Locker Operations & Deceased Claims",
      "NEFT, RTGS & Clearing Settlement Rules",
      "Cash Handling & Vault Limit Protocols",
    ],
    featureStatuses: [
      "Step-by-step SOP",
      "Form checklist",
      "Instant TAT",
      "Branch synced",
    ],
  },
];

function AccessSection() {
  return (
    <section id="access" className="access-section">
      <div className="access-inner">
        {/* Section Heading with Entrance Animation */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionIntro
            className="access-intro"
            eyebrow="GOVERNIX BANKING INTELLIGENCE"
            title="Right information. Right answers. Verified knowledge."
            description="Visibility follows your institution: from RBI circulars and lending guidelines to everyday branch banking operations."
          />
        </motion.div>

        {/* 5-Step Banking Intelligence Flow Rail with Animated Connecting Beam */}
        <ol
          className="access-rail relative"
          aria-label="How banking intelligence flows from query to verified answer"
        >
          {/* Animated Connecting Beam over the track line */}
          <div className="absolute top-[27px] left-[10%] right-[10%] h-[2px] pointer-events-none overflow-hidden z-0">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-gov-accent to-gov-accent shadow-[0_0_10px_#f97316]"
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>

          {intelligenceSteps.map(({ label, detail, icon: Icon }, index) => {
            const isFinal = index === intelligenceSteps.length - 1;
            return (
              <motion.li
                key={label}
                className={`access-node${isFinal ? " access-node--final" : ""}`}
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.15 + index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  scale: 1.03,
                  transition: { duration: 0.18 },
                }}
              >
                <motion.span
                  className="access-node-icon"
                  animate={
                    isFinal
                      ? {
                          boxShadow: [
                            "0 0 0 6px rgba(249,115,22,0.18)",
                            "0 0 0 14px rgba(249,115,22,0.06)",
                            "0 0 0 6px rgba(249,115,22,0.18)",
                          ],
                        }
                      : {}
                  }
                  transition={
                    isFinal
                      ? {
                          duration: 2.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                      : {}
                  }
                >
                  <Icon />
                </motion.span>
                <span className="access-node-text">
                  <small>0{index + 1}</small>
                  <b>{label}</b>
                  <em>{detail}</em>
                </span>
              </motion.li>
            );
          })}
        </ol>

        {/* Banking Intelligence Cards with Directional Outerside and Innerside Animations */}
        <div
          className="role-cards"
          role="list"
          aria-label="Core pillars of Governix banking intelligence"
        >
          {intelligenceCards.map(
            (
              { title, scope, icon: Icon, badge, features, featureStatuses },
              cardIndex,
            ) => {
              // Directional entrance: Card 1 from left, Card 2 from center bottom, Card 3 from right
              const initialDirection =
                cardIndex === 0
                  ? { opacity: 0, x: -70, y: 0, scale: 0.95 }
                  : cardIndex === 2
                    ? { opacity: 0, x: 70, y: 0, scale: 0.95 }
                    : { opacity: 0, x: 0, y: 50, scale: 0.93 };

              return (
                <motion.article
                  className="role-card relative overflow-hidden"
                  role="listitem"
                  key={title}
                  initial={initialDirection}
                  whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.18 + cardIndex * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -6,
                    borderColor: "rgba(249,115,22,0.55)",
                    boxShadow:
                      "0 14px 32px -8px rgba(249,115,22,0.18), 0 0 0 1px rgba(249,115,22,0.25)",
                    transition: { duration: 0.22 },
                  }}
                >
                  {/* Outerside Accent Glow Beam along Card Top Edge */}
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gov-accent to-transparent pointer-events-none"
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: 0.35 + cardIndex * 0.14,
                      ease: "easeOut",
                    }}
                  />

                  {/* Card Header with Animated Icon and Precision Badge */}
                  <header className="role-card-head">
                    <motion.span
                      className="role-card-icon"
                      initial={{ scale: 0.75, rotate: -10, opacity: 0 }}
                      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: 0.3 + cardIndex * 0.12,
                        ease: "easeOut",
                      }}
                    >
                      <Icon />
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.34 + cardIndex * 0.12,
                      }}
                    >
                      <b>{title}</b>
                      <small>{scope}</small>
                    </motion.span>
                    <motion.span
                      className="role-card-count"
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.4 + cardIndex * 0.12,
                      }}
                    >
                      {badge}
                    </motion.span>
                  </header>

                  {/* Progressive Innerside Meter Bars */}
                  <div className="role-meter" aria-hidden="true">
                    {[0, 1, 2, 3].map((vIndex) => (
                      <motion.i
                        key={`${title}-meter-${vIndex}`}
                        className="role-meter-bar role-meter-bar--full"
                        initial={{ scaleX: 0, originX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.55,
                          delay: 0.42 + cardIndex * 0.1 + vIndex * 0.09,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    ))}
                  </div>

                  {/* Staggered Feature Items with Dynamic Micro-Animations */}
                  <ul className="role-access-list">
                    {features.map((feature, pIndex) => (
                      <motion.li
                        key={`${title}-${feature}`}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.35,
                          delay: 0.46 + cardIndex * 0.08 + pIndex * 0.06,
                          ease: "easeOut",
                        }}
                        whileHover={{
                          x: 2,
                          transition: { duration: 0.12 },
                        }}
                      >
                        <span>{feature}</span>
                        <motion.span
                          className="access-pill access-pill--full"
                          initial={{ scale: 0.85, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.3,
                            delay: 0.5 + cardIndex * 0.08 + pIndex * 0.06,
                          }}
                        >
                          <motion.span
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                              delay: 0.56 + cardIndex * 0.08 + pIndex * 0.06,
                              type: "spring",
                              stiffness: 400,
                              damping: 15,
                            }}
                            className="inline-flex"
                          >
                            <Check />
                          </motion.span>{" "}
                          {featureStatuses[pIndex]}
                        </motion.span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.article>
              );
            },
          )}
        </div>

        {/* Bottom Security Note with Entrance Animation */}
        <motion.p
          className="access-note"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ShieldCheck className="text-gov-accent" /> Every response is strictly
          grounded in authorized banking circulars, policies, and SOPs with
          clause-level attribution.
        </motion.p>
      </div>
    </section>
  );
}

export default AccessSection;
