import {
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";

const PLATFORM_MODULES = [
  {
    title: "Document Governance",
    desc: "Version-controlled central library for Master Directions, internal credit manuals, and branch SOPs with automated delta diffing.",
    icon: FileCheck2,
    href: "/platform#documents",
  },
  {
    title: "Knowledge Intelligence",
    desc: "Deterministic semantic retrieval delivering direct, grounded answers with exact circular clause and paragraph citations.",
    icon: Sparkles,
    href: "/platform#intelligence",
  },
  {
    title: "Access Management",
    desc: "Role-based access control (RBAC) supporting multi-entity scheduled commercial banks, regional offices, and branch scopes.",
    icon: ShieldCheck,
    href: "/platform#access",
  },
  {
    title: "Core Integrations",
    desc: "Connect seamlessly into Finacle, TCS BaNCS, Flexcube, and enterprise SSO/LDAP directories without core banking disruption.",
    icon: Workflow,
    href: "/platform#integrations",
  },
];

export default function SolutionsDocs() {
  return (
    <section className="relative pt-8 sm:pt-12 pb-16 sm:pb-24 bg-white text-gov-text border-b border-gov-border overflow-hidden">
      {/* Background Subtle Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#f0f1f4_1px,transparent_1px)] [background-size:28px_28px] opacity-75"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* CENTERED HEADER (Platform regarding content)                 */}
        {/* ============================================================ */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-gov-accent/20 bg-gov-accent/5 px-3.5 py-1 text-[11px] font-mono font-semibold tracking-wider text-gov-accent uppercase mb-3.5 shadow-2xs"
          >
            <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
            <span>Platform Architecture & Modules</span>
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
                  staggerChildren: 0.12,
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
            className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.18]"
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
                      duration: 0.75,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              >
                Enterprise Platform Capabilities
              </motion.span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <motion.span
                className="block"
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
                Engineered for{" "}
                <span className="text-gov-accent">
                  Regulated Banking Operations.
                </span>
              </motion.span>
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-[14.5px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal max-w-2xl mx-auto"
          >
            Everything your institution needs to unify regulatory policies,
            automate branch SOPs, and maintain continuous compliance with zero
            operational drift.
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* 4-COLUMN HORIZONTAL CARDS (Pure Platform Content)            */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PLATFORM_MODULES.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.65,
                  delay: 0.1 + index * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25, ease: "easeOut" },
                }}
                className="group flex flex-col justify-between rounded-2xl border border-gov-border bg-white p-6 sm:p-7 shadow-xs hover:shadow-[0_12px_32px_rgba(235,94,40,0.06)] hover:border-gov-accent/40 transition-all duration-300"
              >
                <div>
                  {/* Icon */}
                  <span className="flex size-9 items-center justify-center rounded-xl bg-gov-soft text-gov-accent mb-5 group-hover:scale-105 group-hover:bg-gov-soft/80 transition-all duration-200">
                    <Icon className="size-4.5" />
                  </span>

                  {/* Title & Description */}
                  <h3
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="text-[17px] font-semibold text-gov-text tracking-tight mb-2 group-hover:text-gov-accent transition-colors duration-200"
                  >
                    {item.title}
                  </h3>

                  <p className="text-[13px] text-gov-secondary leading-relaxed font-normal">
                    {item.desc}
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
