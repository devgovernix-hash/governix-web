import {
  Clock,
  Compass,
  Files,
  History,
  ShieldAlert,
  ArrowRight,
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
    <section className="relative py-20 sm:py-24 bg-white text-gov-text border-b border-gov-border">
      {/* Background Subtle Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#f0f1f4_1px,transparent_1px)] [background-size:28px_28px] opacity-75"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-gov-border bg-gov-background px-3.5 py-1 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase"
          >
            <span className="size-1.5 rounded-full bg-gov-accent" />
            <span>Banking Challenges</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              letterSpacing: "-1px",
              color: "#17181a",
            }}
            className="mt-3 text-3xl sm:text-4xl leading-tight"
          >
            Common Industry Challenges
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 text-[15px] text-gov-secondary leading-relaxed"
          >
            Key operational, documentation, and compliance bottlenecks faced by modern financial institutions:
          </motion.p>
        </div>

        {/* Clean 5-Item Horizon Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {CHALLENGES.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-gov-border bg-gov-background/40 hover:bg-white p-5 sm:p-6 transition-all duration-200 hover:border-gov-accent/40 hover:shadow-sm"
              >
                <div>
                  {/* Top: Number & Icon */}
                  <div className="flex items-center justify-between pb-3.5 border-b border-gov-border/70">
                    <span className="font-mono text-[11px] font-bold text-gov-muted group-hover:text-gov-accent transition-colors">
                      {item.number}
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-lg bg-white border border-gov-border text-gov-secondary group-hover:text-gov-accent group-hover:border-gov-accent/30 transition-colors shadow-2xs">
                      <Icon className="size-4" />
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="mt-4 text-[15px] font-semibold text-gov-text leading-snug tracking-tight"
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[12.5px] text-gov-secondary leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom: Clean Metric Badge */}
                <div className="mt-6 pt-3.5 border-t border-gov-border/70 flex items-center justify-between text-left">
                  <span className="text-[10px] font-mono text-gov-muted uppercase">
                    {item.metricLabel}
                  </span>
                  <span className="font-mono text-[13px] font-bold text-gov-text group-hover:text-gov-accent transition-colors">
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
