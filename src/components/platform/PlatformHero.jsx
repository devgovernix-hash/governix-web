import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Calendar,
  FileText,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import logoImg from "@/assets/logo/logo.png";

function PlatformHero() {
  return (
    <section className="relative overflow-hidden bg-gov-background py-8 sm:py-14 lg:py-28 flex items-center border-b border-gov-border">
      {/* Ambient Lighting & Subtle Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(235,94,40,0.1),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-0 h-[450px] w-[450px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center lg:justify-start gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase"
            >
              <span className="size-1.5 rounded-full bg-gov-accent" />
              <span>The Governix Platform</span>
            </motion.div>

            {/* Main Headline with Staggered Load Entrance (Static "Modern Banking.") */}
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 0.08,
                  },
                },
              }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="mt-4 text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.16] tracking-tight font-medium"
            >
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.75,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  One Intelligent Platform
                </motion.span>
              </span>

              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.75,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  for <span className="text-gov-accent">Modern Banking.</span>
                </motion.span>
              </span>
            </motion.h1>

            {/* Concise Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 font-sans text-[15px] sm:text-[16px] leading-relaxed text-gov-secondary max-w-[540px] mx-auto lg:mx-0"
            >
              Connect institutional circulars, internal credit manuals, and
              branch SOPs into a single connected knowledge base. Empower your
              bankers with instant, grounded answers, exact clause citations,
              and zero compliance drift.
            </motion.p>

            {/* Action CTAs (Both with pure white text) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-7 w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4"
            >
              <Button
                asChild
                className="group relative h-11 w-full sm:w-auto overflow-hidden rounded-xl bg-gov-accent hover:bg-gov-accent/90 px-3 sm:px-6 text-[12px] sm:text-[13px] font-semibold !text-white shadow-sm transition-all hover:shadow-md cursor-pointer"
              >
                <Link
                  to="/#capabilities"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 !text-white whitespace-nowrap"
                  style={{ color: "#ffffff" }}
                >
                  <span className="!text-white" style={{ color: "#ffffff" }}>
                    Explore Capabilities
                  </span>
                  <ArrowRight
                    className="size-3.5 shrink-0 text-white transition-transform group-hover:translate-x-1"
                    style={{ color: "#ffffff" }}
                  />
                </Link>
              </Button>

              <Link
                to="/#contact"
                className="group inline-flex h-11 w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-gov-text hover:bg-black px-3 sm:px-5 text-[12px] sm:text-[13px] font-semibold !text-white shadow-xs transition-all hover:shadow-md cursor-pointer whitespace-nowrap"
                style={{ color: "#ffffff" }}
              >
                <Calendar className="size-3.5 shrink-0 text-gov-accent" />
                <span className="!text-white" style={{ color: "#ffffff" }}>
                  Book a Demo
                </span>
                <ArrowUpRight
                  className="size-3.5 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "#ffffff" }}
                />
              </Link>
            </motion.div>

            {/* Key Metrics (Refined & compact to fit theme seamlessly) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-6 pt-5 border-t border-gov-border/70 w-full grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-8"
            >
              <div>
                <b className="font-display text-[20px] sm:text-[24px] text-gov-text font-semibold tracking-tight block leading-tight">
                  4
                </b>
                <span className="text-[11px] sm:text-[12px] text-gov-muted mt-0.5 block">
                  connected modules
                </span>
              </div>
              <div className="hidden sm:block h-6 w-px bg-gov-border/70" />
              <div>
                <b className="font-display text-[20px] sm:text-[24px] text-gov-text font-semibold tracking-tight block leading-tight">
                  100%
                </b>
                <span className="text-[11px] sm:text-[12px] text-gov-muted mt-0.5 block">
                  source-cited answers
                </span>
              </div>
              <div className="hidden sm:block h-6 w-px bg-gov-border/70" />
              <div>
                <b className="font-display text-[20px] sm:text-[24px] text-gov-text font-semibold tracking-tight block leading-tight">
                  4 wks
                </b>
                <span className="text-[11px] sm:text-[12px] text-gov-muted mt-0.5 block">
                  typical time to go live
                </span>
              </div>
            </motion.div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: Modern AI Banking Chatbot with Staggered Intro  */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6 relative"
          >
            {/* Subtle Ambient Lighting Aura Behind Chatbot Window */}
            <div className="absolute -inset-2 bg-gradient-to-r from-gov-accent/15 via-amber-500/10 to-emerald-500/15 rounded-3xl blur-2xl pointer-events-none opacity-60" />

            {/* Chatbot Window Container */}
            <div className="relative rounded-2xl border border-gov-border bg-gov-surface p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.06)] overflow-hidden">
              {/* Chatbot Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-gov-border">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-gov-soft border border-gov-border/70 shrink-0">
                    <img
                      src={logoImg}
                      alt="Governix"
                      className="w-5 h-5 object-contain"
                    />
                  </span>
                  <div>
                    <b className="text-[13px] font-semibold text-gov-text block leading-tight">
                      Governix Banking Copilot
                    </b>
                    <span className="text-[10.5px] text-gov-muted block">
                      Connected to RBI Circulars & Branch SOPs
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-700 font-medium">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Online · Grounded</span>
                </div>
              </div>

              {/* Chat Message Stream */}
              <div className="py-4 space-y-4">
                {/* 1. User Banker Query Message (Clean light bubble, black background removed) */}
                <motion.div
                  initial={{ opacity: 0, x: 20, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start justify-end gap-2.5"
                >
                  <div className="max-w-[86%] rounded-2xl rounded-tr-xs border border-gov-border/80 bg-gov-soft/70 px-4 py-3 text-left shadow-2xs">
                    <p className="text-[13px] font-medium text-gov-text leading-relaxed">
                      "What is the maximum LTV ratio for housing loans above ₹75
                      Lakhs under current RBI circulars?"
                    </p>
                    <div className="mt-1.5 flex items-center justify-end gap-1.5 font-mono text-[10px] text-gov-muted">
                      <span>Branch Credit Desk</span>
                      <span>·</span>
                      <span>10:42 AM</span>
                    </div>
                  </div>
                  <span className="flex size-7 items-center justify-center rounded-full bg-gov-border/50 text-gov-secondary shrink-0 mt-0.5">
                    <User className="size-3.5" />
                  </span>
                </motion.div>

                {/* 2. AI Assistant Grounded Single Response (Clean without unnecessary badges or copy button) */}
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start gap-2.5"
                >
                  <span className="flex size-7 items-center justify-center rounded-lg bg-gov-soft border border-gov-border/70 shrink-0 mt-0.5 shadow-2xs">
                    <img
                      src={logoImg}
                      alt="Governix"
                      className="w-4 h-4 object-contain"
                    />
                  </span>
                  <div className="flex-1 rounded-2xl rounded-tl-xs border border-gov-border bg-gov-surface p-4 text-left shadow-xs space-y-3">
                    <div className="pb-2 border-b border-gov-border/70">
                      <b className="text-[13px] font-semibold text-gov-text">
                        Governix Intelligence
                      </b>
                    </div>
                    <p className="text-[13px] text-gov-text leading-relaxed">
                      Under{" "}
                      <strong className="font-semibold text-gov-text">
                        Section 4.2(b)
                      </strong>{" "}
                      of the Housing Finance Directions, the Loan-to-Value (LTV)
                      ratio for housing loans exceeding ₹75 Lakhs is strictly
                      capped at{" "}
                      <strong className="font-semibold text-gov-accent">
                        75%
                      </strong>
                      . Borrowers must contribute a minimum{" "}
                      <strong className="font-semibold text-gov-text">
                        25% verified equity margin
                      </strong>{" "}
                      from personal funds prior to sanction and disbursement.
                    </p>

                    {/* Single Verified Policy Source Strip */}
                    <div className="pt-2.5 border-t border-gov-border/60 flex items-center gap-2">
                      <span className="font-mono text-[10.5px] font-bold text-gov-muted uppercase tracking-wider">
                        SOURCE:
                      </span>
                      <div className="inline-flex items-center gap-1.5 rounded-md border border-gov-border bg-gov-background px-2.5 py-1 font-mono text-[11px] text-gov-text shadow-2xs">
                        <FileText className="size-3 text-gov-accent shrink-0" />
                        <span className="font-medium text-gov-text">
                          RBI-Housing-Finance-Directions-2026-v4.2.pdf
                        </span>
                        <span className="text-gov-muted">(p. 28)</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* 3. Chat Input Bar */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.68,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="pt-1"
                >
                  <div className="flex items-center justify-between rounded-xl border border-gov-border bg-gov-background px-3.5 py-2.5 text-[12px] text-gov-muted shadow-inner focus-within:border-gov-accent transition-colors">
                    <span className="truncate">
                      Ask about lending norms, circulars, or branch SOPs...
                    </span>
                    <button
                      type="button"
                      className="size-7 rounded-lg bg-gov-accent text-white flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer shrink-0 ml-2 shadow-xs"
                      aria-label="Send message"
                    >
                      <Send className="size-3.5" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default PlatformHero;
