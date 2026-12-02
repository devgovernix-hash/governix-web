import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Sparkles,
  FileSearch,
  Database,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  ArrowRight,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

const CORE_VALUES = [
  {
    id: "trust",
    step: "01",
    title: "Trust",
    subtitle: "Deterministic Compliance",
    desc: "Uncompromising adherence to statutory directives and bank SOPs. Every query response is cryptographically anchored to official gazette circulars with zero hallucination drift.",
    icon: ShieldCheck,
    badge: "100% Grounded",
    proof: "RBI Master Direction Aligned",
  },
  {
    id: "innovation",
    step: "02",
    title: "Innovation",
    subtitle: "Zero CBS Refactoring",
    desc: "Bridging legacy Core Banking Systems (CBS) with next-generation deterministic intelligence. We unlock sub-second policy discovery without requiring core code modernization.",
    icon: Sparkles,
    badge: "CBS Native Gateway",
    proof: "Finacle & BaNCS Ready",
  },
  {
    id: "transparency",
    step: "03",
    title: "Transparency",
    subtitle: "Tamper-Proof Audit Trails",
    desc: "Clear clause-level paragraph citations and cryptographic SHA-256 audit logs for every query. We eliminate black-box AI opacity with complete operational visibility for regulators.",
    icon: FileSearch,
    badge: "Verifiable Proofs",
    proof: "Clause-Level Attribution",
  },
  {
    id: "reliability",
    step: "04",
    title: "Reliability",
    subtitle: "High-Availability Architecture",
    desc: "Engineered for 99.99% sovereign uptime across 1,200+ commercial branches. Air-gapped on-premises or sovereign cloud with hardware HSM protection to guarantee operational continuity.",
    icon: Database,
    badge: "99.99% Uptime SLA",
    proof: "FIPS 140-3 Hardware Sealed",
  },
];

export default function AboutValuesSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  const goToSlide = (index) => {
    const clamped = (index + CORE_VALUES.length) % CORE_VALUES.length;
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
      nextIndex < CORE_VALUES.length
    ) {
      setActiveSlide(nextIndex);
    }
  };

  return (
    <section
      id="values"
      className="relative w-full bg-[#fbfbfe] text-gov-text py-16 sm:py-22 lg:py-28 border-b border-gov-border/60 overflow-hidden select-none scroll-mt-20"
    >
      {/* Subtle Ambient Radial Halos */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.04),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06 }}
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 600,
              letterSpacing: "-1.5px",
              color: "#17181a",
            }}
            className="text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.15]"
          >
            Our Core{" "}
            <span className="text-gov-accent font-semibold">Values</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="text-[14.5px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-2xl mx-auto"
          >
            The enduring institutional commitments guiding our engineering,
            regulatory partnerships, and sovereign banking AI governance.
          </motion.p>
        </div>

        {/* ============================================================== */}
        {/* MOBILE CAROUSEL (< sm)                                         */}
        {/* ============================================================== */}
        <div className="sm:hidden">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
            role="region"
            aria-label="Our core values carousel"
          >
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.id} className="w-full shrink-0 snap-center px-0.5">
                  <div className="rounded-3xl bg-white border border-gov-border/80 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.03)] flex flex-col justify-between text-left h-full">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="size-12 rounded-2xl bg-orange-50 text-gov-accent flex items-center justify-center border border-gov-accent/20 shadow-xs">
                          <Icon className="size-5" />
                        </div>
                        <span className="text-[11px] font-mono font-bold text-gray-400">
                          {val.step}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontFamily: "Sora, sans-serif",
                          fontWeight: 600,
                          letterSpacing: "-0.5px",
                        }}
                        className="text-[20px] text-[#17181a] tracking-tight leading-snug"
                      >
                        {val.title}
                      </h3>

                      <span className="inline-block text-[11px] font-mono font-semibold text-gov-accent mt-1">
                        {val.subtitle}
                      </span>

                      <p className="text-[13px] text-gov-secondary leading-relaxed font-normal mt-3">
                        {val.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono text-gray-500">
                      <span className="flex items-center gap-1.5 text-emerald-700 font-medium truncate">
                        <CheckCircle2 className="size-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{val.proof}</span>
                      </span>
                      <span className="size-1.5 rounded-full bg-gov-accent animate-pulse shrink-0 ml-1" />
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
              aria-label="Previous value"
              className="grid size-9 place-items-center rounded-full border border-gov-border bg-white text-gov-text hover:border-gov-accent hover:text-gov-accent transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {CORE_VALUES.map((val, idx) => (
                <button
                  key={val.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to ${val.title}`}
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
              aria-label="Next value"
              className="grid size-9 place-items-center rounded-full border border-gov-border bg-white text-gov-text hover:border-gov-accent hover:text-gov-accent transition-colors cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* FOUR VALUES IN A HORIZONTAL LAYOUT (Tablet & Laptop: >= sm)    */}
        {/* ============================================================== */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {CORE_VALUES.map((val, idx) => {
            const Icon = val.icon;

            return (
              <motion.div
                key={val.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white border border-gov-border/80 p-6 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_38px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between text-left group cursor-default"
              >
                {/* Top: Icon & Step Badge */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="size-12 rounded-2xl bg-orange-50 text-gov-accent flex items-center justify-center border border-gov-accent/20 group-hover:bg-gov-accent group-hover:text-white transition-colors duration-300 shadow-xs">
                      <Icon className="size-5 transition-transform group-hover:scale-110" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-gray-400 group-hover:text-gov-accent transition-colors">
                      {val.step}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3
                    style={{
                      fontFamily: "Sora, sans-serif",
                      fontWeight: 600,
                      letterSpacing: "-0.5px",
                    }}
                    className="text-[20px] sm:text-[22px] text-[#17181a] tracking-tight leading-snug group-hover:text-gov-accent transition-colors"
                  >
                    {val.title}
                  </h3>

                  <span className="inline-block text-[11px] font-mono font-semibold text-gov-accent mt-1">
                    {val.subtitle}
                  </span>

                  {/* Narrative Body */}
                  <p className="text-[13px] sm:text-[13.5px] text-gov-secondary leading-relaxed font-normal mt-3">
                    {val.desc}
                  </p>
                </div>

                {/* Footer Micro-Proof Tag */}
                <div className="pt-4 mt-6 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono text-gray-500">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-medium truncate">
                    <CheckCircle2 className="size-3 text-emerald-600 shrink-0" />
                    <span className="truncate">{val.proof}</span>
                  </span>
                  <span className="size-1.5 rounded-full bg-gov-accent animate-pulse shrink-0 ml-1" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
