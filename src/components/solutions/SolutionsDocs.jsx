import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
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
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  const goToSlide = (index) => {
    const clamped = (index + PLATFORM_MODULES.length) % PLATFORM_MODULES.length;
    setActiveSlide(clamped);
    const el = carouselRef.current;
    if (el) {
      el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || !el.clientWidth) return;
    const nextIndex = Math.round(el.scrollLeft / el.clientWidth);
    if (
      nextIndex !== activeSlide &&
      nextIndex >= 0 &&
      nextIndex < PLATFORM_MODULES.length
    ) {
      setActiveSlide(nextIndex);
    }
  };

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
                Regulated Banking{" "}
                <span className="text-gov-accent">Operations.</span>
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
        {/* MOBILE CAROUSEL (< sm)                                       */}
        {/* ============================================================ */}
        <div className="sm:hidden">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
            role="region"
            aria-label="Regulated banking operations carousel"
          >
            {PLATFORM_MODULES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="w-full shrink-0 snap-center px-0.5"
                >
                  <div className="flex flex-col justify-between rounded-2xl border border-gov-border bg-white p-6 shadow-xs text-left h-full">
                    <div>
                      <span className="flex size-9 items-center justify-center rounded-xl bg-gov-soft text-gov-accent mb-5">
                        <Icon className="size-4.5" />
                      </span>
                      <h3
                        style={{ fontFamily: "Sora, sans-serif" }}
                        className="text-[17px] font-semibold text-gov-text tracking-tight mb-2"
                      >
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-gov-secondary leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => goToSlide(activeSlide - 1)}
              aria-label="Previous module"
              className="grid size-9 place-items-center rounded-full border border-gov-border bg-white text-gov-text hover:border-gov-accent hover:text-gov-accent transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {PLATFORM_MODULES.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to ${item.title}`}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeSlide
                      ? "w-6 bg-gov-accent"
                      : "w-1.5 bg-gov-border"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeSlide + 1)}
              aria-label="Next module"
              className="grid size-9 place-items-center rounded-full border border-gov-border bg-white text-gov-text hover:border-gov-accent hover:text-gov-accent transition-colors cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4-COLUMN HORIZONTAL CARDS (Tablet & Laptop: >= sm)           */}
        {/* ============================================================ */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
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
