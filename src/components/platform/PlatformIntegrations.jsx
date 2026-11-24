import { motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  FileText,
  HelpCircle,
  Landmark,
  Network,
  Search,
} from "lucide-react";

const OPERATIONS_CARDS = [
  {
    category: "KNOWLEDGE",
    title: "Banking policy management",
    description:
      "Keep policies in a clear, organized place, ready for the people who need them.",
    icon: BookOpen,
  },
  {
    category: "ORGANIZATION",
    title: "Branch operations",
    description:
      "Connect branches, managers, and headquarters in one visible hierarchy.",
    icon: Building2,
  },
  {
    category: "EMPLOYEE ACCESS",
    title: "Employee knowledge access",
    description:
      "Give your people a more natural way to find trusted internal information.",
    icon: HelpCircle,
  },
  {
    category: "GOVERNANCE",
    title: "Document governance",
    description:
      "Make versions, ownership, approvals, and access easier to keep track of.",
    icon: FileText,
  },
  {
    category: "OPERATIONS",
    title: "Operational standardization",
    description:
      "Bring teams onto the same structured, current institutional guidance.",
    icon: Network,
  },
  {
    category: "DISCOVERY",
    title: "Institutional knowledge discovery",
    description:
      "Find a meaningful answer across your organization's authorized documents.",
    icon: Search,
  },
];

const HEADLINE_LINE1 = ["Designed", "around"];
const HEADLINE_LINE2 = ["real", "banking", "operations."];

export default function PlatformIntegrations() {
  return (
    <section
      id="integrations"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28 border-t border-gov-border/60 scroll-mt-20"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1340px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* SECTION HEADER WITH PREMIUM REVEAL ANIMATIONS                */}
        {/* ============================================================ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-16">
          <div className="max-w-[720px] text-left">
            {/* Animated Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase mb-3.5"
            >
              <motion.span
                animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="size-1.5 rounded-full bg-gov-accent shadow-[0_0_8px_#eb5e28]"
              />
              <span>MADE FOR THE WAY BANKS WORK</span>
            </motion.div>

            {/* Kinetic Word-by-Word Masked Headline */}
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[34px] sm:text-[44px] lg:text-[50px] leading-[40px] sm:leading-[52px] lg:leading-[58px]"
            >
              {/* Line 1: "Designed around" */}
              <span className="block overflow-hidden py-0.5">
                {HEADLINE_LINE1.map((word, idx) => (
                  <motion.span
                    key={idx}
                    custom={idx}
                    variants={{
                      hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
                      visible: (i) => ({
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 0.65,
                          delay: i * 0.08,
                          ease: [0.215, 0.61, 0.355, 1],
                        },
                      }),
                    }}
                    className="inline-block mr-2.5 sm:mr-3.5"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>

              {/* Line 2: "real banking operations." */}
              <span className="block overflow-hidden py-0.5 text-gov-accent">
                {HEADLINE_LINE2.map((word, idx) => (
                  <motion.span
                    key={idx}
                    custom={idx + HEADLINE_LINE1.length}
                    variants={{
                      hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
                      visible: (i) => ({
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 0.65,
                          delay: i * 0.08,
                          ease: [0.215, 0.61, 0.355, 1],
                        },
                      }),
                    }}
                    className="inline-block mr-2.5 sm:mr-3.5"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </motion.h2>

            {/* Fluid Description Slide & Blur Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 22, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.7,
                delay: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 font-sans text-[15px] sm:text-[16px] leading-relaxed text-gov-secondary max-w-[620px]"
            >
              From head office to department teams, bring important day-to-day
              knowledge and organizational context together.
            </motion.p>
          </div>

          {/* Right-Side Institutional Badge Animation */}
          <motion.div
            initial={{ opacity: 0, x: 25, scale: 0.94 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.65,
              delay: 0.38,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex items-center gap-3 self-start lg:self-end text-left pb-1"
          >
            <motion.span
              whileHover={{ rotate: [0, -7, 7, 0], scale: 1.08 }}
              transition={{ duration: 0.4 }}
              className="flex size-9 items-center justify-center rounded-lg bg-gov-accent/10 text-gov-accent shrink-0 shadow-2xs border border-gov-accent/20 cursor-pointer"
            >
              <Landmark className="size-4.5" />
            </motion.span>
            <span className="font-sans text-[12px] sm:text-[12.5px] leading-snug text-gov-secondary">
              <strong className="block font-semibold text-gov-text">
                Institutional knowledge,
              </strong>
              not generic workflows.
            </span>
          </motion.div>
        </div>

        {/* ============================================================ */}
        {/* 6-CARD GRID (Seamless Hairline Grid with Staggered Entrance) */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gov-border/70">
          {OPERATIONS_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.15 + idx * 0.08,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                whileHover={{
                  y: -5,
                  backgroundColor: "#fffcfb",
                  transition: { duration: 0.22, ease: "easeOut" },
                }}
                className="group relative border-r border-b border-gov-border/70 p-7 sm:p-9 text-left flex flex-col justify-between transition-colors duration-200 cursor-pointer min-h-[220px] overflow-hidden"
              >
                {/* Gentle Ambient Corner Glow on Hover */}
                <div
                  className="pointer-events-none absolute -top-16 -right-16 size-40 bg-gov-accent/6 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                {/* Top Row: Icon Container with Motion Micro-Interaction + Arrow */}
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <motion.span
                    whileHover={{ scale: 1.12, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="flex size-10 items-center justify-center rounded-xl border border-gov-accent/25 bg-[#fff8f5] text-gov-accent transition-all duration-200 group-hover:border-gov-accent/50 group-hover:bg-[#fff2ec] group-hover:shadow-xs"
                  >
                    <Icon className="size-4.5 transition-transform duration-200 group-hover:scale-105" />
                  </motion.span>

                  <ArrowUpRight className="size-4 text-neutral-400 transition-all duration-200 group-hover:text-gov-accent group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                {/* Text Content */}
                <div className="relative z-10">
                  <span className="font-mono text-[10.5px] font-bold tracking-[1.5px] text-neutral-400 uppercase block mb-1.5 transition-colors duration-200 group-hover:text-gov-accent/80">
                    {card.category}
                  </span>

                  <h3
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="text-[17px] sm:text-[18px] font-semibold text-gov-text tracking-tight transition-colors duration-200 group-hover:text-gov-accent"
                  >
                    {card.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] text-gov-secondary leading-relaxed transition-colors duration-200 group-hover:text-neutral-700">
                    {card.description}
                  </p>
                </div>

                {/* Animated Bottom Accent Line on Hover */}
                <span
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gov-accent origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
