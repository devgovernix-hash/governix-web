import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  FileText,
  Database,
} from "lucide-react";
import { Link } from "react-router-dom";
import aboutus from "../../assets/about/about.jpg";

// Premier Bank Logos for Marquee Ticker
import sbiLogo from "@/assets/banks/sbi.png";
import hdfcLogo from "@/assets/banks/hdfc.png";
import iciciLogo from "@/assets/banks/icici.png";
import axisLogo from "@/assets/banks/axis.png";
import bobLogo from "@/assets/banks/bob.png";
import pnbLogo from "@/assets/banks/pnb.png";
import canaraLogo from "@/assets/banks/canara.png";

const CLIENT_LOGOS = [
  { name: "State Bank of India", logo: sbiLogo },
  { name: "HDFC Bank", logo: hdfcLogo },
  { name: "ICICI Bank", logo: iciciLogo },
  { name: "Axis Bank", logo: axisLogo },
  { name: "Bank of Baroda", logo: bobLogo },
  { name: "Punjab National Bank", logo: pnbLogo },
  { name: "Canara Bank", logo: canaraLogo },
];

export default function AboutHero() {
  return (
    <section className="relative w-full bg-gov-background text-gov-text py-10 sm:py-16 lg:py-20 border-b border-gov-border overflow-hidden select-none">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute top-10 left-1/4 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-14 sm:space-y-18">
        {/* ============================================================ */}
        {/* TOP: HERO 2-COLUMN (COPY LEFT & EXECUTIVE PORTRAIT RIGHT)     */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ============================================================ */}
          {/* LEFT: SCALED EDITORIAL COPY & BANKING PLATFORM VALUE         */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow Badge (Theme standard dot + font-mono) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 text-[12px] font-mono font-bold tracking-widest text-gov-accent uppercase"
            >
              <span className="size-1.5 rounded-full bg-gov-accent" />
              <span>About Governix</span>
            </motion.div>

            {/* Main Headline (Theme standard Sora 500 font-medium, consistent thickness) */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="mt-4 text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.15] tracking-tight font-medium"
            >
              Redefining the
              <span className="block mt-1 text-gov-accent font-medium">
                Future of Banking AI.
              </span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 font-sans text-[15.5px] sm:text-[17px] text-gov-secondary leading-relaxed font-normal max-w-[560px]"
            >
              Governix is an enterprise banking intelligence and AI governance
              platform engineered specifically for scheduled commercial banks
              and financial institutions. We bridge Core Banking Systems (CBS),
              RBI regulatory circulars, and branch operations with
              hardware-enforced cryptographic isolation and deterministic
              grounding.
            </motion.p>

            {/* CTA Buttons (Theme standard dimensions and typography) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/contact"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gov-accent hover:bg-gov-accent/90 px-6 text-[14px] font-semibold !text-white shadow-sm transition-all hover:shadow-md cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span style={{ color: "#ffffff" }}>Contact Us</span>
                <ArrowRight
                  className="size-3.5 text-white transition-transform group-hover:translate-x-1"
                  style={{ color: "#ffffff" }}
                />
              </Link>

              <Link
                to="/solutions"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gov-text hover:bg-black px-5 text-[14px] font-semibold !text-white shadow-xs transition-all hover:shadow-md cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span style={{ color: "#ffffff" }}>Explore Platform</span>
                <ArrowUpRight
                  className="size-3.5 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "#ffffff" }}
                />
              </Link>
            </motion.div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT: EXECUTIVE PORTRAIT & GOVERNANCE RADAR CARD            */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[440px]"
            >
              {/* Main Executive Portrait Container */}
              <div className="relative aspect-[4/4.8] w-full rounded-[36px] overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.08)] border border-gray-100 bg-[#ebe5de]">
                <img
                  src={aboutus}
                  alt="Banking Executive Leadership"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />

                {/* Subtle Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Banking Governance Radar Card */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute -bottom-6 -left-4 sm:-left-8 z-20 pointer-events-auto"
              >
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.2,
                    ease: "easeInOut",
                  }}
                  className="w-[270px] sm:w-[310px] rounded-2xl bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-[0_24px_45px_rgba(0,0,0,0.14)] border border-gray-100 text-left"
                >
                  {/* Header Label & Verified Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-wider">
                      Governance Radar
                    </span>
                    <div className="flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full text-[10.5px] font-bold font-mono">
                      <TrendingUp className="size-3 text-emerald-600" />
                      <span>100% Grounded</span>
                    </div>
                  </div>

                  {/* Quantitative Metric */}
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span
                      style={{ fontFamily: "Sora, sans-serif" }}
                      className="text-[26px] sm:text-[30px] font-bold text-[#111215] tracking-tight leading-none"
                    >
                      148,200+
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">
                      Clauses Indexed
                    </span>
                  </div>

                  {/* Active Banking Streams */}
                  <div className="mt-3.5 pt-3 border-t border-gray-100 space-y-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-semibold block">
                      Active Policy Streams
                    </span>

                    {/* Banking Stream 1 */}
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <div className="size-7 rounded-lg bg-orange-50 text-gov-accent flex items-center justify-center shrink-0 border border-gov-accent/20">
                          <FileText className="size-3.5" />
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800 block leading-tight">
                            RBI Master Directions
                          </span>
                          <span className="text-[10px] text-gray-400 block">
                            Housing Finance · 0.12ms
                          </span>
                        </div>
                      </div>
                      <span className="text-[10.5px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        Verified
                      </span>
                    </div>

                    {/* Banking Stream 2 */}
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <div className="size-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
                          <ShieldCheck className="size-3.5" />
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800 block leading-tight">
                            Branch Clearance RBAC
                          </span>
                          <span className="text-[10px] text-gray-400 block">
                            Dual-Custody Approvals
                          </span>
                        </div>
                      </div>
                      <span className="text-[10.5px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        Sealed
                      </span>
                    </div>

                    {/* Banking Stream 3 */}
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <div className="size-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200">
                          <Database className="size-3.5" />
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800 block leading-tight">
                            Core Banking (CBS)
                          </span>
                          <span className="text-[10px] text-gray-400 block">
                            Finacle & BaNCS Gateway
                          </span>
                        </div>
                      </div>
                      <span className="text-[10.5px] font-mono font-bold text-gov-accent bg-orange-50 px-1.5 py-0.5 rounded">
                        Active
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM: MARQUEE TAB (TITLE, DESCRIPTION & LOGO TICKER)        */}
        {/* ============================================================== */}
        <div className="pt-10 sm:pt-14 border-t border-gov-border/60 space-y-6 sm:space-y-8">
          {/* Full-Width Smooth Continuous Infinite Marquee Ticker */}
          <div className="relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_6%,_black_94%,transparent_100%)] pt-2 pb-2">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                duration: 28,
                ease: "linear",
              }}
              className="flex w-max items-center gap-14 sm:gap-20"
            >
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map(
                (client, idx) => (
                  <div
                    key={`${client.name}-${idx}`}
                    className="flex items-center justify-center shrink-0 px-4 opacity-65 hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="h-7 sm:h-8.5 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                      loading="lazy"
                    />
                  </div>
                ),
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
