import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Lock } from "lucide-react";
import { Link } from "react-router-dom";

// 5 Enterprise & Core Banking Integration partners
const INTEGRATIONS = [
  {
    id: "azure",
    name: "Azure AD",
    category: "Identity & SSO",
    angle: -50,
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.4 24H0L8.2 9.8l4.4 7.6L11.4 24z M12.8 17.2l3.4-5.9L24 24h-7.8L12.8 17.2z M12.6 0l4.3 7.4L8.7 21.6 4.4 14.2 12.6 0z" />
      </svg>
    ),
  },
  {
    id: "crowdstrike",
    name: "CrowdStrike",
    category: "Endpoint Security",
    angle: -25,
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.5 5.5c-.8.8-2 1.4-3.2 1.8 1.4-1.2 2.3-2.7 2.6-4.3-.8.5-1.8.9-2.8 1.1-1-1.1-2.4-1.8-4-1.8-3.1 0-5.5 2.5-5.5 5.6 0 .4 0 .9.1 1.3-4.6-.2-8.7-2.4-11.4-5.8-.5.8-.8 1.8-.8 2.8 0 1.9 1 3.6 2.5 4.6-.9 0-1.8-.3-2.5-.7v.1c0 2.7 1.9 5 4.5 5.5-.5.1-1 .2-1.5.2-.4 0-.7 0-1.1-.1.7 2.2 2.8 3.9 5.2 3.9-1.9 1.5-4.3 2.4-6.9 2.4-.4 0-.9 0-1.3-.1 2.5 1.6 5.4 2.5 8.6 2.5 10.3 0 15.9-8.5 15.9-15.9v-.7c1.1-.8 2-1.8 2.7-3z" />
      </svg>
    ),
  },
  {
    id: "1password",
    name: "1Password",
    category: "Secrets & Vault",
    angle: 0,
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4.5c1.38 0 2.5 1.12 2.5 2.5 0 .86-.44 1.61-1.1 2.05l.6 5.45h-4l.6-5.45c-.66-.44-1.1-1.19-1.1-2.05 0-1.38 1.12-2.5 2.5-2.5z" />
      </svg>
    ),
  },
  {
    id: "splunk",
    name: "Splunk",
    category: "SIEM & Telemetry",
    angle: 25,
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 14l6-6 4 4 6-6v4l-6 6-4-4-4 4v-2z" />
      </svg>
    ),
  },
  {
    id: "oracle",
    name: "Oracle CBS",
    category: "Banking Database",
    angle: 50,
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 4.5h-9C3.4 4.5 0 7.9 0 12s3.4 7.5 7.5 7.5h9c4.1 0 7.5-3.4 7.5-7.5s-3.4-7.5-7.5-7.5zm-9 12c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5h9c2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5h-9z" />
      </svg>
    ),
  },
];

export default function SecurityDeploymentSection() {
  const [activeIdx, setActiveIdx] = useState(2); // default 1Password

  // Auto-cycle gently through integrations every 3.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % INTEGRATIONS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full bg-white text-gov-text pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-14 lg:pb-16 border-b border-gov-border/60 overflow-hidden select-none">
      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1380px)] px-2 sm:px-4 lg:px-6 space-y-10 sm:space-y-12 lg:space-y-14">
        {/* ============================================================== */}
        {/* TOP SECTION: DYNAMIC ORIGAMI PRISM BEAM & INTEGRATION DIAL     */}
        {/* ============================================================== */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[380px] sm:min-h-[420px]">
          <div className="lg:col-span-6 relative z-10 flex flex-col items-start text-left pt-10 sm:pt-14 lg:pt-16 space-y-4 sm:space-y-4.5">
            {/* Clean Platform Eyebrow */}
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase">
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
              className="text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.12]"
            >
              <span className="block">Instant Setup,</span>
              <span className="block mt-1">Immediate Impact</span>
            </motion.h2>

            <p className="text-[14px] sm:text-[15px] text-gov-secondary leading-relaxed font-normal max-w-[500px]">
              Governix seamlessly integrates with your Core Banking Systems,
              enterprise identity vaults, and document repositories with zero
              infrastructure disruption.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="pt-1"
            >
              <Link
                to="/#contact"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#111215] hover:bg-gov-accent px-6 py-3 text-[14px] font-semibold text-white shadow-md hover:shadow-gov-accent/30 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span style={{ color: "#ffffff" }}>See Governix in Action</span>
                <ArrowRight className="size-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT: INTERACTIVE ROTATING GAUGE DIAL & LOGO ARC            */}
          {/* ============================================================ */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end min-h-[360px] sm:min-h-[400px]">
            <div className="relative w-full max-w-[460px] h-[360px] sm:h-[400px] flex items-center">
              {/* Center Black Dial Knob with Animated Rotating Marker */}
              <div className="relative z-20 flex items-center justify-center ml-2 sm:ml-6">
                <div className="relative size-13 sm:size-15 rounded-full bg-[#111215] text-white flex items-center justify-center shadow-xl border-2 border-[#2b2d35]">
                  {/* Outer Knob Ambient Orange Glow */}
                  <div className="absolute inset-0 rounded-full bg-gov-accent/20 blur-sm pointer-events-none" />

                  {/* Rotating Dial Indicator Needle */}
                  <motion.div
                    animate={{ rotate: INTEGRATIONS[activeIdx].angle }}
                    transition={{
                      type: "spring",
                      stiffness: 120,
                      damping: 18,
                    }}
                    className="w-full flex items-center justify-end pr-1.5"
                  >
                    <div className="w-5 sm:w-6 h-0.75 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]" />
                  </motion.div>
                </div>
              </div>

              {/* Circular Gauge Ticks Arc */}
              <div className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-[300px] h-[320px] pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 300 320">
                  {/* 28 Radial Tick Marks Spaced Out Cleanly */}
                  {[...Array(28)].map((_, i) => {
                    const angle = -65 + i * 4.8;
                    const rad = (angle * Math.PI) / 180;
                    const cx = 35; // Center matches the knob position
                    const cy = 160;
                    const r1 = 78;
                    const r2 = i % 5 === 0 ? 96 : 88;
                    const x1 = cx + r1 * Math.cos(rad);
                    const y1 = cy + r1 * Math.sin(rad);
                    const x2 = cx + r2 * Math.cos(rad);
                    const y2 = cy + r2 * Math.sin(rad);

                    // Check if this tick is active near the active angle
                    const isNearActive =
                      Math.abs(angle - INTEGRATIONS[activeIdx].angle) < 8;

                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={isNearActive ? "#eb5e28" : "#d1d5db"}
                        strokeWidth={
                          isNearActive ? "2.5" : i % 5 === 0 ? "1.8" : "1"
                        }
                        opacity={
                          isNearActive ? "1" : i % 5 === 0 ? "0.7" : "0.4"
                        }
                        className="transition-colors duration-300"
                      />
                    );
                  })}
                </svg>
              </div>

              {/* 5 Enterprise Integration Labels Arranged in a Curvature */}
              <div className="relative z-10 flex flex-col justify-between h-[320px] sm:h-[340px] pl-20 sm:pl-26 w-full">
                {INTEGRATIONS.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  const paddingOffsets = [
                    "pl-2",
                    "pl-7",
                    "pl-10",
                    "pl-7",
                    "pl-2",
                  ];
                  const offsetClass = paddingOffsets[idx];

                  return (
                    <motion.div
                      key={item.id}
                      onClick={() => setActiveIdx(idx)}
                      whileHover={{ x: 5 }}
                      className={`flex items-center gap-3 cursor-pointer py-1 transition-all duration-300 ${offsetClass} ${
                        isActive
                          ? "opacity-100 scale-105"
                          : "opacity-45 hover:opacity-85"
                      }`}
                    >
                      <span
                        className={`size-7.5 sm:size-8 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                          isActive
                            ? "bg-gov-accent/10 text-gov-accent border border-gov-accent/30 shadow-xs"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.icon}
                      </span>
                      <div className="text-left">
                        <span
                          style={{ fontFamily: "Sora, sans-serif" }}
                          className={`text-[17px] sm:text-[19px] tracking-tight whitespace-nowrap block leading-tight transition-colors duration-200 ${
                            isActive
                              ? "text-[#111215] font-bold"
                              : "text-gray-500 font-semibold"
                          }`}
                        >
                          {item.name}
                        </span>
                        <span className="text-[10px] font-mono text-gov-muted block">
                          {item.category}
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
