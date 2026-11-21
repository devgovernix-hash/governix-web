import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileText,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { motion } from "motion/react";

function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="workflow-section !pt-8 md:!pt-10 !pb-14 bg-white"
    >
      <div className="workflow-inner max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* 30% Left (Title & Description) / 70% Right (Compact Knowledge Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: ~30% Title, Description & Proof Points - Slides in from Left on Scroll */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SectionIntro
              className="workflow-intro"
              eyebrow="HOW GOVERNIX WORKS"
              title="Intelligent Banking Knowledge"
              description="Present how banking teams can ask questions and receive relevant answers from banking documents, with source references and citations."
            />

            {/* Supporting Institutional Proof Points with Staggered Scroll Entrance */}
            <div className="mt-6 space-y-3 pt-5 border-t border-gov-border">
              {[
                {
                  text: "Grounded strictly in approved RBI circulars & SOPs",
                  icon: CheckCircle2,
                  color: "text-emerald-600",
                },
                {
                  text: "Clause-level page & paragraph attribution",
                  icon: FileCheck2,
                  color: "text-gov-accent",
                },
                {
                  text: "Zero hallucination regulatory compliance",
                  icon: ShieldCheck,
                  color: "text-emerald-600",
                },
              ].map(({ text, icon: Icon, color }, index) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: 0.25 + index * 0.1,
                    ease: [0.2, 0.9, 0.3, 1],
                  }}
                  className="flex items-center gap-2.5 text-[12px] font-medium text-gov-secondary"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 22,
                      delay: 0.3 + index * 0.1,
                    }}
                    className="shrink-0"
                  >
                    <Icon className={`size-4 ${color}`} />
                  </motion.span>
                  <span>{text}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 0.5, ease: "easeOut" }}
              className="mt-5"
            >
              <motion.a
                href="#documents"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.18 }}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gov-accent hover:opacity-85 transition-opacity"
              >
                <span>Explore document governance</span>
                <ArrowRight className="size-3.5" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: ~70% Compact Knowledge Card - Slides in from Right on Scroll */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{
              y: -4,
              boxShadow:
                "0 22px 42px -12px rgba(249,115,22,0.14), 0 0 0 1px rgba(249,115,22,0.22)",
              transition: { duration: 0.24 },
            }}
            className="lg:col-span-7 rounded-2xl border border-gov-border bg-white shadow-[var(--gov-shadow-soft)] overflow-hidden relative"
          >
            {/* Top Amber Light Beam Accent */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gov-accent to-transparent pointer-events-none"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: 0.3, ease: "easeOut" }}
            />

            {/* Top Workspace Header Bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gov-border bg-gov-background/50">
              <div className="flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gov-accent opacity-75" />
                  <span className="relative inline-flex rounded-full size-2 bg-gov-accent" />
                </span>
                <span className="text-[12px] font-semibold text-gov-text">
                  Northstar Bank · Institutional Knowledge Engine
                </span>
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.35 }}
                className="text-[10px] font-mono text-gov-muted bg-white px-2 py-0.5 rounded border border-gov-border"
              >
                1,420 Verified Circulars
              </motion.span>
            </div>

            {/* Streamlined, Compact Card Body */}
            <div className="p-5 sm:p-6 space-y-4">
              {/* 1. Banker Question (Slide-in from Left with Spring) */}
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.28, ease: [0.2, 0.9, 0.3, 1] }}
                whileHover={{ x: 2, transition: { duration: 0.15 } }}
                className="p-3.5 sm:p-4 rounded-xl border border-gov-border bg-gov-background/40"
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-gov-border/60">
                  <div className="flex items-center gap-2">
                    <span className="size-6 rounded-full bg-gov-soft text-gov-accent font-semibold text-[10px] flex items-center justify-center border border-gov-border">
                      AP
                    </span>
                    <span className="text-[11px] font-medium text-gov-text">
                      Amit Patel ·{" "}
                      <span className="text-gov-muted">
                        Senior Credit Officer
                      </span>
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-gov-accent uppercase tracking-wider bg-white px-1.5 py-0.5 rounded border border-gov-border">
                    <MessageSquare className="size-2.5" /> Inquiry
                  </span>
                </div>
                <p className="text-[13px] sm:text-[14px] text-gov-text font-medium leading-relaxed">
                  "What is the maximum permissible LTV ratio for housing loans
                  above ₹75 Lakhs under current RBI guidelines?"
                </p>
              </motion.div>

              {/* 2. Grounded Answer (Slide-up Fade with Rotating Sparkle) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.4, ease: [0.2, 0.9, 0.3, 1] }}
                className="p-4 rounded-xl border border-gov-border bg-white shadow-sm space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <motion.span
                    whileHover={{ rotate: 20 }}
                    transition={{ type: "spring", stiffness: 350 }}
                    className="size-5 rounded-md bg-gov-accent flex items-center justify-center text-white cursor-pointer"
                  >
                    <Sparkles className="size-3" />
                  </motion.span>
                  <span className="text-[11px] font-semibold text-gov-text uppercase tracking-wider">
                    Grounded Institutional Answer
                  </span>
                </div>

                <ul className="space-y-1.5 text-[12px] text-gov-secondary leading-relaxed pl-1">
                  {[
                    {
                      label: "Maximum LTV Capped at 75%:",
                      desc: "Strictly limited to 75% for loans exceeding ₹75 Lakhs (50% risk weight applies).",
                    },
                    {
                      label: "Mandatory Dual Valuation:",
                      desc: "Properties valued above ₹1 Crore require two independent valuation reports prior to sanction.",
                    },
                  ].map((item, i) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.48 + i * 0.12, ease: [0.2, 0.9, 0.3, 1] }}
                      className="flex items-start gap-2"
                    >
                      <span className="size-1.5 rounded-full bg-gov-accent shrink-0 mt-1.5" />
                      <span>
                        <strong className="text-gov-text font-semibold">
                          {item.label}
                        </strong>{" "}
                        {item.desc}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* 3. Compact Verified Citation Strip with Spring Entrance & Hover Highlight */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: 0.52,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  scale: 1.008,
                  transition: { duration: 0.18 },
                }}
                className="p-3.5 rounded-xl border border-gov-border bg-amber-50/70 space-y-2 transition-colors hover:border-gov-accent/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                      className="size-6 rounded bg-white border border-rose-200 flex items-center justify-center text-rose-600 shrink-0 cursor-pointer"
                    >
                      <FileText className="size-3.5" />
                    </motion.div>
                    <span className="text-[12px] font-semibold text-gov-text truncate">
                      RBI-Housing-Finance-2026.pdf
                    </span>
                    <span className="text-[10px] font-mono text-gov-accent bg-white px-1.5 py-0.5 rounded border border-gov-border shrink-0 font-medium">
                      p. 19 · Clause 4.2.1
                    </span>
                  </div>

                  <motion.a
                    href="#documents"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-gov-accent hover:underline shrink-0 cursor-pointer"
                  >
                    <span>View PDF</span>
                    <ExternalLink className="size-3" />
                  </motion.a>
                </div>

                <p className="text-[11px] text-amber-950 font-medium leading-relaxed italic bg-white/80 p-2 rounded border border-amber-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  "In respect of individual housing loans exceeding ₹75 lakh,
                  the LTV ratio shall not exceed 75 per cent, supported by two
                  empaneled valuation reports..."
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default WorkflowSection;
