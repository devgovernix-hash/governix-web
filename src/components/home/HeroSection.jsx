import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Command,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductWindow from "@/components/home/ProductWindow";
import { documents } from "@/utils/homeData";
import { motion } from "motion/react";

function HeroSection() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <motion.span
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span className="hero-eyebrow-mark">
                <Command />
              </span>{" "}
              BANKING KNOWLEDGE, CONNECTED
            </motion.span>
            <motion.h1
              className="mx-auto !max-w-[920px] text-center !text-[clamp(32px,4.5vw,52px)] !leading-[1.18] tracking-tight"
              style={{ maxWidth: "920px" }}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="block whitespace-nowrap mobile:whitespace-normal">
                Banking operations,
              </span>
              <span className="block whitespace-nowrap mobile:whitespace-normal">
                connected with{" "}
                <span
                  className="text-gov-accent"
                  style={{ color: "var(--gov-accent, #ff6636)" }}
                >
                  intelligence.
                </span>
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: "easeOut" }}
            >
              Governix connects banking organizations, institutional documents
              and AI-powered knowledge discovery in one structured platform.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: "easeOut" }}
            >
              <Button asChild className="primary-cta">
                <a href="#platform">
                  Explore Governix <ArrowRight />
                </a>
              </Button>
              <a className="secondary-cta" href="#contact">
                Book a demo <ArrowUpRight />
              </a>
            </motion.div>
            <motion.div
              className="hero-assurance"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            >
              <span>
                <ShieldCheck /> Built for institutional governance
              </span>
              <i /> <span>Every answer, grounded in a source</span>
            </motion.div>
          </div>
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-ambient-mark hero-ambient-mark--one" />
            <div className="hero-ambient-mark hero-ambient-mark--two" />
            <ProductWindow />
            <motion.div
              className="hero-floating-note"
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -7, 0],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.55 },
                scale: { duration: 0.5, delay: 0.55 },
                y: {
                  duration: 3.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.75,
                },
              }}
            >
              <span className="floating-note-icon">
                <FileCheck2 />
              </span>
              <span>
                <b>Source verified</b>
                <small>Approved · Version 3.2</small>
              </span>
              <CircleCheck />
            </motion.div>
          </motion.div>
        </div>
        <motion.div
          className="hero-bottomline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <span>ONE CONNECTED KNOWLEDGE PLATFORM</span>
          <span>
            ORGANIZATIONS <i /> DOCUMENTS <i /> INTELLIGENCE <i /> ACCESS
          </span>
        </motion.div>
      </section>
    </>
  );
}

export default HeroSection;
