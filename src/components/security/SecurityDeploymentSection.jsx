import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Lock,
  Radio,
} from "lucide-react";
import { Link } from "react-router-dom";

// 5 Enterprise Banking & Security Integration connectors with banking platform content
const INTEGRATIONS = [
  {
    id: "oracle",
    name: "Oracle CBS & Infosys Finacle",
    shortName: "Oracle CBS",
    category: "Core Banking System (CBS) Ledger",
    protocol: "ISO 20022 Financial Gateway",
    telemetry: "100% Deterministic CBS Grounding",
    latency: "0.12ms",
  },
  {
    id: "azure",
    name: "Microsoft Entra ID / Azure AD",
    shortName: "Azure AD",
    category: "Enterprise IAM & Branch RBAC",
    protocol: "Dual-Custody SAML 2.0 / OIDC",
    telemetry: "Branch Clearance RBAC Gate",
    latency: "0.14ms",
  },
  {
    id: "crowdstrike",
    name: "CrowdStrike Falcon Zero-Trust",
    shortName: "CrowdStrike",
    category: "Endpoint Defense & Threat Stream",
    protocol: "Kernel-Level Zero-Trust Intercept",
    telemetry: "Real-Time Threat Radar (Zero Drift)",
    latency: "0.08ms",
  },
  {
    id: "1password",
    name: "1Password Enterprise Vault",
    shortName: "1Password",
    category: "Cryptographic Secrets & Key Custody",
    protocol: "FIPS 140-3 Hardware HSM",
    telemetry: "Zero-Knowledge Sealed Partition",
    latency: "0.02ms",
  },
  {
    id: "splunk",
    name: "Splunk Enterprise SIEM",
    shortName: "Splunk SIEM",
    category: "Continuous Audit & Telemetry",
    protocol: "Sub-Second TLS 1.3 Audit Stream",
    telemetry: "RBI Master Direction Audit Live",
    latency: "0.19ms",
  },
];

export default function SecurityDeploymentSection() {
  const [activeIdx, setActiveIdx] = useState(0); // default Oracle CBS
  const [isManual, setIsManual] = useState(false);

  // Auto-cycle gently through integrations every 3.8s when not manually clicked
  useEffect(() => {
    if (isManual) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % INTEGRATIONS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isManual]);

  const activeItem = INTEGRATIONS[activeIdx];

  return (
    <section className="relative w-full bg-white text-gov-text pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-20 border-b border-gov-border/60 overflow-hidden select-none">
      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1380px)] px-2 sm:px-4 lg:px-6 space-y-10 sm:space-y-12 lg:space-y-14">
        {/* ============================================================== */}
        {/* TOP SECTION: HERO INTRO & ENTERPRISE CONNECTOR DECK            */}
        {/* ============================================================== */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[380px]">
          {/* LEFT: TEXT CONTENT & ACTIONS (CLEAN, NO GRAPHIC OVERLAY) */}
          <div className="lg:col-span-5 relative z-10 flex flex-col items-start text-left space-y-4 sm:space-y-4.5">
            {/* Platform Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase">
              <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
              <span>Platform Deployment & CBS Connectors</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.5px",
                color: "#17181a",
              }}
              className="text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.12]"
            >
              <span className="block">Instant Setup,</span>
              <span className="block mt-1">Immediate Impact</span>
            </motion.h2>

            <p className="text-[14px] sm:text-[15px] text-gov-secondary leading-relaxed font-normal max-w-[480px]">
              Governix seamlessly integrates with your Core Banking Systems,
              enterprise identity vaults, and document repositories with zero
              infrastructure disruption.
            </p>

            {/* Live Trust Points */}
            <div className="grid grid-cols-2 gap-3 pt-1 w-full max-w-[480px]">
              <div className="flex items-center gap-2 text-[12px] font-medium text-gray-700">
                <span className="size-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="size-3" />
                </span>
                <span>Zero CBS Code Refactoring</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] font-medium text-gray-700">
                <span className="size-4 rounded-full bg-gov-accent/10 text-gov-accent flex items-center justify-center shrink-0">
                  <CheckCircle2 className="size-3" />
                </span>
                <span>Sub-Second Policy Sync</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="pt-2"
            >
              <Link
                to="/#contact"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#111215] hover:bg-gov-accent px-6 py-3.5 text-[14px] font-semibold text-white shadow-md hover:shadow-gov-accent/30 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span style={{ color: "#ffffff" }}>See Governix in Action</span>
                <ArrowRight className="size-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT: PREMIUM ENTERPRISE CONNECTOR DECK (NO ICONS)          */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 relative flex flex-col items-center justify-center">
            {/* Interactive Console Shell */}
            <div className="relative w-full max-w-[620px] bg-gradient-to-br from-white via-orange-50/15 to-gray-50/50 rounded-3xl p-4 sm:p-6 border border-gov-border/80 shadow-[0_16px_40px_rgba(0,0,0,0.04)] overflow-hidden">
              {/* Subtle Ambient Orange Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gov-accent/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

              {/* Console Header Bar */}
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-gray-200/80">
                <div className="flex items-center gap-2">
                  <div className="size-2 rounded-full bg-gov-accent animate-ping" />
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gov-accent">
                    Enterprise Connector Mesh
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-gray-500">
                  <Radio className="size-3.5 text-emerald-600 animate-pulse" />
                  <span>5/5 Banking Connectors Operational</span>
                </div>
              </div>

              {/* 5 Clean Enterprise Integration Cards (Icon-Free & Theme Aligned) */}
              <div className="space-y-2.5">
                {INTEGRATIONS.map((item, idx) => {
                  const isActive = activeIdx === idx;

                  return (
                    <motion.div
                      key={item.id}
                      onClick={() => {
                        setActiveIdx(idx);
                        setIsManual(true);
                      }}
                      whileHover={{ scale: 1.01 }}
                      className={`group relative flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl cursor-pointer transition-all duration-200 ${
                        isActive
                          ? "bg-white border-2 border-gov-accent shadow-md shadow-gov-accent/15"
                          : "bg-white/70 hover:bg-white border border-gray-200/80 hover:border-gov-accent/40"
                      }`}
                    >
                      {/* Left: Active Accent Bar + Title & Category */}
                      <div className="flex items-center gap-3.5 text-left">
                        {/* Governix Flame Orange Active Indicator Bar */}
                        <div
                          className={`w-1 rounded-full transition-all duration-200 ${
                            isActive
                              ? "h-9 bg-gov-accent shadow-[0_0_8px_#eb5e28]"
                              : "h-6 bg-gray-200 group-hover:bg-gov-accent/40"
                          }`}
                        />

                        <div>
                          <div className="flex items-center gap-2">
                            <span
                              style={{ fontFamily: "Sora, sans-serif" }}
                              className={`text-[14.5px] sm:text-[15.5px] tracking-tight block leading-tight transition-colors duration-200 ${
                                isActive
                                  ? "text-[#111215] font-bold"
                                  : "text-gray-800 font-semibold"
                              }`}
                            >
                              {item.name}
                            </span>
                            {isActive && (
                              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono font-bold text-gov-accent uppercase bg-gov-accent/10 px-2 py-0.5 rounded-md border border-gov-accent/20">
                                Active Gateway
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-mono text-gray-500 block mt-0.5">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      {/* Right: Protocol Tag & Live Telemetry Pill */}
                      <div className="flex items-center gap-2.5">
                        <span className="hidden md:inline-block text-[10.5px] font-mono text-gray-500 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                          {item.protocol}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold transition-colors duration-200 ${
                            isActive
                              ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              isActive
                                ? "bg-emerald-600 animate-pulse"
                                : "bg-gray-400"
                            }`}
                          />
                          <span>{item.latency}</span>
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM 3-COLUMN PLATFORM FEATURE PILLARS                       */}
        {/* ============================================================== */}
        <div className="pt-6 sm:pt-8 border-t border-gov-border/70 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 text-left">
          {/* Pillar 1 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-2.5 max-w-sm"
          >
            <div className="flex items-center gap-2">
              <span className="size-7 rounded-lg bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0">
                <Zap className="size-4 text-gov-accent" />
              </span>
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[17px] sm:text-[18px] font-bold text-gov-text tracking-tight"
              >
                One-Click Deployment
              </h3>
            </div>
            <p className="text-[13px] sm:text-[13.5px] text-gov-secondary leading-relaxed font-normal">
              Connect to your Core Banking Systems (Finacle, BaNCS), cloud
              providers, document vaults, and CBS endpoints in minutes. 100+
              agentless connectors.
            </p>
            <div className="pt-1 flex items-center gap-1.5 text-[11px] font-mono font-semibold text-gov-accent">
              <CheckCircle2 className="size-3.5 text-gov-accent" />
              <span>Zero CBS Infrastructure Disruption</span>
            </div>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="space-y-2.5 max-w-sm"
          >
            <div className="flex items-center gap-2">
              <span className="size-7 rounded-lg bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0">
                <ShieldCheck className="size-4 text-gov-accent" />
              </span>
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[17px] sm:text-[18px] font-bold text-gov-text tracking-tight"
              >
                Instant Time to Value
              </h3>
            </div>
            <p className="text-[13px] sm:text-[13.5px] text-gov-secondary leading-relaxed font-normal">
              Full ingestion and version indexing of your circulars, Master
              Directions, and SOPs from day one. Automated delta-diffing and
              actionable policy recommendations within minutes.
            </p>
            <div className="pt-1 flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-600">
              <CheckCircle2 className="size-3.5 text-emerald-600" />
              <span>100% Deterministic Grounding</span>
            </div>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="space-y-2.5 max-w-sm"
          >
            <div className="flex items-center gap-2">
              <span className="size-7 rounded-lg bg-gov-accent/10 border border-gov-accent/25 flex items-center justify-center text-gov-accent shrink-0">
                <Lock className="size-4 text-gov-accent" />
              </span>
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-[17px] sm:text-[18px] font-bold text-gov-text tracking-tight"
              >
                Your Data Stays Yours
              </h3>
            </div>
            <p className="text-[13px] sm:text-[13.5px] text-gov-secondary leading-relaxed font-normal">
              Zero Knowledge Architecture keeps all sensitive banking data
              within your network. Cryptographic isolation seals data at rest
              and in transit with FIPS 140-3 Hardware HSM.
            </p>
            <div className="pt-1 flex items-center gap-1.5 text-[11px] font-mono font-semibold text-gov-text">
              <CheckCircle2 className="size-3.5 text-gov-text" />
              <span>Sovereign Air-Gapped Partitions</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
