import {
  Clock,
  Compass,
  Files,
  History,
  ShieldAlert,
} from "lucide-react";
import { motion } from "motion/react";

const CHALLENGES = [
  {
    number: "01",
    title: "Scattered Banking Documentation",
    desc: "Critical circulars, credit manuals, and branch SOPs are distributed across disconnected intranet portals and departmental drives.",
    metric: "14+ Portals",
    metricLabel: "Disparate Repositories",
    icon: Files,
  },
  {
    number: "02",
    title: "Difficult Policy Discovery",
    desc: "Locating exact clause coordinates or LTV exception thresholds in 500+ page PDFs requires manual, time-consuming skimming.",
    metric: "45 mins",
    metricLabel: "Retrieval Latency",
    icon: Compass,
  },
  {
    number: "03",
    title: "Manual Information Processing",
    desc: "Underwriters and branch staff spend hours manually cross-referencing borrower eligibility norms across multiple addendums.",
    metric: "70%",
    metricLabel: "Capacity Drain",
    icon: Clock,
  },
  {
    number: "04",
    title: "Outdated Policy References",
    desc: "Central bank circulars change rapidly. Branch teams execute transactions on obsolete guidelines without supersession alerts.",
    metric: "28%",
    metricLabel: "Unnoticed Revocations",
    icon: History,
  },
  {
    number: "05",
    title: "Complex Compliance Tracking",
    desc: "Monitoring continuous Master Directions and statutory notices across diverse departments creates heavy audit preparation fatigue.",
    metric: "300+",
    metricLabel: "Annual Directives",
    icon: ShieldAlert,
  },
];

export default function BankingChallenges() {
  return (
    <section
      id="challenges"
      className="relative py-20 sm:py-28 bg-white text-gov-text border-b border-gov-border overflow-hidden scroll-mt-20"
    >
      {/* Background Architectural Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#f0f1f4_1px,transparent_1px)] [background-size:28px_28px] opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* SECTION HEADER WITH GRACEFUL MASKED TEXT ANIMATION           */}
        {/* ============================================================ */}
        <div className="max-w-2xl mb-14 text-left">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-gov-border bg-gov-background px-3.5 py-1 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase shadow-2xs"
          >
            <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
            <span>Banking Challenges</span>
          </motion.div>

          {/* Masked Line-Reveal Headline Animation with Silky Pacing */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.12,
                },
              },
            }}
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              letterSpacing: "-1.2px",
              color: "#17181a",
            }}
            className="mt-4 text-3xl sm:text-4xl lg:text-[42px] leading-[1.12]"
          >
            <span className="block overflow-hidden py-0.5">
              <motion.span
                className="block"
                variants={{
                  hidden: { y: "115%", opacity: 0 },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: {
                      duration: 0.85,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              >
                Common Industry Challenges
              </motion.span>
            </span>
          </motion.h2>

          {/* Subtitle with Smooth, Measured Ease */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.75,
              delay: 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-3 text-[15px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal"
          >
            Key operational, documentation, and compliance bottlenecks faced by modern financial institutions:
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* 5-COLUMN HORIZON WITH SMOOTH WAVE ENTRANCE & HOVER DYNAMICS  */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {CHALLENGES.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.85,
                  delay: 0.18 + index * 0.13,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25, ease: "easeOut" },
                }}
                className="group relative flex flex-col justify-between rounded-2xl border border-gov-border bg-gov-background/40 hover:bg-white p-5 sm:p-6 transition-all duration-300 hover:border-gov-accent/50 hover:shadow-[0_12px_32px_rgba(235,94,40,0.08)] cursor-pointer overflow-hidden"
              >
                {/* Subtle Ambient Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gov-soft/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10">
                  {/* Top: Number & Animated Icon */}
                  <div className="flex items-center justify-between pb-3.5 border-b border-gov-border/70">
                    <span className="font-mono text-[11px] font-bold text-gov-muted group-hover:text-gov-accent transition-colors duration-200">
                      {item.number}
                    </span>
                    <span className="flex size-8.5 items-center justify-center rounded-xl bg-white border border-gov-border text-gov-secondary group-hover:text-gov-accent group-hover:border-gov-accent/40 group-hover:bg-gov-soft/60 group-hover:scale-110 transition-all duration-200 shadow-2xs">
                      <Icon className="size-4 transition-transform duration-200 group-hover:rotate-3" />
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="mt-4 text-[15px] font-semibold text-gov-text leading-snug tracking-tight group-hover:text-gov-text transition-colors"
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[12.5px] text-gov-secondary leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom: Clean Metric Badge with Dynamic Hover Accent */}
                <div className="relative z-10 mt-6 pt-3.5 border-t border-gov-border/70 flex items-center justify-between text-left">
                  <span className="text-[10px] font-mono text-gov-muted uppercase">
                    {item.metricLabel}
                  </span>
                  <span className="font-mono text-[13px] font-bold text-gov-text group-hover:text-gov-accent transition-colors duration-200">
                    {item.metric}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
