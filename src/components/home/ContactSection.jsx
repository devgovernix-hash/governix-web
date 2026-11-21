import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Command,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

function ContactSection() {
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

      <div className="contact-inner relative z-10">
        {/* 3. Signature Animated Orbital Banking Radar on Right */}
        <div className="contact-ornament" aria-hidden="true">
          {/* Outer Ring Smooth Rotation */}
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
            className="contact-ring contact-ring--outer"
          />

          {/* Middle Ring Counter-Rotation */}
          <motion.span
            animate={{ rotate: -360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="contact-ring contact-ring--middle"
          />

          {/* Inner Static Concentric Ring */}
          <span className="contact-ring contact-ring--inner" />

          {/* Central Command Core with Expanding Radar Ping Waves */}
          <span className="contact-core relative">
            <motion.span
              animate={{
                scale: [1, 1.6, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute -inset-1.5 rounded-full border border-gov-accent pointer-events-none"
            />
            <Command className="relative z-10 size-4 text-gov-accent" />
          </span>

          {/* Orbiting Banking Node 1: Policy File with Floating Motion */}
          <motion.span
            animate={{
              y: [-6, 6, -6],
              rotate: [-4, 4, -4],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="contact-node contact-node--one"
          >
            <FileText />
          </motion.span>

          {/* Orbiting Banking Node 2: Institution Building */}
          <motion.span
            animate={{
              y: [6, -6, 6],
              rotate: [4, -4, 4],
            }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="contact-node contact-node--two"
          >
            <Building2 />
          </motion.span>

          {/* Orbiting Banking Node 3: Intelligence Sparkles */}
          <motion.span
            animate={{
              scale: [1, 1.18, 1],
              opacity: [0.85, 1, 0.85],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="contact-node contact-node--three !text-gov-accent shadow-sm"
          >
            <Sparkles />
          </motion.span>
        </div>

        {/* 4. Centered Content Block with Kinetic Text Animations */}
        <div className="contact-copy !max-w-[780px] w-full">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.85,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[28px] sm:text-[36px] lg:text-[44px] font-medium tracking-tight leading-[1.2] mt-4"
          >
            <span
              className="block whitespace-nowrap !text-white"
              style={{ color: "#ffffff" }}
            >
              Move Towards Smarter,
            </span>
            <span
              className="block whitespace-nowrap mt-1 !text-gov-accent font-semibold contact-accent"
              style={{ color: "var(--gov-accent)" }}
            >
              <motion.span
                animate={{
                  filter: [
                    "drop-shadow(0 0 10px rgba(235,94,40,0.35))",
                    "drop-shadow(0 0 24px rgba(235,94,40,0.7))",
                    "drop-shadow(0 0 10px rgba(235,94,40,0.35))",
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

          {/* Supporting Copy with Smooth Fade & Glide */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: 0.45,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            Empower your branch teams with instant, grounded policy
            intelligence. Discover how Governix unifies regulatory circulars,
            eliminates compliance blind spots, and accelerates operational
            velocity.
          </motion.p>

          {/* Action CTAs with Shimmer Beam Flare */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: 0.52,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="contact-actions"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="relative rounded-lg overflow-hidden"
            >
              <Button
                asChild
                className="contact-cta relative overflow-hidden !h-11 !px-6 !rounded-lg !bg-gov-accent hover:!bg-gov-accent/90 !text-white font-semibold text-[13px] shadow-[0_0_22px_rgba(235,94,40,0.4)] hover:shadow-[0_0_34px_rgba(235,94,40,0.65)] transition-all cursor-pointer"
              >
                <a
                  href="mailto:?subject=Governix%20Demo%20Request%20-%20Transform%20Your%20Banking%20Operations"
                  className="inline-flex items-center gap-2"
                >
                  {/* Subtle Light Flare Sweep across CTA button */}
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

            <motion.a
              whileHover={{ x: 4 }}
              transition={{ duration: 0.18 }}
              className="contact-secondary inline-flex items-center gap-1.5 text-white/80 hover:text-white font-medium text-[13px] transition-colors py-2 px-3"
              href="#platform"
            >
              <span>Explore the platform</span>
              <ArrowRight className="size-3.5" />
            </motion.a>
          </motion.div>

          {/* Single-Line Institutional Trust Proof Points with Floating Micro-Interactions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] text-white/60 font-medium"
          >
            <motion.span
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-1.5 hover:text-white/85 transition-colors cursor-default"
            >
              <CheckCircle2 className="size-3.5 text-emerald-400" />
              <span>100% Zero-Hallucination Grounding</span>
            </motion.span>
            <span className="text-white/20 hidden sm:inline">·</span>
            <motion.span
              animate={{ y: [0, 2, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-1.5 hover:text-white/85 transition-colors cursor-default"
            >
              <ShieldCheck className="size-3.5 text-gov-accent" />
              <span>RBI Cyber & DPDP Compliant</span>
            </motion.span>
            <span className="text-white/20 hidden sm:inline">·</span>
            <motion.span
              animate={{ y: [0, -2, 0] }}
              transition={{
                duration: 3.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-1.5 hover:text-white/85 transition-colors cursor-default"
            >
              <Sparkles className="size-3.5 text-amber-400" />
              <span>Under 48-Hour Core Deployment</span>
            </motion.span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
