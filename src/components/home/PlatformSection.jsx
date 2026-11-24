import {
  ArrowRight,
  ArrowUpRight,
  FileSearch,
  FileText,
  Layers3,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const bankingChallenges = [
  {
    title: "Scattered banking information.",
    text: "Fragmented policies across branches, emails, and legacy shared drives are unified into one verified institutional knowledge base.",
    icon: Layers3,
    symbolBg: "var(--gov-soft)",
    symbolColor: "var(--gov-accent)",
    target: "#documents",
  },
  {
    title: "Complex documentation.",
    text: "Lengthy RBI Master Directions, lending frameworks, and multi-page circulars are structured into clear, readable, and queryable knowledge.",
    icon: FileText,
    symbolBg: "var(--gov-background)",
    symbolColor: "var(--gov-accent)",
    target: "#documents",
  },
  {
    title: "Manual policy searching.",
    text: "Eliminate hours spent manually scanning PDF circulars with instant lookup and exact page, clause, and paragraph citations.",
    icon: FileSearch,
    symbolBg: "color-mix(in oklab, var(--gov-success) 12%, var(--gov-surface))",
    symbolColor: "var(--gov-success)",
    target: "#workflow",
  },
  {
    title: "Compliance management difficulties.",
    text: "Stay ahead of regulatory updates and audit requirements with automated circular tracking, version control, and zero-hallucination verification.",
    icon: ShieldCheck,
    symbolBg: "color-mix(in oklab, #3b82f6 12%, var(--gov-surface))",
    symbolColor: "#2563eb",
    target: "#access",
  },
  {
    title: "Slow operational processes.",
    text: "Accelerate turnaround time across loan underwriting, branch customer desks, and cross-team policy inquiries.",
    icon: Zap,
    symbolBg: "color-mix(in oklab, #f59e0b 14%, var(--gov-surface))",
    symbolColor: "#d97706",
    target: "#contact",
  },
];

function PlatformSection() {
  return (
    <section
      id="platform"
      className="platform-section bg-white !pt-8 md:!pt-10 !pb-16"
    >
      <div className="platform-inner">
        {/* Split Header: Left Title + Eyebrow, Right Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-2 mb-10"
        >
          <div className="max-w-[620px]">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[1.2px] text-gov-accent uppercase mb-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gov-accent" />
              BANKING CHALLENGES WE SOLVE
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.2] text-gov-text tracking-tight"
            >
              Transforming friction into streamlined banking intelligence.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-[14px] md:text-[15px] leading-[1.75] text-gov-muted max-w-[460px] lg:mb-1"
          >
            From scattered circulars to complex compliance audits, Governix
            eliminates operational bottlenecks across every layer of your
            institution.
          </motion.p>
        </motion.div>

        {/* 5 Banking Challenge Cards with Staggered Entrance and Hover Animations */}
        <div className="platform-strip">
          {bankingChallenges.map(
            (
              { title, text, icon: Icon, symbolBg, symbolColor, target },
              index,
            ) => (
              <motion.article
                key={title}
                className="platform-capability"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: 0.12 + index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.2 },
                }}
              >
                <motion.div
                  className="capability-symbol"
                  style={{
                    backgroundColor: symbolBg,
                    color: symbolColor,
                  }}
                  whileHover={{ scale: 1.08, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Icon />
                </motion.div>
                <div className="capability-index">
                  0{index + 1} <span />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <motion.a
                  href={target}
                  aria-label={`Explore ${title}`}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowUpRight />
                </motion.a>
              </motion.article>
            ),
          )}
        </div>

        {/* Bottom Baseline Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="platform-baseline"
        >
          <span>SOLVING CORE BANKING BOTTLENECKS</span>
          <motion.a
            href="#workflow"
            whileHover={{ x: 3 }}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gov-accent cursor-pointer"
          >
            Designed around the way modern banks operate{" "}
            <ArrowRight className="w-3 h-3 text-gov-accent" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default PlatformSection;
