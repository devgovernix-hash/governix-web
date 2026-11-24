import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Database,
  Check,
  Users,
  Lock,
  Send,
} from "lucide-react";
import logoImg from "@/assets/logo/logo.png";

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
    setActiveSessionIndex(index);
  };

  return (
    <section className="relative w-full bg-[#fbfbfe] text-gov-text py-16 sm:py-20 lg:py-24 border-b border-gov-border/60 overflow-hidden select-none">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-10 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.05),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6">
        {/* ============================================================== */}
        {/* TOP SECTION: TITLE & DESCRIPTION WITH TEXT ANIMATION           */}
        {/* ============================================================== */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4 mb-10 sm:mb-14">
          <motion.h3
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.08, delayChildren: 0.06 },
              },
            }}
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              letterSpacing: "-1px",
              color: "#17181a",
            }}
            className="text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.2] font-medium"
          >
            {["Building", "Trust", "With", "Global", "Clients"].map(
              (word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { y: 16, opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                  className={`inline-block mr-2 sm:mr-2.5 ${
                    word === "Global" || word === "Clients"
                      ? "text-gov-accent"
                      : ""
                  }`}
                >
                  {word}
                </motion.span>
              ),
            )}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="text-[14.5px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-2xl mx-auto"
          >
            Empowering scheduled commercial banks, regional offices, and
            financial institutions with deterministic AI governance, regulatory
            compliance, and zero-drift operational precision.
          </motion.p>
        </div>

        {/* ============================================================== */}
        {/* MAIN BENTO GRID: INTERACTIVE CHATBOT (LEFT) & 2 RICH CARDS    */}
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
            className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-white via-orange-50/15 to-gray-50/50 border border-gov-border/80 p-6 sm:p-8 lg:p-9 shadow-[0_20px_50px_rgba(235,94,40,0.04)] flex flex-col justify-between relative overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gov-accent/6 rounded-full blur-3xl pointer-events-none" />

            {/* Editorial Copy */}
            <div className="space-y-3.5 text-left relative z-10 max-w-xl mb-6 sm:mb-8">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.08 }}
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 500,
                  letterSpacing: "-1px",
                  color: "#17181a",
                }}
                className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.15] font-medium"
              >
                Redefining
                <span className="block mt-1 text-gov-accent font-medium">
                  the Future of Finance
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="text-[14px] sm:text-[15px] text-gov-secondary leading-relaxed font-normal"
              >
                We are on a mission to make banking intelligence deterministic,
                verifiable, and cryptographic through zero-trust AI governance
                and instant circular grounding.
              </motion.p>
            </div>

            {/* ========================================================== */}
            {/* INTERACTIVE AI BANKING CHATBOT INTERFACE                   */}
            {/* ========================================================== */}
            <div className="relative w-full flex items-center justify-center pt-2 sm:pt-4 pb-2">
              <div className="relative w-full max-w-[560px] lg:max-w-[600px] bg-white rounded-[28px] sm:rounded-[32px] border-2 border-gray-200/90 shadow-[0_20px_45px_rgba(0,0,0,0.06)] p-5 sm:p-6 text-left overflow-visible">
                {/* Chatbot Top Header Bar with Official Governix Logo */}
                <div className="flex items-center justify-between pb-3.5 border-b border-gray-100 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-xl bg-white border border-gov-border/80 p-1.5 flex items-center justify-center shadow-xs shrink-0">
                      <img
                        src={logoImg}
                        alt="Governix"
                        className="size-6 object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[13.5px] sm:text-[14px] font-bold text-gray-900 leading-tight">
                          Governix Core Copilot
                        </span>
                        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <span className="text-[10.5px] sm:text-[11px] font-mono text-gray-400 block mt-0.5">
                        RBI Master Directions · CBS Active Connector
                      </span>
                    </div>
                  </div>

                  <span className="text-[10.5px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/90 px-3 py-1 rounded-full">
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
                    className="space-y-3.5"
                  >
                    {/* 1. Banker / User Message Bubble */}
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1.5 mb-1.5 text-[10.5px] font-mono text-gray-400">
                        <Users className="size-3 text-gov-accent" />
                        <span>{activeSession.desk}</span>
                        <span>·</span>
                        <span>{activeSession.time}</span>
                      </div>
                      <div className="max-w-[90%] bg-gray-100 text-gray-900 rounded-2xl rounded-tr-xs px-4 py-3 text-[13px] sm:text-[13.5px] font-medium leading-snug border border-gray-200/60 shadow-2xs">
                        {activeSession.userQuery}
                      </div>
                    </div>

                    {/* 2. Governix AI Assistant Answer Bubble with Official Governix Logo */}
                    <div className="flex items-start gap-2.5 pt-1">
                      <div className="size-7 rounded-xl bg-white border border-gov-accent/30 p-1 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <img
                          src={logoImg}
                          alt="Governix"
                          className="size-4.5 object-contain"
                        />
                      </div>
                      <div className="w-full bg-orange-50/50 border border-orange-100 rounded-2xl rounded-tl-xs p-4 space-y-3 text-left shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-gov-accent">
                            Grounded Policy Answer
                          </span>
                          <span className="text-[10.5px] font-mono text-emerald-700 font-bold flex items-center gap-1.5 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/80">
                            <Check className="size-3" /> 100% Deterministic
                          </span>
                        </div>

                        <p className="text-[12.5px] sm:text-[13px] text-gray-800 leading-relaxed font-normal">
                          {activeSession.aiAnswer}
                        </p>

                        {/* Statutory Note & Citation Box */}
                        <div className="space-y-1.5 pt-1 border-t border-orange-100/60">
                          {activeSession.statutoryNote && (
                            <p className="text-[11px] sm:text-[11.5px] text-gray-600 leading-snug font-sans">
                              <span className="font-semibold text-gray-800">
                                Operational Note:{" "}
                              </span>
                              {activeSession.statutoryNote}
                            </p>
                          )}
                          <div className="text-[10.5px] sm:text-[11px] text-gray-600 bg-white/95 p-2 sm:p-2.5 rounded-xl border border-orange-100/90 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <FileText className="size-3.5 text-gov-accent shrink-0" />
                              <span className="font-mono">
                                {activeSession.citation}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-gov-accent bg-orange-50 px-2 py-0.5 rounded border border-gov-accent/20">
                              {activeSession.verificationTag}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Chat Input Bar */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2.5">
                  <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-[12px] sm:text-[12.5px] text-gray-500">
                    <span className="truncate">
                      Ask RBI circulars, CBS policies, KYC/AML norms...
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      handleSelectSession(
                        (activeSessionIndex + 1) % CHATBOT_SESSIONS.length,
                      )
                    }
                    className="size-10 rounded-xl bg-gov-accent hover:opacity-95 text-white flex items-center justify-center shrink-0 shadow-sm shadow-gov-accent/30 transition-transform active:scale-95 cursor-pointer"
                    title="Send query"
                  >
                    <Send className="size-4 text-white" />
                  </button>
                </div>

                {/* Floating Badges */}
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
          {/* RIGHT COLUMN: 2 BALANCED CARDS WITH NO EMPTY GAP SPACE       */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-7 justify-between">
            {/* CARD 1: USER AVATAR STACK & 150K+ STAT */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -3 }}
              className="rounded-3xl bg-white border border-gov-border/80 p-6 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_38px_rgba(235,94,40,0.08)] transition-all duration-300 space-y-4 text-left flex-1 flex flex-col justify-between"
            >
              <div className="space-y-3.5">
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
                    <span
                      style={{ fontFamily: "Sora, sans-serif" }}
                      className="text-[34px] sm:text-[38px] font-bold text-[#111215] tracking-tight leading-none block"
                    >
                      150k+
                    </span>
                    <span className="text-[12px] font-semibold text-gray-500 block mt-0.5">
                      Bank Users
                    </span>
                  </div>
                </div>

                {/* Institutional Text */}
                <p className="text-[13px] sm:text-[13.5px] text-gray-500 leading-relaxed font-normal">
                  Empowering branch managers, credit risk officers, and internal
                  vigilance teams across India's premier public and private
                  banking networks.
                </p>

                {/* Rich Content Fill: Banking Sector Distribution & Uptime */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="p-2.5 rounded-xl bg-gray-50/80 border border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-gray-500">
                      Public Banks
                    </span>
                    <span className="text-[11.5px] font-mono font-bold text-gray-800">
                      68%
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-gray-50/80 border border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-gray-500">
                      Private Banks
                    </span>
                    <span className="text-[11.5px] font-mono font-bold text-gov-accent">
                      32%
                    </span>
                  </div>
                </div>

                {/* Live Grounding Meter */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-500">
                    <span>Active CBS Synchronizations</span>
                    <span className="text-emerald-600 font-bold">
                      99.98% High Availability
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-gov-accent to-emerald-500 rounded-full w-[94%]" />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>1,200+ Branches Governed</span>
                <span className="font-semibold text-emerald-600">
                  ₹4.2L Cr Audited
                </span>
              </div>
            </motion.div>

            {/* CARD 2: COMPLIANCE CERTAINTY */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              whileHover={{ y: -3 }}
              className="rounded-3xl bg-white border border-gov-border/80 p-6 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_38px_rgba(235,94,40,0.08)] transition-all duration-300 space-y-4 text-left flex-1 flex flex-col justify-between"
            >
              <div className="space-y-3.5">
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
                    className="text-[17px] sm:text-[18px] font-semibold text-[#111215] tracking-tight leading-snug"
                  >
                    Zero-Drift Policy Control
                  </h4>
                  <p className="text-[13px] sm:text-[13.5px] text-gray-500 leading-relaxed mt-1.5 font-normal">
                    Real-time regulatory grounding preventing hallucinations
                    across all branch credit, trade finance, and KYC operations
                    with cryptographic proofs.
                  </p>
                </div>

                {/* Rich Content Fill: Verified Architecture Checkpoints */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between p-2 rounded-xl bg-orange-50/40 border border-orange-100/70 text-[11.5px]">
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-gov-accent shrink-0" />
                      <span className="font-medium text-gray-800">
                        SHA-256 Cryptographic Audit Seal
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                      Verified
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50/30 border border-emerald-100/70 text-[11.5px]">
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-emerald-600 shrink-0" />
                      <span className="font-medium text-gray-800">
                        Continuous RBI Circular Delta Diffing
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                      Active
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50/80 border border-gray-100 text-[11.5px]">
                    <div className="flex items-center gap-2">
                      <Check className="size-3.5 text-gov-accent shrink-0" />
                      <span className="font-medium text-gray-800">
                        Hardware HSM Key Isolation
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-gray-600 font-bold bg-white px-1.5 py-0.5 rounded border border-gray-200">
                      FIPS 140-3
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono text-gray-600">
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
          </div>
        </div>
      </div>
    </section>
  );
}
