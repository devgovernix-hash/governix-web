import React from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutStatsSection() {
  return (
    <section className="relative w-full bg-white text-gov-text py-16 sm:py-20 lg:py-24 border-b border-gov-border/60 overflow-hidden select-none">
      {/* Subtle Ambient Radial Theme Halos */}
      <div
        className="pointer-events-none absolute top-1/4 right-5 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.04),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-10 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.03),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6">
        {/* ============================================================== */}
        {/* SECTION HEADER: 2-COLUMN SPLIT (PLATFORM-FOCUSED, NO BADGE)    */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-end mb-12 sm:mb-16">
          {/* Left Column: Platform Headline (Orange badge removed) */}
          <div className="lg:col-span-7 text-left space-y-3.5">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.06 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-medium"
            >
              Engineered for Institutional
              <span className="block mt-1 text-gov-accent font-medium">
                and Platform Velocity.
              </span>
            </motion.h2>
          </div>

          {/* Right Column: Platform Description */}
          <div className="lg:col-span-5 text-left lg:pb-1.5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-[14.5px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal"
            >
              Connecting institutional circulars, core banking databases, and
              branch operational SOPs into a single connected platform with zero
              compliance drift.
            </motion.p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* STAGGERED STATS GRID WITH CURVED DIVIDER & CURVED PILL TAGS    */}
        {/* ============================================================== */}
        <div className="relative w-full space-y-8 sm:space-y-10">
          {/* ------------------------------------------------------------ */}
          {/* TOP ROW: STAT 1 (LEFT) & STAT 2 (RIGHT)                      */}
          {/* ------------------------------------------------------------ */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-4 sm:gap-8 md:gap-12 items-start md:items-baseline">
            {/* STAT 1: 150k+ (Left Aligned) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="md:col-span-5 text-left group cursor-default min-w-0"
            >
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 500,
                  letterSpacing: "-1.5px",
                }}
                className="text-[34px] sm:text-[64px] lg:text-[74px] text-[#17181a] group-hover:text-gov-accent transition-colors duration-300 leading-none"
              >
                150k+
              </div>
              <div className="mt-2.5 sm:mt-3 flex flex-col items-start gap-1">
                <span className="text-[13px] sm:text-[16px] text-[#111215] font-medium tracking-tight leading-snug">
                  Active Banking Operators
                </span>
                <div className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-orange-50/80 border border-gov-accent/20 text-[9.5px] sm:text-[11px] font-mono text-gov-accent mt-0.5 leading-tight">
                  <span className="size-1 shrink-0 rounded-full bg-gov-accent" />
                  <span>Branch managers & credit desks</span>
                </div>
              </div>
            </motion.div>

            {/* Middle Spacer */}
            <div className="hidden md:block md:col-span-1" />

            {/* STAT 2: 148k+ (Right Aligned) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="md:col-span-6 text-left group cursor-default min-w-0"
            >
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 500,
                  letterSpacing: "-1.5px",
                }}
                className="text-[34px] sm:text-[64px] lg:text-[74px] text-[#17181a] group-hover:text-gov-accent transition-colors duration-300 leading-none"
              >
                148k+
              </div>
              <div className="mt-2.5 sm:mt-3 flex flex-col items-start gap-1">
                <span className="text-[13px] sm:text-[16px] text-[#111215] font-medium tracking-tight leading-snug">
                  Grounded Policy Clauses
                </span>
                <div className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-emerald-50/80 border border-emerald-200 text-[9.5px] sm:text-[11px] font-mono text-emerald-700 mt-0.5 leading-tight">
                  <span className="size-1 shrink-0 rounded-full bg-emerald-600" />
                  <span>148,200+ indexed directives</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* SMOOTH CURVED VECTOR DIVIDER (REPLACES STRAIGHT LINE)        */}
          {/* ------------------------------------------------------------ */}
          <div className="relative w-full py-2 my-2 overflow-visible">
            <svg
              className="w-full h-7 overflow-visible pointer-events-none"
              viewBox="0 0 1200 28"
              fill="none"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="curvedDividerGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#e5e7eb" stopOpacity="0.3" />
                  <stop offset="30%" stopColor="#eb5e28" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#eb5e28" stopOpacity="0.75" />
                  <stop offset="70%" stopColor="#eb5e28" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#e5e7eb" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              {/* Dynamic Smooth Wave Curve */}
              <path
                d="M 0 14 Q 300 2 600 16 T 1200 14"
                stroke="url(#curvedDividerGrad)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Glowing Center Pulse Node */}
              <circle
                cx="600"
                cy="16"
                r="3.5"
                fill="#eb5e28"
                className="animate-pulse"
              />
            </svg>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* BOTTOM ROW: STAT 3 (CENTER OFFSET) & STAT 4 (FAR RIGHT)     */}
          {/* ------------------------------------------------------------ */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-4 sm:gap-8 md:gap-12 items-start md:items-baseline">
            {/* Stepped Offset Spacer on Desktop */}
            <div className="hidden md:block md:col-span-3" />

            {/* STAT 3: 98% (Stepped to Center/Left) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="md:col-span-4 text-left group cursor-default min-w-0"
            >
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 500,
                  letterSpacing: "-1.5px",
                }}
                className="text-[34px] sm:text-[64px] lg:text-[74px] text-[#17181a] group-hover:text-gov-accent transition-colors duration-300 leading-none"
              >
                98%
              </div>
              <div className="mt-2.5 sm:mt-3 flex flex-col items-start gap-1">
                <span className="text-[13px] sm:text-[16px] text-[#111215] font-medium tracking-tight leading-snug">
                  Regulatory Concordance Rate
                </span>
                <div className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-blue-50/80 border border-blue-200 text-[9.5px] sm:text-[11px] font-mono text-blue-700 mt-0.5 leading-tight">
                  <span className="size-1 shrink-0 rounded-full bg-blue-600" />
                  <span>Zero hallucination certainty</span>
                </div>
              </div>
            </motion.div>

            {/* Spacer */}
            <div className="hidden md:block md:col-span-1" />

            {/* STAT 4: 99.98% (Far Right) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="md:col-span-4 text-left group cursor-default min-w-0"
            >
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 500,
                  letterSpacing: "-1.5px",
                }}
                className="text-[34px] sm:text-[64px] lg:text-[74px] text-[#17181a] group-hover:text-gov-accent transition-colors duration-300 leading-none"
              >
                99.98%
              </div>
              <div className="mt-2.5 sm:mt-3 flex flex-col items-start gap-1">
                <span className="text-[13px] sm:text-[16px] text-[#111215] font-medium tracking-tight leading-snug">
                  CBS System Synchronization
                </span>
                <div className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-amber-50/80 border border-amber-200 text-[9.5px] sm:text-[11px] font-mono text-amber-700 mt-0.5 leading-tight">
                  <span className="size-1 shrink-0 rounded-full bg-amber-600" />
                  <span>High availability CBS connectors</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
