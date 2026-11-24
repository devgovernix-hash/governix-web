import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  TrendingUp,
  Receipt,
  Zap,
  Building2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutHero() {
  return (
    <section className="relative w-full bg-white text-gov-text pt-10 sm:pt-14 lg:pt-18 pb-16 sm:pb-20 lg:pb-26 border-b border-gov-border/60 overflow-hidden select-none">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute top-10 left-1/4 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.05),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* ============================================================ */}
          {/* LEFT: EDITORIAL COPY & CALLS TO ACTION                       */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5 sm:space-y-6">
            {/* Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[12px] font-semibold text-gov-accent"
            >
              <span className="size-2 rounded-full bg-gov-accent animate-pulse" />
              <span>About Us</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.5px",
                color: "#17181a",
              }}
              className="text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.12]"
            >
              Redefining the
              <span className="block mt-1">Future of Finance</span>
            </motion.h1>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-[15px] sm:text-[16.5px] text-gov-secondary leading-relaxed font-normal max-w-[540px]"
            >
              We are a fintech company dedicated to making financial services
              smarter, faster, and more accessible. With innovation, trust, and
              technology at our core, we empower businesses and individuals to
              take control of their financial journey.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2"
            >
              <Link
                to="/#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gov-accent hover:opacity-95 px-7 py-3.5 text-[14px] font-semibold text-white shadow-md shadow-gov-accent/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span style={{ color: "#ffffff" }}>Contact Us</span>
                <ArrowRight className="size-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/features"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-gray-50 border border-gov-border/90 px-6 py-3.5 text-[14px] font-semibold text-gray-700 hover:text-[#111215] shadow-2xs hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Explore Features</span>
              </Link>
            </motion.div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT: PORTRAIT CARD WITH FLOATING ACCOUNT BALANCE WIDGET    */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[420px]"
            >
              {/* Main Rounded Portrait Container */}
              <div className="relative aspect-[4/4.8] w-full rounded-[34px] overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.08)] border border-gray-100 bg-[#e7ded6]">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80"
                  alt="Fintech Leadership"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />

                {/* Subtle Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Glass Balance & Transaction Card (Matches Reference Image) */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-6 -left-4 sm:-left-8 w-[250px] sm:w-[280px] rounded-2xl bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-gray-100 z-20 text-left"
              >
                {/* Header Label & Growth Trend */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-medium text-gray-500 uppercase tracking-wider">
                    Account Balance
                  </span>
                  <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md text-[10.5px] font-bold font-mono">
                    <TrendingUp className="size-3" />
                    <span>+18.4%</span>
                  </div>
                </div>

                {/* Balance Amount */}
                <div
                  style={{ fontFamily: "Sora, sans-serif" }}
                  className="text-[24px] sm:text-[28px] font-bold text-[#111215] mt-1 tracking-tight"
                >
                  $3534.01
                </div>

                {/* Recent Transactions List */}
                <div className="mt-3.5 pt-3 border-t border-gray-100 space-y-2.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-semibold block">
                    Recent
                  </span>

                  {/* Transaction 1 */}
                  <div className="flex items-center justify-between text-[12px]">
                    <div className="flex items-center gap-2">
                      <div className="size-7 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center shrink-0">
                        <Building2 className="size-3.5" />
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 block leading-tight">
                          Bill & Taxes
                        </span>
                        <span className="text-[10px] text-gray-400 block">
                          Today
                        </span>
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-red-500">
                      -20.22
                    </span>
                  </div>

                  {/* Transaction 2 */}
                  <div className="flex items-center justify-between text-[12px]">
                    <div className="flex items-center gap-2">
                      <div className="size-7 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center shrink-0">
                        <Zap className="size-3.5" />
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 block leading-tight">
                          Car Energy
                        </span>
                        <span className="text-[10px] text-gray-400 block">
                          Yesterday
                        </span>
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-red-500">
                      -20.22
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
