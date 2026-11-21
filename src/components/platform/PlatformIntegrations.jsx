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

export default function PlatformIntegrations() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28 border-t border-gov-border/60">
      <div className="relative mx-auto w-[min(calc(100%_-_40px),1340px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* SECTION HEADER                                               */}
        {/* ============================================================ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-16">
          <div className="max-w-[720px] text-left">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase mb-3.5"
            >
              <span className="size-1.5 rounded-full bg-gov-accent" />
              <span>MADE FOR THE WAY BANKS WORK</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[34px] sm:text-[44px] lg:text-[50px] leading-[40px] sm:leading-[52px] lg:leading-[58px]"
            >
              Designed around
              <br />
              <span className="text-gov-accent">real banking operations.</span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="mt-4 font-sans text-[15px] sm:text-[16px] leading-relaxed text-gov-secondary max-w-[620px]"
            >
              From head office to department teams, bring important day-to-day
              knowledge and organizational context together.
            </motion.p>
          </div>

          {/* Right-Side Subtle Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 self-start lg:self-end text-left pb-1"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-gov-accent/10 text-gov-accent shrink-0">
              <Landmark className="size-4.5" />
            </span>
            <span className="font-sans text-[12px] sm:text-[12.5px] leading-snug text-gov-secondary">
              <strong className="block font-semibold text-gov-text">
                Institutional knowledge,
              </strong>
              not generic workflows.
            </span>
          </motion.div>
        </div>

        {/* ============================================================ */}
        {/* 6-CARD GRID (Seamless Hairline Grid Border Layout)          */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gov-border/70">
          {OPERATIONS_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative border-r border-b border-gov-border/70 p-7 sm:p-9 text-left flex flex-col justify-between transition-colors duration-200 hover:bg-neutral-50/60 cursor-pointer min-h-[220px]"
              >
                {/* Top Row: Icon + ArrowUpRight */}
                <div className="flex items-center justify-between mb-8">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-gov-accent/25 bg-[#fff8f5] text-gov-accent transition-transform duration-200 group-hover:scale-105">
                    <Icon className="size-4.5" />
                  </span>

                  <ArrowUpRight className="size-4 text-neutral-400 transition-all duration-200 group-hover:text-gov-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                {/* Content */}
                <div>
                  <span className="font-mono text-[10.5px] font-bold tracking-[1.5px] text-neutral-400 uppercase block mb-1.5">
                    {card.category}
                  </span>

                  <h3
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="text-[17px] sm:text-[18px] font-semibold text-gov-text tracking-tight group-hover:text-gov-accent transition-colors duration-200"
                  >
                    {card.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] text-gov-secondary leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}