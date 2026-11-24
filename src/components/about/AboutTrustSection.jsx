import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Database,
  ArrowRight,
  TrendingUp,
  Search,
  Check,
  Sparkles,
  Users,
  Lock,
  MessageSquare,
  Bot,
  Send,
  Paperclip,
  Clock,
  Building2,
  Zap,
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

const CLIENT_LOGOS = [
  { name: "State Bank of India", logo: sbiLogo },
  { name: "HDFC Bank", logo: hdfcLogo },
  { name: "ICICI Bank", logo: iciciLogo },
  { name: "Axis Bank", logo: axisLogo },
  { name: "Bank of Baroda", logo: bobLogo },
  { name: "Punjab National Bank", logo: pnbLogo },
  { name: "Canara Bank", logo: canaraLogo },
];

// Interactive Banking Chatbot Scenarios
const CHATBOT_SESSIONS = [
  {
    id: "psl",
    chip: "PSL Small Farmer Mandates",
    userQuery:
      "What is the mandatory PSL sub-target for small and marginal farmers under RBI directions?",
    desk: "Branch Credit Desk · Desk #4102",
    time: "Just now",
    aiAnswer:
      "Under RBI Master Direction FIDD.CO.Plan.BC.08/2026, the mandatory sub-target is strictly 10.0% of Adjusted Net Bank Credit (ANBC) or CEOBE, whichever is higher, applicable uniformly across all domestic commercial branches.",
    statutoryNote:
      "Direct farmer disbursements must be logged with verified KCC ledger references in CBS.",
    citation: "RBI/2026/MD-088 · Section 7.1 (Page 19)",
    directiveNo: "RBI/2026/MD-088",
    confidence: "100% Grounded",
    verificationTag: "Core CBS Grounded",
  },
  {
    id: "kyc",
    chip: "Video KYC 10-Yr Retention",
    userQuery:
      "What is the mandatory Video KYC document retention and tamper-proof audit log period?",
    desk: "AML & Onboarding Desk · Desk #1088",
    time: "2m ago",
    aiAnswer:
      "Under RBI/2024-25/Dir-88 Clause 14.8, all Video CIP audio-visual recordings, geo-coordinates, and cryptographic validation hashes must be preserved for a mandatory minimum of 10 years in tamper-evident storage.",
    statutoryNote:
      "Requires SHA-256 digital seals and hardware HSM key custody before branch verification.",
    citation: "Master Direction KYC · Clause 14.8 (Page 48)",
    directiveNo: "RBI/2025/KYC-014",
    confidence: "100% Grounded",
    verificationTag: "FIPS 140-3 Sealed",
  },
  {
    id: "fldg",
    chip: "Digital Lending 5% FLDG",
    userQuery:
      "What is the statutory cap on First Loss Default Guarantee (FLDG) for digital lending arrangements?",
    desk: "Fintech & Credit Risk · Desk #3024",
    time: "5m ago",
    aiAnswer:
      "Under RBI Digital Lending Circular DOR.CRE.REC.66, total First Loss Default Guarantee (FLDG) extended across any synthetic lending portfolio shall not exceed 5% of the respective loan portfolio amount.",
    statutoryNote:
      "Direct invocation SLA capped at 30 days past due (DPD) with explicit Board oversight.",
    citation: "RBI/2022-23/111 DOR.CRE.REC.66 · Page 12",
    directiveNo: "RBI/2024/DLG-05",
    confidence: "100% Grounded",
    verificationTag: "Audit Trail Ingested",
  },
];

export default function AboutTrustSection() {
  const [activeSessionIndex, setActiveSessionIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  // Auto-cycle through chatbot sessions every 6.5s to show live capability
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSessionIndex((prev) => (prev + 1) % CHATBOT_SESSIONS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const activeSession = CHATBOT_SESSIONS[activeSessionIndex];

  const handleSelectSession = (index) => {
    if (index === activeSessionIndex) return;
    setIsTyping(true);
    setActiveSessionIndex(index);
    setTimeout(() => setIsTyping(false), 300);
  };

  return (
    <section className="relative w-full bg-[#fbfbfe] text-gov-text py-16 sm:py-22 lg:py-28 border-b border-gov-border/60 overflow-hidden select-none">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-10 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.05),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-12 sm:space-y-16 lg:space-y-20">
        {/* ============================================================== */}
        {/* TOP SECTION: TITLE, DESCRIPTION & FULL-WIDTH MARQUEE TICKER    */}
        {/* ============================================================== */}
        <div className="space-y-6 sm:space-y-8">
          {/* Header Title & Description */}
          <div className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase"
            >
              <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
              <span>Enterprise Institutional Trust</span>
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.06 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1px",
                color: "#17181a",
              }}
              className="text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.2]"
            >
              Building Trust With Global Clients
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-[14.5px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-2xl mx-auto"
            >
              Empowering scheduled commercial banks, regional offices, and
              financial institutions with deterministic AI governance,
              regulatory compliance, and zero-drift operational precision.
            </motion.p>
          </div>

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

        {/* ============================================================== */}
        {/* MAIN BENTO GRID: INTERACTIVE CHATBOT (LEFT) & 3 BALANCED CARDS */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* ============================================================ */}
          {/* LEFT: LARGE CARD WITH INTERACTIVE BANKING AI CHATBOT         */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-white via-orange-50/15 to-gray-50/50 border border-gov-border/80 p-7 sm:p-9 shadow-[0_20px_50px_rgba(235,94,40,0.04)] flex flex-col justify-between relative overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gov-accent/6 rounded-full blur-3xl pointer-events-none" />

            {/* Editorial Copy */}
            <div className="space-y-3.5 text-left relative z-10 max-w-xl mb-6 sm:mb-8">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase"
              >
                <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
                <span>Zero-Trust Architecture</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.08 }}
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 600,
                  letterSpacing: "-1.5px",
                  color: "#17181a",
                }}
                className="text-[34px] sm:text-[42px] lg:text-[46px] leading-[1.12]"
              >
                Redefining
                <span className="block mt-1 text-gov-accent font-semibold">
                  the Future of Finance
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="text-[14.5px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal"
              >
                We are on a mission to make banking intelligence deterministic,
                verifiable, and cryptographic through zero-trust AI governance
                and instant circular grounding.
              </motion.p>
            </div>

            {/* ========================================================== */}
            {/* INTERACTIVE AI BANKING CHATBOT INTERFACE                   */}
            {/* ========================================================== */}
            <div className="relative w-full flex items-center justify-center pt-1 sm:pt-2">
              <div className="relative w-full max-w-[460px] sm:max-w-[490px] bg-white rounded-[28px] sm:rounded-[32px] border-2 border-gray-200/90 shadow-[0_20px_45px_rgba(0,0,0,0.06)] p-4 sm:p-5 text-left overflow-visible">
                {/* Chatbot Top Header Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="size-8 rounded-xl bg-gov-accent text-white flex items-center justify-center shadow-xs">
                      <Bot className="size-4 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12.5px] font-bold text-gray-900 leading-tight">
                          Governix Core Copilot
                        </span>
                        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <span className="text-[10px] font-mono text-gray-400 block">
                        RBI Master Directions · CBS Active
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/90 px-2.5 py-0.5 rounded-full">
                    Live Grounded
                  </span>
                </div>
                {/* Chat Messages Stream */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSession.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-3"
                  >
                    {/* 1. Banker / User Message Bubble */}
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1.5 mb-1 text-[10px] font-mono text-gray-400">
                        <Users className="size-3 text-gov-accent" />
                        <span>{activeSession.desk}</span>
                        <span>·</span>
                        <span>{activeSession.time}</span>
                      </div>
                      <div className="max-w-[92%] bg-gray-100 text-gray-900 rounded-2xl rounded-tr-xs px-3.5 py-2.5 text-[12px] sm:text-[12.5px] font-medium leading-snug border border-gray-200/60">
                        {activeSession.userQuery}
                      </div>
                    </div>

                    {/* 2. Governix AI Assistant Answer Bubble */}
                    <div className="flex items-start gap-2 pt-0.5">
                      <div className="size-6 rounded-lg bg-orange-50 text-gov-accent flex items-center justify-center shrink-0 border border-gov-accent/25 mt-0.5">
                        <Sparkles className="size-3.5" />
                      </div>
                      <div className="w-full bg-orange-50/50 border border-orange-100 rounded-2xl rounded-tl-xs p-3 space-y-2 text-left">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gov-accent">
                            Grounded Policy Answer
                          </span>
                          <span className="text-[10px] font-mono text-emerald-700 font-bold flex items-center gap-1 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200/80">
                            <Check className="size-2.5" /> 100% Deterministic
                          </span>
                        </div>

                        <p className="text-[11.5px] sm:text-[12px] text-gray-800 leading-relaxed font-normal">
                          {activeSession.aiAnswer}
                        </p>

                        <div className="text-[10.5px] text-gray-600 bg-white/90 p-2 rounded-xl border border-orange-100/80 flex items-start gap-1.5">
                          <FileText className="size-3 text-gov-accent shrink-0 mt-0.5" />
                          <span className="leading-tight font-mono text-[10px]">
                            {activeSession.citation}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Chat Input Bar */}
                <div className="mt-3.5 pt-2.5 border-t border-gray-100 flex items-center gap-2">
                  <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 flex items-center justify-between text-[11.5px] text-gray-500">
                    <span className="truncate">
                      Ask RBI circulars, CBS policies, KYC/AML...
                    </span>
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.9,
                        ease: "linear",
                      }}
                      className="text-gov-accent font-bold"
                    >
                      |
                    </motion.span>
                  </div>
                  <button
                    onClick={() =>
                      handleSelectSession(
                        (activeSessionIndex + 1) % CHATBOT_SESSIONS.length,
                      )
                    }
                    className="size-9 rounded-xl bg-gov-accent hover:opacity-95 text-white flex items-center justify-center shrink-0 shadow-sm shadow-gov-accent/30 transition-transform active:scale-95 cursor-pointer"
                    title="Send query"
                  >
                    <Send className="size-3.5 text-white" />
                  </button>
                </div>

                {/* ====================================================== */}
                {/* 3 TRUE INFINITE FLOATING BADGES AROUND THE CHATBOT     */}
                {/* ====================================================== */}

                {/* FLOATING BADGE 1 (Top-Right): Ingestion Seal */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="absolute -top-3.5 -right-3 sm:-right-6 z-20 pointer-events-auto"
                >
                  <motion.div
                    animate={{ y: [-4.5, 4.5, -4.5] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3.6,
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.06 }}
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3 shadow-xl border border-gray-100 flex items-center gap-2.5 cursor-pointer"
                  >
                    <div className="size-8 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center shrink-0 border border-gov-accent/25 shadow-xs">
                      <FileText className="size-4" />
                    </div>
                    <div className="text-left">
                      <span className="text-[9.5px] font-mono text-gray-400 uppercase block font-bold">
                        RBI Directive
                      </span>
                      <span className="text-[11px] sm:text-[11.5px] font-mono font-bold text-gray-900 block leading-tight">
                        {activeSession.directiveNo}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>

                {/* FLOATING BADGE 2 (Bottom-Left): Grounding Confidence */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                  className="absolute -bottom-4 -left-3 sm:-left-6 z-20 pointer-events-auto"
                >
                  <motion.div
                    animate={{ y: [4.5, -4.5, 4.5] }}
                    transition={{
                      repeat: Infinity,
                      duration: 4.2,
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.06 }}
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3 shadow-xl border border-gray-100 flex items-center gap-2.5 cursor-pointer"
                  >
                    <div className="size-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200 shadow-xs">
                      <ShieldCheck className="size-4" />
                    </div>
                    <div className="text-left">
                      <span className="text-[9.5px] font-mono text-gray-400 uppercase block font-bold">
                        Zero Drift
                      </span>
                      <span className="text-[11px] sm:text-[11.5px] font-mono font-bold text-emerald-600 block leading-tight">
                        100% Grounded
                      </span>
                    </div>
                  </motion.div>
                </motion.div>

                {/* FLOATING BADGE 3 (Bottom-Right): CBS Sync Active */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  className="absolute -bottom-5 right-2 sm:right-5 z-20 pointer-events-auto"
                >
                  <motion.div
                    animate={{ y: [-3.5, 3.5, -3.5] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3.2,
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.06 }}
                    className="bg-white/95 backdrop-blur-md rounded-2xl px-3.5 py-2 shadow-xl border border-gray-100 flex items-center gap-2 cursor-pointer"
                  >
                    <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                    <Database className="size-3.5 text-gov-accent" />
                    <span className="text-[10.5px] font-mono font-bold text-gray-800">
                      CBS Sync Active
                    </span>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: 3 BALANCED CARDS WITH HOVER LIFTS & FULL COPY  */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5 justify-between">
            {/* CARD 1 (Top): USER AVATAR STACK & 150K+ STAT */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-white border border-gov-border/80 p-6 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_38px_rgba(235,94,40,0.08)] transition-all duration-300 space-y-4 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-gray-500 uppercase tracking-wider">
                  <Users className="size-3.5 text-gov-accent" />
                  <span>Institutional Adoption</span>
                </div>
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Officer Avatars Stack with Hover Spread */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center -space-x-3 group">
                  <motion.img
                    whileHover={{ scale: 1.15, zIndex: 10 }}
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                    alt="Banking Officer"
                    className="size-11 rounded-full object-cover border-2 border-white shadow-sm transition-transform"
                  />
                  <motion.img
                    whileHover={{ scale: 1.15, zIndex: 10 }}
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                    alt="Risk Analyst"
                    className="size-11 rounded-full object-cover border-2 border-white shadow-sm transition-transform"
                  />
                  <motion.img
                    whileHover={{ scale: 1.15, zIndex: 10 }}
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
                    alt="Compliance Manager"
                    className="size-11 rounded-full object-cover border-2 border-white shadow-sm transition-transform"
                  />
                  <div className="size-11 rounded-full bg-[#111215] text-white flex items-center justify-center font-bold text-[15px] border-2 border-white shadow-md">
                    +
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-baseline justify-end gap-1.5">
                    <span
                      style={{ fontFamily: "Sora, sans-serif" }}
                      className="text-[34px] sm:text-[38px] font-bold text-[#111215] tracking-tight leading-none"
                    >
                      150k+
                    </span>
                  </div>
                  <span className="text-[12px] font-semibold text-gray-600 block mt-0.5">
                    Bank Users
                  </span>
                </div>
              </div>

              {/* Rich Institutional Text */}
              <p className="text-[12.5px] sm:text-[13px] text-gray-500 leading-relaxed">
                Empowering branch managers, credit risk officers, and internal
                vigilance teams across India's premier public and private
                banking networks.
              </p>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>1,200+ Branches Governed</span>
                <span className="font-semibold text-emerald-600">
                  ₹4.2L Cr Audited
                </span>
              </div>
            </motion.div>

            {/* CARD 2 (Middle): COMPLIANCE CERTAINTY & RADAR */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-white border border-gov-border/80 p-6 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_38px_rgba(235,94,40,0.08)] transition-all duration-300 space-y-3.5 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-gov-accent uppercase tracking-wider">
                  <ShieldCheck className="size-3.5 text-gov-accent" />
                  <span>Compliance Certainty</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <span className="size-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span>100% Deterministic</span>
                </span>
              </div>

              <div>
                <h4
                  style={{ fontFamily: "Sora, sans-serif" }}
                  className="text-[16px] sm:text-[17px] font-bold text-[#111215] tracking-tight leading-snug"
                >
                  Zero-Drift Policy Control
                </h4>
                <p className="text-[12.5px] sm:text-[13px] text-gray-500 leading-relaxed mt-1">
                  Real-time regulatory grounding preventing hallucinations
                  across all branch credit, trade finance, and KYC operations
                  with cryptographic proofs.
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono text-gray-600">
                <span className="flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="size-3.5 text-emerald-600" />
                  <span>RBI Aligned</span>
                </span>
                <span className="flex items-center gap-1 text-gov-accent">
                  <Lock className="size-3.5 text-gov-accent" />
                  <span>FIPS 140-3 Sealed</span>
                </span>
              </div>
            </motion.div>

            {/* CARD 3 (Bottom): MISSION EDITORIAL CARD IN GOVERNIX WARM THEME */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.22 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-gradient-to-br from-orange-50/40 via-white to-gray-50/60 border border-gov-border/80 p-6 sm:p-7 shadow-[0_12px_32px_rgba(235,94,40,0.03)] hover:shadow-[0_18px_38px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between space-y-4 text-left"
            >
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-gov-accent uppercase tracking-wider">
                <span className="size-1.5 rounded-full bg-gov-accent" />
                <span>Our Mission & Principles</span>
              </div>

              {/* Full Original Enterprise Description */}
              <p className="text-[12.5px] sm:text-[13.5px] text-gov-secondary leading-relaxed font-normal">
                We are an enterprise fintech and banking AI company committed to
                transforming how financial institutions navigate complex
                regulatory mandates. By combining zero-trust cryptography,
                deterministic AI grounding, and deep financial expertise, we
                deliver solutions that eliminate compliance drift and empower
                banks to operate with absolute institutional trust.
              </p>

              <div>
                <Link
                  to="/features"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gov-accent hover:opacity-95 text-white px-5 py-2.5 text-[13.5px] font-semibold shadow-md shadow-gov-accent/25 hover:-translate-y-0.5 transition-all cursor-pointer"
                  style={{ color: "#ffffff" }}
                >
                  <span style={{ color: "#ffffff" }}>Explore Platform</span>
                  <ArrowRight className="size-4 text-white transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
