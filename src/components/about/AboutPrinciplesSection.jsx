import React from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Lock,
  Sparkles,
  ArrowRight,
  Award,
} from "lucide-react";
import { Link } from "react-router-dom";
import aboutus from "../../assets/about/about2.jpg";

const PRINCIPLES = [
  {
    id: "integrity",
    step: "01",
    title: "Integrity in Every Action",
    desc: "We enforce absolute fidelity to statutory directives and bank SOPs, ensuring that every AI answer and circular grounding builds unshakeable institutional trust with regulators and bank leadership.",
    badge: "Deterministic Truth",
  },
  {
    id: "innovation",
    step: "02",
    title: "Innovation that Drives Growth",
    desc: "We pioneer hardware-enforced AI governance to bridge legacy Core Banking Systems (CBS) with deterministic intelligence, moving the financial industry forward without costly code refactoring.",
    badge: "Zero CBS Refactoring",
  },
  {
    id: "security",
    step: "03",
    title: "Security You Can Trust",
    desc: "Protecting multi-tenant banking data and branch operations is at the heart of everything we build, backed by FIPS 140-3 hardware HSM isolation and tamper-evident audit trails.",
    badge: "FIPS 140-3 Sealed",
  },
];

export default function AboutPrinciplesSection() {
  return (
    <section
      id="principles"
      className="relative w-full bg-white text-gov-text py-16 sm:py-22 lg:py-28 border-b border-gov-border/60 overflow-hidden select-none scroll-mt-20"
    >
      {/* Subtle Ambient Radial Theme Halos */}
      <div
        className="pointer-events-none absolute top-1/3 left-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.04),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-10 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.03),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-12 sm:space-y-16">
        {/* ============================================================== */}
        {/* SECTION HEADER: TITLE (LEFT) & DESCRIPTION (RIGHT)             */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-end">
          {/* Title on the Leftside */}
          <div className="lg:col-span-7 text-left">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.06 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-medium"
            >
              Guided by Principles,
              <span className="block mt-1 text-gov-accent font-medium">
                Driven by Innovation.
              </span>
            </motion.h2>
          </div>

          {/* Description on the Rightside */}
          <div className="lg:col-span-5 text-left lg:pb-1.5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-[14.5px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal"
            >
              We believe in building deterministic banking solutions that
              prioritize sovereign compliance, cryptographic trust, and
              institutional operational success.
            </motion.p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MAIN 2-COLUMN GRID: CONTENT (LEFT) & IMAGE (RIGHT)             */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ============================================================ */}
          {/* LEFTSIDE: 3 STACKED PRINCIPLE ITEMS WITH HAIRLINE DIVIDERS   */}
          {/* ============================================================ */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 sm:space-y-7 text-left">
            {PRINCIPLES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="group cursor-default"
              >
                {/* Horizontal Divider Line above items 2 and 3 */}
                {idx > 0 && (
                  <div className="w-full border-t border-gray-200/70 mb-6 sm:mb-7" />
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3
                      style={{
                        fontFamily: "Sora, sans-serif",
                        fontWeight: 500,
                        letterSpacing: "-0.5px",
                      }}
                      className="text-[18.5px] sm:text-[20px] text-[#17181a] tracking-tight leading-snug group-hover:text-gov-accent transition-colors duration-200"
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-[13.5px] sm:text-[14.5px] text-gov-secondary leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ============================================================ */}
          {/* RIGHTSIDE: BALANCED PROPORTIONED COLLABORATION IMAGE         */}
          {/* ============================================================ */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[580px]"
            >
              {/* Image Container with Natural Aspect Ratio (No Stretching) */}
              <div className="relative aspect-[4/3] sm:aspect-[4/3.1] w-full rounded-[30px] sm:rounded-[34px] overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.08)] border border-gray-200/80 bg-gray-100">
                <img
                  src={aboutus}
                  alt="Governix Banking AI Product & Compliance Team"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />

                {/* Subtle Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Live Telemetry Badge (Docked Bottom-Left of Image) */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 sm:-bottom-5 -left-3 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-3.5 shadow-xl border border-gray-100 flex items-center gap-3 z-20 cursor-default"
              >
                <div className="size-9 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center border border-gov-accent/25 shadow-xs">
                  <ShieldCheck className="size-5" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono uppercase text-gray-400 font-bold">
                      Zero Compliance Drift
                    </span>
                  </div>
                  <span className="text-[11.5px] sm:text-[12px] font-mono font-bold text-gray-900 block leading-tight">
                    100% Deterministic AI
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
