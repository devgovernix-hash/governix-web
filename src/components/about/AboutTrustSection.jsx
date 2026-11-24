import React from "react";
import { motion } from "motion/react";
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

export default function AboutTrustSection() {
  return (
    <section className="relative w-full bg-[#fbfbfe] text-gov-text py-16 sm:py-22 lg:py-28 border-b border-gov-border/60 overflow-hidden select-none">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-10 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.05),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-12 sm:space-y-16 lg:space-y-20">
        <div className="space-y-6 sm:space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase"
            >
              <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
              <span>Enterprise Institutional Trust</span>
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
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
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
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
        {/* MAIN BENTO GRID: LEFT MOCKUP CARD & RIGHT STACKED CARDS        */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 items-stretch">
          {/* ============================================================ */}
          {/* LEFT: LARGE CARD WITH BANKING PLATFORM MOBILE MOCKUP         */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-white via-orange-50/15 to-gray-50/50 border border-gov-border/80 p-8 sm:p-11 shadow-[0_20px_50px_rgba(235,94,40,0.04)] flex flex-col justify-between relative overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gov-accent/6 rounded-full blur-3xl pointer-events-none" />

            {/* Editorial Copy */}
            <div className="space-y-4 text-left relative z-10 max-w-xl mb-10 sm:mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
                <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
                <span>Zero-Trust Architecture</span>
              </div>

              <h2
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 700,
                  letterSpacing: "-1.8px",
                  color: "#17181a",
                }}
                className="text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.1]"
              >
                Redefining
                <span className="block mt-1 text-gov-accent">
                  the Future of Finance
                </span>
              </h2>

              <p className="text-[15.5px] sm:text-[17px] text-gov-secondary leading-relaxed font-normal">
                We are on a mission to make banking intelligence deterministic,
                verifiable, and cryptographic through zero-trust AI governance
                and instant circular grounding.
              </p>
            </div>

            {/* Wider, Richer Banking Device Mockup with Floating Badges */}
            <div className="relative w-full flex items-center justify-center pt-2 sm:pt-4">
              <div className="relative w-full max-w-[400px] sm:max-w-[450px] bg-gradient-to-b from-[#f8fafc] to-[#eef2f6] rounded-[34px] border-4 border-gray-200/90 shadow-2xl p-5 sm:p-6 text-left overflow-visible">
                {/* Device Camera Notch / Header Bar */}
                <div className="flex items-center justify-between pb-3.5 border-b border-gray-200/80 mb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-gov-accent animate-ping" />
                    <span className="text-[11.5px] font-mono font-bold text-gray-800">
                      Governix Core Gateway
                    </span>
                  </div>
                  <div className="w-18 h-3.5 rounded-full bg-gray-300/80" />
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    Live Grounded
                  </span>
                </div>

                {/* Device Inner Screen: Directive Search Card */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-gray-400">
                      Active Policy Query
                    </span>
                    <span className="text-[10.5px] font-mono text-emerald-600 font-bold flex items-center gap-1">
                      <Check className="size-3" /> Grounded
                    </span>
                  </div>

                  <div className="text-[13px] font-semibold text-gray-900 bg-gray-50 px-3 py-2.5 rounded-xl border border-gray-100 flex items-center gap-2.5">
                    <Search className="size-4 text-gov-accent shrink-0" />
                    <span>Priority Sector Lending (PSL) Targets</span>
                  </div>

                  <div className="text-[11.5px] text-gray-600 bg-orange-50/70 p-3 rounded-xl border border-orange-100/90 flex items-start gap-2.5">
                    <FileText className="size-4 text-gov-accent shrink-0 mt-0.5" />
                    <span className="leading-snug">
                      RBI Master Direction FIDD.CO.Plan.BC.08/2026: Mandatory
                      40% adjusted net bank credit.
                    </span>
                  </div>

                  <button className="w-full py-3 rounded-xl bg-gov-accent hover:opacity-95 text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-md shadow-gov-accent/25 transition-opacity cursor-pointer">
                    <span>View Directive Verification</span>
                    <ArrowRight className="size-4" />
                  </button>
                </div>

                {/* FLOATING BADGE 1 (Top-Right): Ingestion Seal */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.2 }}
                  className="absolute -top-4 -right-4 sm:-right-8 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-gray-100 flex items-center gap-3 z-20"
                >
                  <div className="size-9 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center shrink-0 border border-gov-accent/25 shadow-xs">
                    <FileText className="size-4.5" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] font-mono text-gray-400 uppercase block font-bold">
                      RBI Directive
                    </span>
                    <span className="text-[12px] font-mono font-bold text-gray-900 block leading-tight">
                      RBI/2026/MD-088
                    </span>
                  </div>
                </motion.div>

                {/* FLOATING BADGE 2 (Bottom-Left): Grounding Confidence */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.3 }}
                  className="absolute -bottom-5 -left-4 sm:-left-8 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-gray-100 flex items-center gap-3 z-20"
                >
                  <div className="size-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200 shadow-xs">
                    <ShieldCheck className="size-4.5" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] font-mono text-gray-400 uppercase block font-bold">
                      Zero Drift
                    </span>
                    <span className="text-[12px] font-mono font-bold text-emerald-600 block leading-tight">
                      100% Grounded
                    </span>
                  </div>
                </motion.div>

                {/* FLOATING BADGE 3 (Bottom-Right): CBS Sync */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.4 }}
                  className="absolute -bottom-6 right-2 sm:right-6 bg-white/95 backdrop-blur-md rounded-2xl px-3.5 py-2.5 shadow-xl border border-gray-100 flex items-center gap-2 z-20"
                >
                  <Database className="size-4 text-gov-accent" />
                  <span className="text-[11px] font-mono font-bold text-gray-800">
                    CBS Sync Active
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: STACKED METRIC CARD & MISSION STATEMENT CARD  */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8 justify-between">
            {/* TOP CARD: USER AVATAR STACK & 150K+ STAT */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="rounded-3xl bg-white border border-gov-border/80 p-8 sm:p-10 shadow-[0_16px_40px_rgba(0,0,0,0.03)] space-y-6 text-left"
            >
              {/* Institutional Eyebrow */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-gray-500 uppercase tracking-wider">
                  <Users className="size-3.5 text-gov-accent" />
                  <span>Institutional Adoption</span>
                </div>
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Officer Avatars Stack */}
              <div className="flex items-center -space-x-3 pt-1">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                  alt="Banking Officer"
                  className="size-13 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                  alt="Risk Analyst"
                  className="size-13 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
                  alt="Compliance Manager"
                  className="size-13 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div className="size-13 rounded-full bg-[#111215] text-white flex items-center justify-center font-bold text-[17px] border-2 border-white shadow-md">
                  +
                </div>
              </div>

              {/* Large Metric */}
              <div className="pt-2">
                <div className="flex items-baseline gap-3">
                  <span
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="text-[44px] sm:text-[52px] font-bold text-[#111215] tracking-tight leading-none"
                  >
                    150k+
                  </span>
                  <span className="text-[17px] sm:text-[19px] font-semibold text-gray-700">
                    Bank Users
                  </span>
                </div>
                <p className="text-[12.5px] font-mono text-gray-400 mt-2">
                  1,200+ Branches Supported · ₹4.2 Lakh Cr Audited
                </p>
              </div>
            </motion.div>

            {/* BOTTOM CARD: MISSION EDITORIAL CARD IN GOVERNIX WARM THEME */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="rounded-3xl bg-gradient-to-br from-orange-50/40 via-white to-gray-50/60 border border-gov-border/80 p-8 sm:p-10 shadow-[0_16px_40px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-gov-accent uppercase tracking-wider">
                <span className="size-1.5 rounded-full bg-gov-accent" />
                <span>Our Mission & Principles</span>
              </div>

              <p className="text-[15px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal">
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
                  className="inline-flex items-center gap-2 rounded-xl bg-gov-accent hover:opacity-95 text-white px-6 py-3 text-[14px] font-semibold shadow-md shadow-gov-accent/25 hover:-translate-y-0.5 transition-all cursor-pointer"
                  style={{ color: "#ffffff" }}
                >
                  <span style={{ color: "#ffffff" }}>Explore Platform</span>
                  <ArrowRight className="size-4 text-white" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
