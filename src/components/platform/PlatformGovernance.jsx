import { motion } from "motion/react";
import {
  FileCheck2,
  History,
  KeyRound,
  Eye,
  Lock,
  Fingerprint,
  ShieldCheck,
} from "lucide-react";

const GOVERNANCE_FEATURES = [
  {
    id: "approvals",
    title: "Approval workflows",
    description: "Nothing reaches staff until the right reviewer signs it off.",
    icon: FileCheck2,
  },
  {
    id: "versioning",
    title: "Version control",
    description: "Only the current approved version is ever used in answers.",
    icon: History,
  },
  {
    id: "rbac",
    title: "Role-based access",
    description:
      "Visibility follows each person's role, branch and department.",
    icon: KeyRound,
  },
  {
    id: "audit",
    title: "Complete audit trail",
    description: "Every upload, approval, view and question is logged.",
    icon: Eye,
  },
  {
    id: "privacy",
    title: "Private by design",
    description: "Your institution's knowledge stays inside your workspace.",
    icon: Lock,
  },
  {
    id: "auth",
    title: "Secure sign-in",
    description: "Single sign-on and strong authentication for every user.",
    icon: Fingerprint,
  },
];

const HEADLINE_WORDS = [
  "Controls",
  "your",
  "compliance",
  "team",
  "will",
  "actually",
  "like.",
];

export default function PlatformGovernance() {
  return (
    <section
      id="governance"
      className="relative overflow-hidden bg-[#faede8] py-20 lg:py-28 border-t border-[#eddcd5]/80 scroll-mt-20"
    >
      <div className="relative mx-auto w-[min(calc(100%_-_40px),1340px)] px-2 sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ============================================================ */}
          {/* LEFT COLUMN: Slides in from the LEFT with word text animation */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start text-left"
          >
            {/* Animated Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-[#eb5e28] uppercase"
            >
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut",
                }}
                className="size-1.5 rounded-full bg-[#eb5e28] shadow-[0_0_8px_#eb5e28]"
              />
              <span>GOVERNANCE BUILT IN</span>
            </motion.div>

            {/* Word-by-Word Animated Headline */}
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.07,
                    delayChildren: 0.15,
                  },
                },
              }}
              style={{
                fontFamily: "Sora, sans-serif",
                letterSpacing: "-1.3px",
                color: "#17181a",
              }}
              className="mt-4 text-[34px] sm:text-[44px] lg:text-[50px] font-semibold leading-[1.12] flex flex-wrap gap-x-3 gap-y-1"
            >
              {HEADLINE_WORDS.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden py-0.5">
                  <motion.span
                    className="inline-block"
                    variants={{
                      hidden: { y: "115%", opacity: 0 },
                      visible: {
                        y: 0,
                        opacity: 1,
                        transition: {
                          duration: 0.75,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h2>

            {/* Description Paragraph with Load Animation */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.22, ease: "easeOut" }}
              className="mt-4 font-sans text-[15px] sm:text-[16px] leading-relaxed text-[#6b7280] max-w-[460px]"
            >
              Governix gives risk, legal, and compliance teams end-to-end
              traceability, multi-tier approval workflows, and strict role-based
              visibility across every document and answer.
            </motion.p>

            {/* Floating Traceability Pill Card: Slides in from left */}
            <motion.div
              initial={{ opacity: 0, x: -35, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3, scale: 1.02 }}
              className="mt-8 sm:mt-10 flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm border border-white/80 transition-all max-w-[420px]"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#eb5e28]/10 text-[#eb5e28]">
                <ShieldCheck className="size-6" />
              </span>
              <div className="text-left">
                <b
                  style={{ fontFamily: "Sora, sans-serif" }}
                  className="block text-[14.5px] font-semibold text-[#17181a] leading-tight"
                >
                  Every action accounted for
                </b>
                <span className="mt-1 block text-[13px] text-[#6b7280] leading-snug">
                  Approvals, access and answers are all traceable.
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: Slides in from the RIGHT with staggered cards  */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-[#e8d5cc]/80 border-t sm:border-t-0 border-[#e8d5cc]/80">
              {GOVERNANCE_FEATURES.map((feature, idx) => {
                const Icon = feature.icon;
                const isEven = idx % 2 === 0;

                return (
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.25 + idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      backgroundColor: "rgba(255, 255, 255, 0.5)",
                      x: 4,
                    }}
                    className={`group p-6 sm:p-7 text-left transition-all duration-200 relative border-[#e8d5cc]/80 ${
                      isEven ? "sm:border-r" : ""
                    } ${idx < 4 ? "sm:border-b" : ""}`}
                  >
                    {/* Feature Icon in soft circle */}
                    <div className="flex items-center gap-3.5 mb-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#eb5e28]/10 text-[#eb5e28] transition-all duration-200 group-hover:bg-[#eb5e28] group-hover:text-white group-hover:scale-105">
                        <Icon className="size-4" />
                      </span>
                      <b
                        style={{ fontFamily: "Sora, sans-serif" }}
                        className="text-[15.5px] font-semibold text-[#17181a] leading-tight group-hover:text-[#eb5e28] transition-colors"
                      >
                        {feature.title}
                      </b>
                    </div>

                    {/* Description */}
                    <p className="text-[13.5px] leading-relaxed text-[#6b7280] pl-[46px]">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
