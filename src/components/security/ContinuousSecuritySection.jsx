import React from "react";
import { motion } from "motion/react";
import {
  Database,
  ShieldCheck,
  FileText,
  Lock,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  Shield,
  Layers,
} from "lucide-react";
import { Link } from "react-router-dom";

// Premier Bank Logos
import sbiLogo from "@/assets/banks/sbi.png";
import hdfcLogo from "@/assets/banks/hdfc.png";
import iciciLogo from "@/assets/banks/icici.png";
import axisLogo from "@/assets/banks/axis.png";
import bobLogo from "@/assets/banks/bob.png";
import pnbLogo from "@/assets/banks/pnb.png";
import canaraLogo from "@/assets/banks/canara.png";

// Banking partner logos list
const BANK_LOGOS = [
  { name: "State Bank of India", logo: sbiLogo },
  { name: "HDFC Bank", logo: hdfcLogo },
  { name: "ICICI Bank", logo: iciciLogo },
  { name: "Axis Bank", logo: axisLogo },
  { name: "Bank of Baroda", logo: bobLogo },
  { name: "Punjab National Bank", logo: pnbLogo },
  { name: "Canara Bank", logo: canaraLogo },
];

export default function ContinuousSecuritySection() {
  return (
    <section className="relative w-full bg-white text-gov-text pt-12 sm:pt-16 lg:pt-20 pb-14 sm:pb-18 lg:pb-22 border-b border-gov-border/60 overflow-hidden select-none">
      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-12 sm:space-y-16 lg:space-y-20">
        {/* ============================================================== */}
        {/* TOP SECTION: TRUSTED BY PREMIER BANKING SYSTEMS & LOGO BAR     */}
        {/* ============================================================== */}
        <div className="text-center max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {/* Eyebrow Tag */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase"
          >
            <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
            <span>Institutional Security & Trust</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 600,
              letterSpacing: "-1.2px",
              color: "#17181a",
            }}
            className="text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.2]"
          >
            Trusted by security teams
            <span className="block mt-1 text-gov-accent">
              securing premier banking systems
            </span>
          </motion.h2>

          {/* Staggered Animated Bank Logos Row */}
          <div className="flex flex-wrap items-center justify-center gap-7 sm:gap-11 lg:gap-14 pt-1">
            {BANK_LOGOS.map((bank, idx) => (
              <motion.div
                key={bank.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: "easeOut",
                }}
                whileHover={{ scale: 1.08 }}
                className="group flex items-center justify-center p-2 rounded-xl cursor-pointer"
              >
                <img
                  src={bank.logo}
                  alt={bank.name}
                  className="h-6 sm:h-7.5 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM TWO-COLUMN: CONTINUOUS SECURITY & BANKING INFINITY LOOP */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ============================================================ */}
          {/* LEFT: CONTINUOUS BANKING SECURITY INFINITY LOOP VISUAL        */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center"
          >
            {/* Visual Canvas Box in Warm Governix Theme */}
            <div className="relative w-full max-w-[540px] aspect-[4/3] min-h-[360px] sm:min-h-[400px] rounded-3xl bg-gradient-to-br from-white via-orange-50/20 to-gray-50/50 border border-gov-border/80 shadow-[0_16px_40px_rgba(235,94,40,0.04)] p-4 sm:p-6 flex items-center justify-center overflow-hidden">
              {/* Subtle Technical Dot Grid */}
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:20px_20px] opacity-40"
                aria-hidden="true"
              />

              {/* Ambient Radial Theme Halos */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.35, 0.2],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut",
                }}
                className="absolute top-1/4 left-1/4 w-48 h-48 bg-gov-accent/15 rounded-full blur-3xl pointer-events-none"
              />
              <motion.div
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.15, 0.3, 0.15],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 7,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-amber-200/25 rounded-full blur-3xl pointer-events-none"
              />

              {/* SVG Continuous Infinity Loop (Figure-8 Track) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg
                  className="w-[85%] h-[75%]"
                  viewBox="0 0 500 300"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Governix Flame Orange / Amber Gradient */}
                    <linearGradient
                      id="infinityThemeGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#eb5e28" stopOpacity="0.9" />
                      <stop
                        offset="50%"
                        stopColor="#ff7a45"
                        stopOpacity="0.75"
                      />
                      <stop
                        offset="100%"
                        stopColor="#ffb054"
                        stopOpacity="0.9"
                      />
                    </linearGradient>

                    <filter
                      id="trackGlowTheme"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feComposite
                        in="SourceGraphic"
                        in2="blur"
                        operator="over"
                      />
                    </filter>
                  </defs>

                  {/* Base Track in Warm Tint */}
                  <path
                    d="M 125,150 C 40,70 40,230 125,230 C 210,230 290,70 375,70 C 460,70 460,230 375,230 C 290,230 210,70 125,70 C 40,70 40,230 125,230"
                    stroke="#fed7aa"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="6 8"
                    opacity="0.85"
                  />

                  {/* Continuous Flowing Energy Laser Pulse */}
                  <motion.path
                    d="M 125,150 C 40,70 40,230 125,230 C 210,230 290,70 375,70 C 460,70 460,230 375,230 C 290,230 210,70 125,70 C 40,70 40,230 125,230"
                    stroke="url(#infinityThemeGrad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="60 180"
                    animate={{
                      strokeDashoffset: [0, -480],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 4.5,
                      ease: "linear",
                    }}
                    filter="url(#trackGlowTheme)"
                    fill="none"
                  />
                </svg>
              </div>

              {/* 4 Interactive Banking Nodes on the Track */}

              {/* 1. Top-Left Node: Core Banking APIs (CBS) */}
              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.2,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-[16%] left-[12%] sm:left-[16%] flex flex-col items-center z-10 cursor-pointer"
              >
                <div className="size-11 sm:size-12 rounded-2xl bg-white border border-gov-accent/30 shadow-[0_4px_16px_rgba(235,94,40,0.15)] flex items-center justify-center text-gov-accent transition-colors hover:border-gov-accent">
                  <Database className="size-5" />
                </div>
                <span className="text-[11px] sm:text-[11.5px] font-semibold text-gray-800 mt-2 whitespace-nowrap bg-white/95 px-2.5 py-0.5 rounded-md backdrop-blur-xs shadow-2xs border border-gray-100">
                  Core Banking APIs
                </span>
              </motion.div>

              {/* 2. Bottom-Left Node: Identity Access Cloud */}
              <motion.div
                animate={{ y: [3, -3, 3] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.6,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                whileHover={{ scale: 1.1 }}
                className="absolute bottom-[16%] left-[10%] sm:left-[14%] flex flex-col items-center z-10 cursor-pointer"
              >
                <div className="size-11 sm:size-12 rounded-2xl bg-white border border-gov-accent/30 shadow-[0_4px_16px_rgba(235,94,40,0.15)] flex items-center justify-center text-gov-accent transition-colors hover:border-gov-accent">
                  <ShieldCheck className="size-5" />
                </div>
                <span className="text-[11px] sm:text-[11.5px] font-semibold text-gray-800 mt-2 whitespace-nowrap bg-white/95 px-2.5 py-0.5 rounded-md backdrop-blur-xs shadow-2xs border border-gray-100">
                  Identity Access Cloud
                </span>
              </motion.div>

              {/* 3. Top-Right Node: Regulatory Directives */}
              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.4,
                  ease: "easeInOut",
                  delay: 0.2,
                }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-[16%] right-[10%] sm:right-[14%] flex flex-col items-center z-10 cursor-pointer"
              >
                <div className="size-11 sm:size-12 rounded-2xl bg-white border border-gov-accent/30 shadow-[0_4px_16px_rgba(235,94,40,0.15)] flex items-center justify-center text-gov-accent transition-colors hover:border-gov-accent">
                  <FileText className="size-5" />
                </div>
                <span className="text-[11px] sm:text-[11.5px] font-semibold text-gray-800 mt-2 whitespace-nowrap bg-white/95 px-2.5 py-0.5 rounded-md backdrop-blur-xs shadow-2xs border border-gray-100">
                  Regulatory Directives
                </span>
              </motion.div>

              {/* 4. Bottom-Right Node: Hardware HSM */}
              <motion.div
                animate={{ y: [3, -3, 3] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.8,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                whileHover={{ scale: 1.1 }}
                className="absolute bottom-[16%] right-[12%] sm:right-[16%] flex flex-col items-center z-10 cursor-pointer"
              >
                <div className="size-11 sm:size-12 rounded-2xl bg-white border border-gov-accent/30 shadow-[0_4px_16px_rgba(235,94,40,0.15)] flex items-center justify-center text-gov-accent transition-colors hover:border-gov-accent">
                  <Lock className="size-5" />
                </div>
                <span className="text-[11px] sm:text-[11.5px] font-semibold text-gray-800 mt-2 whitespace-nowrap bg-white/95 px-2.5 py-0.5 rounded-md backdrop-blur-xs shadow-2xs border border-gray-100">
                  Cryptographic HSM
                </span>
              </motion.div>

              {/* Center Intersection Hub: Continuous Sync Engine in Governix Dark Theme */}
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="relative z-20 flex flex-col items-center cursor-pointer"
              >
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 8px 24px rgba(235,94,40,0.25)",
                      "0 8px 36px rgba(235,94,40,0.45)",
                      "0 8px 24px rgba(235,94,40,0.25)",
                    ],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut",
                  }}
                  className="size-14 sm:size-16 rounded-2xl bg-[#111215] border-2 border-gov-accent/60 flex items-center justify-center text-white"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 7,
                      ease: "linear",
                    }}
                  >
                    <RefreshCw className="size-6 text-gov-accent" />
                  </motion.div>
                </motion.div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gov-accent mt-2 bg-white/95 px-2.5 py-0.5 rounded-full border border-gov-accent/30 shadow-xs">
                  Continuous Policy Sync
                </span>
              </motion.div>
            </div>

            {/* Banking Live Audit Seal Docked Below Visual */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full max-w-[540px] mt-3 bg-white/95 border border-gov-border/70 rounded-2xl px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-gray-700 shadow-xs"
            >
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-gov-accent animate-ping" />
                <span className="text-gray-800 font-semibold">
                  Zero Compliance Drift:
                </span>
                <span className="text-gov-accent font-bold">100% Grounded</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                <ShieldCheck className="size-3.5 text-emerald-600" />
                <span>RBI Master Direction Aligned</span>
              </div>
            </motion.div>
          </motion.div>

          {/* ============================================================ */}
          {/* RIGHT: EDITORIAL HEADLINE & VALUE PROPOSITION (GOVERNIX THEME)*/}
          {/* ============================================================ */}
          <div className="lg:col-span-6 relative z-10 flex flex-col items-start text-left space-y-5">
            {/* Tag Pill with Governix Flame Orange Theme Marker */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase"
            >
              <span className="size-2 rounded-xs bg-gov-accent shadow-[0_0_6px_#eb5e28]" />
              <span>WHY IT MATTERS</span>
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16]"
            >
              Why security needs
              <span className="block mt-1 text-gov-accent">
                to be continuous
              </span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-[15px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-[500px]"
            >
              Growing banking systems create new risks. Continuous security
              keeps them visible and under control.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="text-[13.5px] sm:text-[14px] text-gray-500 leading-relaxed font-normal max-w-[500px]"
            >
              Regulatory circulars evolve daily and branch operations expand
              rapidly across thousands of desks. Periodic audits leave critical
              blind spots. Governix provides continuous AI governance, ensuring
              every banker query, circular citation, and core banking policy
              check remains strictly grounded, auditable, and compliant in real
              time.
            </motion.p>

            {/* 3 Core Continuous Safeguards in Governix Theme */}
            <div className="space-y-3 pt-2 w-full max-w-[500px]">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.22 }}
                whileHover={{ x: 6 }}
                className="flex items-start gap-3 p-2.5 rounded-2xl transition-all hover:bg-orange-50/40 hover:border-gov-accent/25 border border-transparent cursor-default"
              >
                <span className="size-6 rounded-lg bg-gov-accent/10 border border-gov-accent/25 text-gov-accent flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="size-4 text-gov-accent" />
                </span>
                <div>
                  <h4 className="text-[14.5px] font-semibold text-gray-900">
                    Automated Circular Delta Tracking
                  </h4>
                  <p className="text-[12.5px] text-gray-500 leading-normal mt-0.5">
                    Continuous ingestion of RBI Master Directions with instant
                    version delta-diffing across branches.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.28 }}
                whileHover={{ x: 6 }}
                className="flex items-start gap-3 p-2.5 rounded-2xl transition-all hover:bg-orange-50/40 hover:border-gov-accent/25 border border-transparent cursor-default"
              >
                <span className="size-6 rounded-lg bg-gov-accent/10 border border-gov-accent/25 text-gov-accent flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="size-4 text-gov-accent" />
                </span>
                <div>
                  <h4 className="text-[14.5px] font-semibold text-gray-900">
                    Pre-Retrieval Policy Gates
                  </h4>
                  <p className="text-[12.5px] text-gray-500 leading-normal mt-0.5">
                    Cryptographic isolation preventing outdated branch SOPs or
                    cross-tenant documents from answering queries.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.34 }}
                whileHover={{ x: 6 }}
                className="flex items-start gap-3 p-2.5 rounded-2xl transition-all hover:bg-orange-50/40 hover:border-gov-accent/25 border border-transparent cursor-default"
              >
                <span className="size-6 rounded-lg bg-gov-accent/10 border border-gov-accent/25 text-gov-accent flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="size-4 text-gov-accent" />
                </span>
                <div>
                  <h4 className="text-[14.5px] font-semibold text-gray-900">
                    Immutable Compliance Audit Trail
                  </h4>
                  <p className="text-[12.5px] text-gray-500 leading-normal mt-0.5">
                    Sub-second cryptographic logs providing tamper-proof
                    traceability for internal vigilance and regulatory audits.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
