import React from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutStatsSection() {
  return (
    <section className="relative w-full bg-white text-gov-text py-16 sm:py-22 lg:py-28 border-b border-gov-border/60 overflow-hidden select-none">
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
        {/* SECTION HEADER: 2-COLUMN SPLIT (CONSISTENT WITH SECURITY PAGE) */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-end mb-14 sm:mb-18 lg:mb-20">
          {/* Left Column: Eyebrow + Unified Sora Semibold Headline */}
          <div className="lg:col-span-7 text-left space-y-3.5">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase"
            >
              <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
              <span>Institutional Scale & Velocity</span>
            </motion.div>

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
              className="text-[34px] sm:text-[44px] lg:text-[50px] leading-[1.14]"
            >
              Powering Growth for
              <span className="block mt-1 text-gov-accent font-semibold">
                Businesses Everywhere
              </span>
            </motion.h2>
          </div>

          {/* Right Column: Clean Description Aligned with Security/About Tone */}
          <div className="lg:col-span-5 text-left lg:pb-1.5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-[15px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal"
            >
              More than 50,000 users in 25+ countries trust us with their
              payments, deterministic compliance, and financial growth.
            </motion.p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* STAGGERED STATS GRID WITH SORA SEMIBOLD (UNIFIED TYPOGRAPHY)   */}
        {/* ============================================================== */}
        <div className="relative w-full space-y-10 sm:space-y-12">
          {/* ------------------------------------------------------------ */}
          {/* TOP ROW: STAT 1 (LEFT) & STAT 2 (RIGHT)                      */}
          {/* ------------------------------------------------------------ */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-baseline">
            {/* STAT 1: 150k+ (Left Aligned) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="md:col-span-5 text-left group cursor-default"
            >
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 600,
                  letterSpacing: "-2px",
                }}
                className="text-[54px] sm:text-[68px] lg:text-[80px] text-[#17181a] group-hover:text-gov-accent transition-colors duration-300 leading-none"
              >
                150k+
              </div>
              <p className="text-[14px] sm:text-[15.5px] text-gray-500 font-normal mt-3">
                50,000+ Active Users
              </p>
            </motion.div>

            {/* Middle Spacer */}
            <div className="hidden md:block md:col-span-1" />

            {/* STAT 2: $2B+ (Right Aligned) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="md:col-span-6 text-left group cursor-default"
            >
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 600,
                  letterSpacing: "-2px",
                }}
                className="text-[54px] sm:text-[68px] lg:text-[80px] text-[#17181a] group-hover:text-gov-accent transition-colors duration-300 leading-none"
              >
                $2B+
              </div>
              <p className="text-[14px] sm:text-[15.5px] text-gray-500 font-normal mt-3">
                Billion Transactions
              </p>
            </motion.div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* SUBTLE HAIRLINE DIVIDER (MATCHING REFERENCE IMAGE)          */}
          {/* ------------------------------------------------------------ */}
          <div className="w-full border-t border-gray-200/70" />

          {/* ------------------------------------------------------------ */}
          {/* BOTTOM ROW: STAT 3 (CENTER OFFSET) & STAT 4 (FAR RIGHT)     */}
          {/* ------------------------------------------------------------ */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-baseline">
            {/* Stepped Offset Spacer on Desktop */}
            <div className="hidden md:block md:col-span-3" />

            {/* STAT 3: 98% (Stepped to Center/Left) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="md:col-span-4 text-left group cursor-default"
            >
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 600,
                  letterSpacing: "-2px",
                }}
                className="text-[54px] sm:text-[68px] lg:text-[80px] text-[#17181a] group-hover:text-gov-accent transition-colors duration-300 leading-none"
              >
                98%
              </div>
              <p className="text-[14px] sm:text-[15.5px] text-gray-500 font-normal mt-3">
                Customer Satisfaction
              </p>
            </motion.div>

            {/* Spacer */}
            <div className="hidden md:block md:col-span-1" />

            {/* STAT 4: 100+ (Far Right) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="md:col-span-4 text-left group cursor-default"
            >
              <div
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 600,
                  letterSpacing: "-2px",
                }}
                className="text-[54px] sm:text-[68px] lg:text-[80px] text-[#17181a] group-hover:text-gov-accent transition-colors duration-300 leading-none"
              >
                100+
              </div>
              <p className="text-[14px] sm:text-[15.5px] text-gray-500 font-normal mt-3">
                Team Member
              </p>
            </motion.div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SUBTLE INSTITUTIONAL BOTTOM CITATION BAR                       */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="mt-16 sm:mt-20 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-[12px] font-mono text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-3.5 text-gov-accent" />
              <span>FIPS 140-3 Hardware HSM Enforced</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-3.5 text-emerald-600" />
              <span>Zero Compliance Drift Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-3.5 text-gray-600" />
              <span>Sub-Second Regulatory Delta Diffing</span>
            </div>
          </div>

          <div>
            <Link
              to="/#contact"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold text-gov-accent hover:text-gov-accent/90 transition-colors"
            >
              <span>Explore Platform Capabilities</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
