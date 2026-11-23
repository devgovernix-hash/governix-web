import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Shield,
  Lock,
  Database,
  Cpu,
  ShieldCheck,
  Activity,
  Award,
  Clock,
  Cloud,
  Eye,
  Check,
  CheckCircle2,
  Fingerprint,
  Layers,
} from "lucide-react";

export default function SecurityCardsSection() {
  const [entropyLevel, setEntropyLevel] = useState(8);
  const [copiedKey, setCopiedKey] = useState(false);

  const handleCopy = () => {
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <section className="relative w-full bg-[#fafafc] py-16 lg:py-24 border-b border-gov-border/60 overflow-hidden">
      {/* Ambient Radial Lights */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 right-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-10 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.04),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-12">
        {/* Section Header */}
        <div className="text-left space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gov-soft border border-gov-accent/25 text-gov-accent text-[11px] font-mono font-semibold uppercase tracking-wider">
            <Layers className="size-3.5" />
            <span>Comprehensive Zero-Trust Defense Grid</span>
          </div>
          <h2
            style={{ fontFamily: "Sora, sans-serif" }}
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold text-gov-text tracking-tight leading-[1.2]"
          >
            Multi-Layered Cryptographic Infrastructure
          </h2>
          <p className="text-[14.5px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal">
            Explore our hardware-enforced cryptographic isolation, sub-second
            telemetry radar, and automated compliance gates engineered
            specifically for scheduled commercial banks and financial
            institutions.
          </p>
        </div>

        {/* ============================================================== */}
        {/* BENTO GRID: 7 ADVANCED SECURITY CARDS                          */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* ============================================================ */}
          {/* CARD 1 (Top-Left, 2 COLS WIDE): Multi-Tenant Isolation       */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-2 rounded-3xl bg-white border border-gov-border p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-b from-gov-accent/6 to-transparent rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4 text-left max-w-2xl relative z-10">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
                <span>Zero Cross-Entity Leakage</span>
              </div>
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[clamp(22px,2.6vw,30px)] font-bold text-gov-text tracking-tight leading-[1.2]"
              >
                Multi-Tenant Cryptographic Isolation & Zero-Drift Policy Control
              </h3>
              <p className="text-[14px] sm:text-[15px] text-gov-secondary leading-relaxed font-normal">
                Fragmented circulars, loose permissions, or outdated branch
                SOPs? Governix isolates sensitive banking policies with
                hardware-enforced cryptographic partitions, guaranteeing zero
                cross-tenant leakage and complete institutional sovereignty.
              </p>
            </div>

            <div className="pt-6 border-t border-gov-border flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-gov-secondary relative z-10">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-semibold text-gov-text">
                  Deterministic Clause Grounding
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-gov-soft border border-gov-border text-gov-text font-bold">
                SHA-256 Immutable Audit Hash Sealed
              </span>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* CARD 2 (Top-Right, 1 COL WIDE): Real-Time Zonal Sync         */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-1 rounded-3xl bg-white border border-gov-border p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-2 text-left">
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[17px] font-bold text-gov-text tracking-tight"
              >
                Real-Time Zonal Policy Sync
              </h3>
              <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                Your master circulars, synchronized across Regional Offices,
                Zonal Directorates, and branch terminals with sub-second
                cryptographic validation.
              </p>
            </div>

            {/* Visual: Sonar Radar Rings in Governix Accent */}
            <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 to-white border border-gov-border flex items-center justify-center overflow-hidden my-3">
              <div className="absolute size-32 rounded-full border border-gov-accent/20" />
              <div className="absolute size-24 rounded-full border border-gov-accent/30 animate-ping opacity-20" />
              <div className="absolute size-20 rounded-full border border-gov-accent/35" />

              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut",
                }}
                className="relative z-10 size-12 rounded-full bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(235,94,40,0.3)]"
              >
                <Cloud className="size-5.5 text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* CARD 3 (Middle-Left, 1 COL WIDE): 24/7 Regulatory Threat     */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-1 rounded-3xl bg-white border border-gov-border p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-2 text-left">
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[17px] font-bold text-gov-text tracking-tight"
              >
                24/7 Regulatory Threat Radar
              </h3>
              <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                Continuous surveillance of official central bank releases and
                circular feeds, alerting compliance teams the moment a policy
                conflict is detected.
              </p>
            </div>

            {/* Visual: Deep Charcoal Institutional Radar with Amber Sweep */}
            <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-tr from-[#1c1d22] via-[#252422] to-[#121316] flex items-center justify-center overflow-hidden my-3 shadow-inner border border-[#33322f]">
              <div className="absolute size-36 rounded-full border border-gov-accent/20" />
              <div className="absolute size-24 rounded-full border border-gov-accent/30" />
              <div className="absolute size-14 rounded-full border border-gov-accent/40" />

              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.5,
                  ease: "easeInOut",
                }}
                className="relative z-10 size-11 rounded-2xl bg-gov-accent/20 backdrop-blur-md border border-gov-accent/40 text-gov-accent flex items-center justify-center shadow-[0_0_16px_rgba(235,94,40,0.4)]"
              >
                <Shield className="size-5.5 text-gov-accent" />
              </motion.div>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* CARD 4 (Middle-Right, 2 COLS WIDE): HSM Key Lifecycle        */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-2 rounded-3xl bg-white border border-gov-border p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-2 text-left">
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[18px] font-bold text-gov-text tracking-tight"
              >
                Hardware HSM Key Lifecycle & Entropy Management
              </h3>
              <p className="text-[13px] text-gov-secondary leading-relaxed max-w-xl">
                FIPS 140-3 Level 3 hardware security module key generation and
                sub-second automated rotation. Configurable clearance tiers
                mapped directly to institutional branch hierarchy.
              </p>
            </div>

            {/* Visual: Floating Pill Bar in Governix Theme */}
            <div className="relative h-[160px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/70 to-white border border-gov-border flex items-center justify-center p-4 my-3 overflow-hidden select-none">
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "radial-gradient(#eb5e28 0.75px, transparent 0.75px)",
                  backgroundSize: "16px 16px",
                }}
              />

              <div className="relative z-10 w-full max-w-[440px] px-5 py-3 rounded-full bg-white border border-gov-border shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((dot) => (
                    <span
                      key={dot}
                      className={`size-2.5 sm:size-3 rounded-full transition-all duration-300 ${
                        dot <= entropyLevel
                          ? dot <= 5
                            ? "bg-gov-accent shadow-[0_0_8px_rgba(235,94,40,0.6)]"
                            : dot <= 8
                              ? "bg-[#ff8c42] shadow-[0_0_8px_rgba(255,140,66,0.6)]"
                              : "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                          : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleCopy}
                  className="size-7 rounded-full bg-gov-soft hover:bg-gov-accent/10 text-gov-secondary hover:text-gov-accent flex items-center justify-center transition-colors border border-gov-border cursor-pointer"
                  title="Inspect Entropy Key"
                >
                  {copiedKey ? (
                    <Check className="size-3.5 text-emerald-600" />
                  ) : (
                    <Eye className="size-3.5" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* CARD 5 (Bottom-Left, 1 COL WIDE): Delta Diffing              */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-1 rounded-3xl bg-white border border-gov-border p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-2 text-left">
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[17px] font-bold text-gov-text tracking-tight"
              >
                Automated Delta Diffing
              </h3>
              <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                Eliminate line-by-line manual audit struggles. Governix
                instantly pinpoints revisions between central bank circulars in
                milliseconds.
              </p>
            </div>

            <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/60 to-white border border-gov-border p-3 flex flex-col justify-center gap-2.5 my-3">
              <div className="px-3 py-2 rounded-xl bg-white border border-gov-border text-[10.5px] font-mono text-gov-text truncate font-medium">
                RBI/2024-25/Dir-88.pdf
              </div>
              <div className="px-3 py-2 rounded-xl bg-gradient-to-r from-gov-accent to-[#ff7a45] text-white font-mono text-[10.5px] font-bold flex items-center justify-between shadow-xs">
                <span>Clause 14.a Grounded</span>
                <CheckCircle2 className="size-3.5 text-white" />
              </div>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* CARD 6 (Bottom-Center, 1 COL WIDE): Institutional Encryption */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-1 rounded-3xl bg-white border border-gov-border p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-2 text-left">
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[17px] font-bold text-gov-text tracking-tight"
              >
                Institutional-Grade Encryption
              </h3>
              <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                Directives and audit logs locked with AES-256-GCM at rest and
                strict TLS 1.3 in transit. Verified by leading global compliance
                auditors.
              </p>
            </div>

            <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/60 to-white border border-gov-border flex items-center justify-center p-3 my-3">
              <div className="relative z-10 size-12 rounded-2xl bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white flex items-center justify-center shadow-md shadow-gov-accent/25">
                <Lock className="size-5.5 text-white" />
              </div>

              <span className="absolute top-3 left-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-gov-text shadow-2xs">
                SOC 2 TYPE II
              </span>
              <span className="absolute bottom-3 right-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-emerald-700 shadow-2xs">
                ISO 27001
              </span>
              <span className="absolute top-3 right-4 px-2 py-0.5 rounded-md bg-white border border-gov-border text-[8.5px] font-mono font-bold text-gov-text shadow-2xs">
                FIDO2
              </span>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* CARD 7 (Bottom-Right, 1 COL WIDE): Dual-Custody Biometric    */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-1 rounded-3xl bg-white border border-gov-border p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(235,94,40,0.08)] transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-2 text-left">
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[17px] font-bold text-gov-text tracking-tight"
              >
                Dual-Custody & Biometric Access
              </h3>
              <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                Require branch manager dual-custody approval and hardware
                biometric Touch ID tokens for high-risk statutory circular
                amendments.
              </p>
            </div>

            <div className="relative h-[155px] w-full rounded-2xl bg-gradient-to-b from-gov-soft/60 to-white border border-gov-border flex items-center justify-center p-3 my-3">
              <div className="relative z-10 px-4 py-2.5 rounded-full bg-white border border-gov-border shadow-xs flex items-center gap-3">
                <span className="text-[11.5px] font-sans font-semibold text-gov-text">
                  Touch ID
                </span>
                <span className="size-7 rounded-full bg-gradient-to-tr from-gov-accent to-[#ff7a45] text-white flex items-center justify-center shadow-xs">
                  <Fingerprint className="size-4 text-white" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
