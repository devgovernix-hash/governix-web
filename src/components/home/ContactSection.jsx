import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Command,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const bankingFaqs = [
  {
    q: "How fast can Governix deploy in our bank?",
    a: "Core deployment completes in under 48 hours. Governix supports on-premise air-gapped setups, private banking clouds, and sovereign hybrid environments with full directory sync.",
  },
  {
    q: "How is zero-hallucination guaranteed for circulars?",
    a: "Every response is deterministically grounded in verified RBI circulars, Master Directions, and SOPs with exact page citations and immutable audit trails.",
  },
  {
    q: "Does it comply with RBI Cyber & DPDP norms?",
    a: "Yes. Fully compliant with RBI Cyber Security Framework and Digital Personal Data Protection (DPDP) Act with AES-256 encryption at rest, TLS 1.3, and strict role isolation.",
  },
  {
    q: "Can Governix integrate with our core banking?",
    a: "Seamlessly. Governix connects with Finacle, BaNCS, SharePoint, DMS, and internal intranets via secure read-only banking connectors without altering existing CBS workflows.",
  },
];

function ContactSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="contact"
      className="contact-section relative overflow-hidden bg-gov-text"
    >
      {/* 1. Top Shimmering Light Sweep Beam */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] overflow-hidden z-20"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-white/10" />
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 1.2,
          }}
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-gov-accent to-transparent"
        />
      </div>

      {/* 2. Ambient Pulsing Radial Lighting Glow for Depth */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.14, 0.24, 0.14],
        }}
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_68%_50%,rgba(235,94,40,0.24),transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* 3. Ambient Orbital Banking Radar in Background */}
      <div
        className="contact-ornament pointer-events-none opacity-20"
        aria-hidden="true"
      >
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
          className="contact-ring contact-ring--outer"
        />
        <motion.span
          animate={{ rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="contact-ring contact-ring--middle"
        />
        <span className="contact-ring contact-ring--inner" />
        <span className="contact-core relative">
          <Command className="relative z-10 size-4 text-gov-accent" />
        </span>
        <span className="contact-node contact-node--one">
          <FileText />
        </span>
        <span className="contact-node contact-node--two">
          <Building2 />
        </span>
        <span className="contact-node contact-node--three !text-gov-accent">
          <Sparkles />
        </span>
      </div>

      {/* 4. Split 2-Column Container: Leftside CTA Content + Rightside Banking FAQ */}
      <div className="contact-inner relative z-10 w-full max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* LEFT COLUMN: CTA Content */}
        <div className="contact-copy lg:col-span-7 flex flex-col items-start text-left w-full min-w-0">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono tracking-wider text-gov-accent uppercase mb-1"
          >
            <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
            <span>TRANSFORM YOUR BANKING OPERATIONS</span>
          </motion.div>

          {/* Strictly 2-Line Headline: Line 1 White, Line 2 Orange */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.85,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[clamp(24px,6.8vw,34px)] sm:text-[34px] lg:text-[40px] font-medium tracking-tight leading-[1.18] mt-2 max-w-full"
          >
            <span
              className="block whitespace-normal sm:whitespace-nowrap !text-white"
              style={{ color: "#ffffff" }}
            >
              Move Towards Smarter,
            </span>
            <span
              className="block whitespace-normal sm:whitespace-nowrap mt-1 !text-gov-accent font-semibold contact-accent"
              style={{ color: "var(--gov-accent)" }}
            >
              <motion.span
                animate={{
                  filter: [
                    "drop-shadow(0 0 8px rgba(235,94,40,0.35))",
                    "drop-shadow(0 0 20px rgba(235,94,40,0.7))",
                    "drop-shadow(0 0 8px rgba(235,94,40,0.35))",
                  ],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block"
              >
                More Connected Banking.
              </motion.span>
            </span>
          </motion.h2>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.16,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[13px] sm:text-[13.5px] text-white/70 leading-relaxed max-w-[540px] mt-2.5"
          >
            Empower your branch teams with instant, grounded policy
            intelligence. Discover how Governix unifies regulatory circulars,
            eliminates compliance blind spots, and accelerates operational
            velocity.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="contact-actions mt-5 w-full sm:w-auto flex flex-nowrap sm:flex-wrap items-center justify-between sm:justify-start gap-2.5 sm:gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="relative rounded-lg overflow-hidden shrink-0"
            >
              <Button
                asChild
                className="contact-cta relative overflow-hidden !h-10 sm:!h-11 !px-3.5 sm:!px-6 !rounded-lg !bg-gov-accent hover:!bg-gov-accent/90 !text-white font-semibold text-[12px] sm:text-[13px] whitespace-nowrap shadow-[0_0_22px_rgba(235,94,40,0.4)] hover:shadow-[0_0_34px_rgba(235,94,40,0.65)] transition-all cursor-pointer"
              >
                <a
                  href="mailto:?subject=Governix%20Demo%20Request%20-%20Transform%20Your%20Banking%20Operations"
                  className="inline-flex items-center gap-2"
                >
                  <motion.span
                    animate={{ x: ["-140%", "240%"] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      repeatDelay: 2.8,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 pointer-events-none"
                  />
                  <Calendar className="size-3.5 relative z-10" />
                  <span className="relative z-10">Schedule a Demo</span>
                  <ArrowUpRight className="size-3.5 relative z-10" />
                </a>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ x: 4 }}
              transition={{ duration: 0.18 }}
            >
              <Link
                to="/platform"
                className="contact-secondary inline-flex items-center gap-1.5 text-white/80 hover:text-white font-medium text-[12px] sm:text-[13px] whitespace-nowrap transition-colors py-2 px-1 sm:px-3"
              >
                <span>Explore the platform</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Interactive Banking FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.85,
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="lg:col-span-5 w-full"
        >
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 sm:p-5 shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
            {/* FAQ Card Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-2 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gov-accent opacity-75" />
                  <span className="relative inline-flex rounded-full size-2 bg-gov-accent" />
                </span>
                <span className="text-[11px] font-mono tracking-wider text-white/80 uppercase">
                  Deployment & Architecture FAQ
                </span>
              </div>
              <span className="text-[9.5px] font-mono text-gov-accent bg-gov-accent/10 px-2 py-0.5 rounded border border-gov-accent/20 font-semibold">
                4 Answers
              </span>
            </div>

            {/* Accordion Questions List */}
            <div className="divide-y divide-white/[0.07]">
              {bankingFaqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.q} className="py-2.5 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between gap-3 text-left group cursor-pointer py-1"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={`text-[12.5px] sm:text-[13px] font-medium leading-snug transition-colors ${
                          isOpen
                            ? "text-gov-accent"
                            : "text-white/90 group-hover:text-white"
                        }`}
                      >
                        {faq.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className={`size-5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                          isOpen
                            ? "border-gov-accent/50 bg-gov-accent/15 text-gov-accent"
                            : "border-white/10 bg-white/5 text-white/50 group-hover:text-white group-hover:border-white/20"
                        }`}
                      >
                        <ChevronDown className="size-3" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.26,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pt-1.5 pb-1 text-[11.5px] sm:text-[12px] text-white/65 leading-relaxed pr-4">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSection;
