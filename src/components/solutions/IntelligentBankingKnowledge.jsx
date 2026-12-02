import { useState } from "react";
import {
  BookmarkCheck,
  CheckCircle2,
  GitBranch,
  MessageSquareCode,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import documentImg from "@/assets/solution/document.jpg";

const KNOWLEDGE_PILLARS = [
  {
    id: "nlp",
    title: "Natural-Language Questions",
    desc: "Ask complex policy, credit underwriting limits, or branch SOP queries in everyday conversational language without syntax barriers.",
    badge: "Plain Language",
    icon: MessageSquareCode,
  },
  {
    id: "grounded",
    title: "Contextual & Grounded Answers",
    desc: "Receive synthesized, accurate responses grounded strictly in official institutional manuals, completely eliminating guesswork and hallucination.",
    badge: "Zero Drift",
    icon: CheckCircle2,
  },
  {
    id: "citations",
    title: "Exact Document Citations",
    desc: "Deep-link directly to official circulars with clause coordinates, paragraph numbers, and effective gazette dates for instant auditability.",
    badge: "Clause Verified",
    icon: BookmarkCheck,
  },
  {
    id: "provenance",
    title: "Cross-Department Provenance",
    desc: "Automatically cross-reference central bank directives against regional credit addendums, guaranteeing zero policy conflicts between branches.",
    badge: "Multi-Zone",
    icon: GitBranch,
  },
  {
    id: "sync",
    title: "Continuous Delta Synchronization",
    desc: "Automatically tracks circular revisions, partial supersessions, and regulatory amendments so bank teams always execute on current statutory law.",
    badge: "Real-Time Sync",
    icon: RefreshCw,
  },
];

export default function IntelligentBankingKnowledge() {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <section
      id="knowledge"
      className="relative pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white text-gov-text border-b border-gov-border overflow-hidden scroll-mt-20"
    >
      {/* Background Subtle Ambience */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#f0f1f4_1px,transparent_1px)] [background-size:28px_28px] opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* CENTERED HEADER                                              */}
        {/* ============================================================ */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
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
            Access institutional banking information through natural-language
            questions, contextual grounded answers, and exact document clause
            citations.
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* MAIN EMBEDDED CONTAINER (Loading & Scroll Animations)        */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-gov-border bg-gov-background/50 p-6 sm:p-10 lg:p-12 shadow-xs overflow-hidden backdrop-blur-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left 5 Cols: Enters from the Left on scroll/load */}
            <motion.div
              initial={{ opacity: 0, x: -50, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[4/3] lg:aspect-[4/4.8] w-full shadow-sm border border-gov-border group bg-white">
                {/* Local Banking Document Image */}
                <img
                  src={documentImg}
                  alt="Banking documents and institutional knowledge copilot"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Subtle Ambient Bottom Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

                {/* Floating Bottom Telemetry Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 h-auto p-2.5 sm:p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-xs flex flex-wrap items-center justify-between gap-2 pointer-events-auto"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-emerald-100 text-emerald-800">
                      <Sparkles className="size-3.5" />
                    </span>
                    <span className="text-[11px] sm:text-[11.5px] font-semibold text-gov-text font-mono truncate">
                      Grounded Banking Copilot
                    </span>
                  </div>
                  <div className="shrink-0 whitespace-nowrap flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Online · Grounded</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right 7 Cols: Enters from the Right on scroll/load with Staggered Items */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-3 sm:space-y-3.5 pl-0 lg:pl-2"
            >
              {KNOWLEDGE_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = activeItem === idx;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 30, y: 10 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{
                      duration: 0.6,
                      delay: 0.12 + idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      x: 6,
                      transition: { duration: 0.2, ease: "easeOut" },
                    }}
                    onClick={() => setActiveItem(idx)}
                    className={`group flex items-start gap-3 sm:gap-4 text-left p-3 sm:p-3.5 rounded-2xl transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? "bg-white border-gov-accent/40 shadow-xs"
                        : "bg-transparent hover:bg-white border-transparent hover:border-gov-border/80 shadow-none hover:shadow-2xs"
                    }`}
                  >
                    <span
                      className={`flex size-9 sm:size-9.5 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 mt-0.5 ${
                        isSelected
                          ? "bg-gov-soft text-gov-accent border-gov-accent/40 scale-105"
                          : "bg-white border-gov-border text-gov-secondary group-hover:text-gov-accent group-hover:border-gov-accent/40 group-hover:bg-gov-soft/60 group-hover:scale-105 shadow-2xs"
                      }`}
                    >
                      <Icon className="size-4.5" />
                    </span>

                    <div className="space-y-1.5 sm:space-y-1 flex-1 min-w-0">
                      <div className="flex flex-wrap items-start sm:items-center justify-between gap-1.5 sm:gap-2">
                        <h3
                          style={{ fontFamily: "Sora, sans-serif" }}
                          className={`text-[15px] sm:text-[16px] font-semibold tracking-tight transition-colors ${
                            isSelected
                              ? "text-gov-accent"
                              : "text-gov-text group-hover:text-gov-accent"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <span
                          className={`shrink-0 whitespace-nowrap text-[10px] font-mono font-semibold px-2 py-0.5 rounded border transition-colors ${
                            isSelected
                              ? "bg-gov-soft text-gov-accent border-gov-accent/30"
                              : "bg-gov-background border-gov-border text-gov-muted group-hover:border-gov-accent/30 group-hover:text-gov-accent"
                          }`}
                        >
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
        </motion.div>
      </div>
    </section>
  );
}
