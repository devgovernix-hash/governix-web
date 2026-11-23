import React from "react";
import { motion } from "motion/react";
import {
  Shield,
  Lock,
  ArrowRight,
  ArrowUpRight,
  Database,
  Cpu,
  ShieldCheck,
  Activity,
  Award,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SecurityHero() {
  return (
    <section className="relative w-full min-h-[calc(100vh-76px)] lg:h-[calc(100vh-76px)] flex flex-col justify-center overflow-hidden bg-white text-gov-text border-b border-gov-border/60 select-none">
      {/* Subtle Ambient Precision Background Grid & Radial Glows */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1.2px,transparent_1.2px)] [background-size:26px_26px] opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-10 right-1/4 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.08),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 -left-20 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,122,69,0.05),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Main Container: Centered Vertically with Equal Top and Bottom Spacing */}
      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1380px)] px-2 sm:px-4 lg:px-6 h-full flex flex-col justify-center gap-6 sm:gap-7 lg:gap-8 py-5 sm:py-6 lg:py-7">
        {/* Main 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ============================================================ */}
          {/* LEFT COLUMN: Large, Commanding Headline & Executive Narrative*/}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left space-y-4 sm:space-y-4.5"
          >
            {/* Grand Headline: Exactly 2 Balanced Lines */}
            <h1
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.4px",
                color: "#17181a",
              }}
              className="text-[36px] sm:text-[44px] lg:text-[50px] xl:text-[54px] leading-[1.12]"
            >
              <span className="block whitespace-nowrap mobile:whitespace-normal">
                Security at Every Layer.
              </span>
              <span className="block mt-1 sm:mt-1.5 whitespace-nowrap mobile:whitespace-normal">
                <span className="text-gov-accent font-semibold drop-shadow-xs">
                  Trust
                </span>{" "}
                in Every Interaction.
              </span>
            </h1>

            {/* Generous Executive Narrative Description */}
            <p className="text-[14.5px] sm:text-[15.5px] lg:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-[530px]">
              Governix ensures your banking circulars, sensitive customer
              policies, and multi-tenant knowledge bases are sealed with
              hardware-enforced cryptographic isolation, strict pre-retrieval
              policy gates, and verifiable zero-trust infrastructure.
            </p>

            {/* Action Buttons & Status Indicators */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <Link
                to="/#contact"
                className="group inline-flex h-11.5 sm:h-12 items-center gap-2.5 rounded-xl bg-gov-accent hover:bg-[#d94e18] px-6 text-[14px] font-semibold text-white shadow-md shadow-gov-accent/25 transition-all hover:shadow-lg hover:shadow-gov-accent/35 hover:-translate-y-0.5 cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span style={{ color: "#ffffff" }}>Explore Our Security</span>
                <ArrowRight className="size-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/platform"
                className="inline-flex h-11.5 sm:h-12 items-center gap-2 rounded-xl bg-white hover:bg-gov-soft border border-gov-border px-5 text-[13.5px] font-medium text-gov-text shadow-2xs transition-all hover:border-gov-accent/40 cursor-pointer"
              >
                <span>Platform Overview</span>
                <ArrowUpRight className="size-4 text-gov-muted" />
              </Link>
            </div>

            {/* Trust Badge Indicators */}
            <div className="pt-0.5 flex items-center gap-2 text-[12px] font-mono text-gov-muted">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold text-gov-text">
                100% Deterministic Grounding
              </span>
              <span className="text-gov-border">•</span>
              <span>FIPS 140-3 Sealed</span>
            </div>

            {/* Security Highlights Checklist */}
            <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[12.5px] sm:text-[13px] font-medium text-gov-secondary">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4.5 text-gov-accent shrink-0" />
                Air-Gapped Tenant Partitions
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4.5 text-gov-accent shrink-0" />
                Sub-Second Audit Telemetry
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4.5 text-gov-accent shrink-0" />
                FIPS 140-3 HSM Certified
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4.5 text-gov-accent shrink-0" />
                Zero Cross-Tenant Leakage
              </span>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: LUMINOUS LIGHT-THEME 3D SECURITY SHIELD ART     */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6 relative w-full h-[360px] sm:h-[390px] lg:h-[410px] flex items-center justify-center select-none"
          >
            {/* Ambient Radial Backlight Glow (Warm Orange-Amber Aura) */}
            <div className="absolute size-[360px] sm:size-[400px] bg-gradient-to-tr from-gov-accent/20 via-[#ff7a45]/15 to-amber-300/10 rounded-full blur-3xl -z-10" />

            {/* Concentric Orbital Security Radar Rings */}
            <div className="absolute size-[340px] sm:size-[380px] rounded-full border border-gov-accent/20 animate-[spin_55s_linear_infinite]" />
            <div className="absolute size-[260px] sm:size-[290px] rounded-full border border-dashed border-gov-accent/30 animate-[spin_38s_linear_infinite_reverse]" />
            <div className="absolute size-[180px] sm:size-[200px] rounded-full border border-gov-accent/35" />

            {/* Pedestal Base Floor Reflection */}
            <div className="absolute bottom-4 sm:bottom-6 flex flex-col items-center pointer-events-none">
              <div className="w-48 sm:w-60 h-2.5 rounded-full bg-gradient-to-r from-gov-border/40 via-gov-border to-gov-border/40 border border-gov-border/60 shadow-xs" />
              <div className="w-64 sm:w-80 h-5 rounded-full bg-gradient-to-b from-white via-gov-soft to-gov-border/80 border border-gov-border shadow-md flex items-center justify-center -mt-1">
                <div className="w-52 sm:w-68 h-2 rounded-full bg-gradient-to-r from-gov-accent/15 via-gov-accent/50 to-gov-accent/15 blur-sm" />
              </div>
            </div>

            {/* Central Floating 3D Glowing Vault Shield (LIGHT THEME - NO DARK BG) */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4.5,
                ease: "easeInOut",
              }}
              className="relative z-20 flex flex-col items-center justify-center"
            >
              <div className="relative size-48 sm:size-52 lg:size-56 flex items-center justify-center">
                {/* Intense Ambient Neon Core */}
                <div className="absolute inset-0 bg-gradient-to-tr from-gov-accent/40 via-[#ff7a45]/30 to-amber-300/20 rounded-full blur-2xl opacity-60" />

                {/* 3D Shield SVG with Pristine Light Luminous Gradient & Neon Rim */}
                <svg
                  className="size-full drop-shadow-[0_20px_40px_rgba(235,94,40,0.35)]"
                  viewBox="0 0 140 165"
                  fill="none"
                >
                  <defs>
                    {/* Clean Light-Theme Pristine Shield Gradients */}
                    <linearGradient
                      id="shieldLightGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="50%" stopColor="#fff8f4" />
                      <stop offset="100%" stopColor="#ffede3" />
                    </linearGradient>

                    <linearGradient
                      id="shieldInnerLightPlate"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#fff3eb" />
                    </linearGradient>

                    <linearGradient
                      id="shieldNeonRimOrange"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#ff9f43" />
                      <stop offset="50%" stopColor="#eb5e28" />
                      <stop offset="100%" stopColor="#ff7a45" />
                    </linearGradient>

                    <filter
                      id="glowLightShield"
                      x="-25%"
                      y="-25%"
                      width="150%"
                      height="150%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="0"
                        stdDeviation="5"
                        floodColor="#eb5e28"
                        floodOpacity="0.45"
                      />
                    </filter>
                  </defs>

                  {/* Outer Bevel Contour: Pristine Luminous Light Face with Neon Orange Border */}
                  <path
                    d="M70 6 L128 27 C128 98, 70 152, 70 152 C70 152, 12 98, 12 27 Z"
                    fill="url(#shieldLightGradient)"
                    stroke="url(#shieldNeonRimOrange)"
                    strokeWidth="4.5"
                    filter="url(#glowLightShield)"
                  />

                  {/* Inner Precision Plate: Clean Soft Cream with Warm Border */}
                  <path
                    d="M70 18 L116 37 C116 90, 70 135, 70 135 C70 135, 24 90, 24 37 Z"
                    fill="url(#shieldInnerLightPlate)"
                    stroke="#eb5e28"
                    strokeWidth="2"
                    strokeOpacity="0.4"
                  />

                  {/* Delicate High-Tech Circuit Accent Lines */}
                  <line
                    x1="70"
                    y1="38"
                    x2="70"
                    y2="58"
                    stroke="#eb5e28"
                    strokeWidth="2"
                    strokeOpacity="0.55"
                  />
                  <circle cx="70" cy="58" r="3" fill="#eb5e28" />
                  <line
                    x1="52"
                    y1="75"
                    x2="88"
                    y2="75"
                    stroke="#eb5e28"
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                  />
                </svg>

                {/* Central Glowing 3D Padlock (Properly Displayed in Vibrant Governix Orange) */}
                <div className="absolute z-10 flex flex-col items-center justify-center">
                  <Lock
                    className="size-15 sm:size-17 lg:size-19 text-gov-accent drop-shadow-[0_4px_16px_rgba(235,94,40,0.45)]"
                    strokeWidth={2.4}
                  />
                </div>
              </div>
            </motion.div>

            {/* ======================================================== */}
            {/* 4 HIGH-TECH FLOATING SATELLITE PILLS (FREE-FLOATING UI)  */}
            {/* ======================================================== */}

            {/* 1. TOP-LEFT: Zero Cross-Tenant Leakage */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4.2,
                ease: "easeInOut",
              }}
              className="absolute top-2 sm:top-4 left-0 sm:left-2 z-30"
            >
              <div className="p-2 sm:p-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-gov-border shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:border-gov-accent/60 transition-all flex items-center gap-2.5">
                <span className="flex size-7.5 sm:size-8 items-center justify-center rounded-xl bg-gov-accent/10 border border-gov-accent/25 text-gov-accent shrink-0">
                  <Database className="size-3.5 sm:size-4" />
                </span>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11.5px] sm:text-[12px] font-bold text-gov-text leading-tight block">
                      Tenant Isolation
                    </span>
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <span className="text-[9.5px] font-mono text-gov-muted block mt-0.5">
                    Zero Cross-Leakage
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 2. TOP-RIGHT: FIPS 140-3 Hardware HSM */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4.6,
                ease: "easeInOut",
                delay: 0.2,
              }}
              className="absolute top-2 sm:top-4 right-0 sm:right-2 z-30"
            >
              <div className="p-2 sm:p-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-gov-border shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:border-gov-accent/60 transition-all flex items-center gap-2.5">
                <span className="flex size-7.5 sm:size-8 items-center justify-center rounded-xl bg-gov-accent/10 border border-gov-accent/25 text-gov-accent shrink-0">
                  <Cpu className="size-3.5 sm:size-4" />
                </span>
                <div className="text-left">
                  <span className="text-[11.5px] sm:text-[12px] font-bold text-gov-text leading-tight block">
                    FIPS 140-3 HSM
                  </span>
                  <span className="text-[9.5px] font-mono text-gov-accent font-semibold block mt-0.5">
                    Level 3 Hardware
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 3. BOTTOM-LEFT: Pre-Retrieval Policy Gate */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4.4,
                ease: "easeInOut",
                delay: 0.4,
              }}
              className="absolute bottom-5 sm:bottom-7 left-0 sm:left-2 z-30"
            >
              <div className="p-2 sm:p-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-gov-border shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:border-gov-accent/60 transition-all flex items-center gap-2.5">
                <span className="flex size-7.5 sm:size-8 items-center justify-center rounded-xl bg-gov-accent/10 border border-gov-accent/25 text-gov-accent shrink-0">
                  <ShieldCheck className="size-3.5 sm:size-4" />
                </span>
                <div className="text-left">
                  <span className="text-[11.5px] sm:text-[12px] font-bold text-gov-text leading-tight block">
                    Zero-Trust Gate
                  </span>
                  <span className="text-[9.5px] font-mono text-gov-muted block mt-0.5">
                    Branch Clearance RBAC
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 4. BOTTOM-RIGHT: Continuous Monitoring Telemetry */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4.8,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="absolute bottom-5 sm:bottom-7 right-0 sm:right-2 z-30"
            >
              <div className="p-2 sm:p-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-gov-border shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:border-gov-accent/60 transition-all flex items-center gap-2.5">
                <span className="flex size-7.5 sm:size-8 items-center justify-center rounded-xl bg-gov-accent/10 border border-gov-accent/25 text-gov-accent shrink-0">
                  <Activity className="size-3.5 sm:size-4" />
                </span>
                <div className="text-left">
                  <span className="text-[11.5px] sm:text-[12px] font-bold text-gov-text leading-tight block">
                    Live Threat Radar
                  </span>
                  <span className="text-[9.5px] font-mono text-emerald-600 font-semibold block mt-0.5">
                    Zero Drift Detected
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ============================================================== */}
        {/* 4-PILLAR TRUST STRIP: TIGHT, NATURAL PROPORTIONAL SPACING       */}
        {/* ============================================================== */}
        <div className="pt-4 sm:pt-5 border-t border-gov-border/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Pillar 1 */}
          <div className="group p-3 sm:p-3.5 rounded-2xl bg-white border border-gov-border/90 hover:border-gov-accent/50 shadow-2xs hover:shadow-xs transition-all duration-300 flex items-center gap-3 text-left">
            <div className="size-9 sm:size-10 rounded-xl bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0 group-hover:scale-105 transition-transform">
              <ShieldCheck className="size-4.5 sm:size-5 text-gov-accent" />
            </div>
            <div>
              <span className="text-[12.5px] sm:text-[13px] font-bold text-gov-text block leading-snug">
                Bank-Grade Encryption
              </span>
              <span className="text-[10px] sm:text-[10.5px] font-mono text-gov-muted block mt-0.5">
                AES-256 GCM Rest & Transit
              </span>
              <span className="text-[9.5px] font-mono text-gov-accent font-semibold block mt-0.5">
                FIPS 140-3 Hardware Sealed
              </span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="group p-3 sm:p-3.5 rounded-2xl bg-white border border-gov-border/90 hover:border-gov-accent/50 shadow-2xs hover:shadow-xs transition-all duration-300 flex items-center gap-3 text-left">
            <div className="size-9 sm:size-10 rounded-xl bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0 group-hover:scale-105 transition-transform">
              <Lock className="size-4.5 sm:size-5 text-gov-accent" />
            </div>
            <div>
              <span className="text-[12.5px] sm:text-[13px] font-bold text-gov-text block leading-snug">
                Secure Access Control
              </span>
              <span className="text-[10px] sm:text-[10.5px] font-mono text-gov-muted block mt-0.5">
                Branch Clearance RBAC
              </span>
              <span className="text-[9.5px] font-mono text-gov-accent font-semibold block mt-0.5">
                Dual-Custody Approvals
              </span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="group p-3 sm:p-3.5 rounded-2xl bg-white border border-gov-border/90 hover:border-gov-accent/50 shadow-2xs hover:shadow-xs transition-all duration-300 flex items-center gap-3 text-left">
            <div className="size-9 sm:size-10 rounded-xl bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0 group-hover:scale-105 transition-transform">
              <Award className="size-4.5 sm:size-5 text-gov-accent" />
            </div>
            <div>
              <span className="text-[12.5px] sm:text-[13px] font-bold text-gov-text block leading-snug">
                Regulatory Compliance
              </span>
              <span className="text-[10px] sm:text-[10.5px] font-mono text-gov-muted block mt-0.5">
                RBI Master Directions Aligned
              </span>
              <span className="text-[9.5px] font-mono text-emerald-600 font-semibold block mt-0.5">
                SOC 2 Type II & ISO 27001
              </span>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="group p-3 sm:p-3.5 rounded-2xl bg-white border border-gov-border/90 hover:border-gov-accent/50 shadow-2xs hover:shadow-xs transition-all duration-300 flex items-center gap-3 text-left">
            <div className="size-9 sm:size-10 rounded-xl bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0 group-hover:scale-105 transition-transform">
              <Clock className="size-4.5 sm:size-5 text-gov-accent" />
            </div>
            <div>
              <span className="text-[12.5px] sm:text-[13px] font-bold text-gov-text block leading-snug">
                24/7 Threat Radar
              </span>
              <span className="text-[10px] sm:text-[10.5px] font-mono text-gov-muted block mt-0.5">
                Continuous Sub-Second Stream
              </span>
              <span className="text-[9.5px] font-mono text-emerald-600 font-semibold block mt-0.5">
                Zero Compliance Drift
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
