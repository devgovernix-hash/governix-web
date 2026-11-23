import {
  BookmarkCheck,
  Bot,
  CheckCircle2,
  FileCheck2,
  GitBranch,
  Layers,
  MessageSquareCode,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

const KNOWLEDGE_PILLARS = [
  {
    title: "Natural-Language Questions",
    desc: "Ask complex policy, credit underwriting limits, or branch SOP queries in everyday conversational language without syntax barriers.",
    badge: "Plain Language",
    icon: MessageSquareCode,
  },
  {
    title: "Contextual & Grounded Answers",
    desc: "Receive synthesized, accurate responses grounded strictly in official institutional manuals, completely eliminating guesswork and hallucination.",
    badge: "Zero Drift",
    icon: CheckCircle2,
  },
  {
    title: "Exact Document Citations",
    desc: "Deep-link directly to official circulars with clause coordinates, paragraph numbers, and effective gazette dates for instant auditability.",
    badge: "Clause Verified",
    icon: BookmarkCheck,
  },
  {
    title: "Cross-Department Provenance",
    desc: "Automatically cross-reference central bank directives against regional credit addendums, guaranteeing zero policy conflicts between branches.",
    badge: "Multi-Zone",
    icon: GitBranch,
  },
  {
    title: "Continuous Delta Synchronization",
    desc: "Automatically tracks circular revisions, partial supersessions, and regulatory amendments so bank teams always execute on current statutory law.",
    badge: "Real-Time Sync",
    icon: RefreshCw,
  },
];

export default function IntelligentBankingKnowledge() {
  return (
    <section className="relative pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white text-gov-text border-b border-gov-border overflow-hidden">
      <div className="mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* CENTERED HEADER                                              */}
        {/* ============================================================ */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-emerald-600 uppercase mb-3"
          >
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Intelligent Banking Knowledge</span>
          </motion.div>

          {/* Masked Headline Animation */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.14,
                  delayChildren: 0.08,
                },
              },
            }}
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 600,
              letterSpacing: "-1.2px",
              color: "#17181a",
            }}
            className="text-3xl sm:text-4xl lg:text-[44px] leading-tight"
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
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              >
                Intelligent Banking Knowledge
              </motion.span>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 text-[14.5px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal"
          >
            Access institutional banking information through natural-language questions,
            contextual grounded answers, and exact document clause citations.
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* MAIN EMBEDDED CONTAINER (Coordinated Opposing Animation)     */}
        {/* ============================================================ */}
        <div className="rounded-3xl border border-gov-border bg-gov-background/40 p-6 sm:p-10 lg:p-12 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left 5 Cols: Enters from the Left on load */}
            <motion.div
              initial={{ opacity: 0, x: -50, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[4/3] lg:aspect-[4/4.8] w-full shadow-sm border border-gov-border/80 group">
                <img
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80"
                  alt="Banking professional accessing intelligent institutional knowledge on laptop"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Ambient Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Floating Grounded Telemetry Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/50 shadow-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex size-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-800">
                      <Sparkles className="size-3.5" />
                    </span>
                    <span className="text-[11.5px] font-semibold text-gov-text font-mono">
                      Grounded Banking Copilot
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Online · Grounded</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right 7 Cols: Enters from the Right on load with Staggered Items */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-4 sm:space-y-5 pl-0 lg:pl-2"
            >
              {KNOWLEDGE_PILLARS.map((item, idx) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{
                      duration: 0.65,
                      delay: 0.15 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className="group flex items-start gap-4 text-left p-2.5 rounded-2xl hover:bg-white/80 transition-all duration-200 cursor-pointer"
                  >
                    <span className="flex size-9.5 shrink-0 items-center justify-center rounded-xl bg-white border border-gov-border text-gov-secondary group-hover:text-gov-accent group-hover:border-gov-accent/40 group-hover:bg-gov-soft/50 shadow-2xs transition-all duration-200 mt-0.5">
                      <Icon className="size-4.5" />
                    </span>

                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          style={{ fontFamily: "Sora, sans-serif" }}
                          className="text-[15.5px] sm:text-[16.5px] font-semibold text-gov-text tracking-tight group-hover:text-gov-accent transition-colors"
                        >
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-gov-background border border-gov-border text-gov-muted group-hover:border-gov-accent/30 group-hover:text-gov-accent transition-colors">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[12.5px] sm:text-[13px] text-gov-secondary leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
