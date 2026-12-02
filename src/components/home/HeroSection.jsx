import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Command,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import ProductWindow from "@/components/home/ProductWindow";
import { documents } from "@/utils/homeData";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

function HeroSection() {
  const containerRef = useRef(null);

  // Scroll-linked animation matching Morphy AI: as you scroll into the hero, the chat UI tilts and rolls up smoothly
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  });

  // 3D Perspective Tilt & Scale transformation on scroll
  const rotateX = useTransform(smoothProgress, [0, 1], [18, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.91, 1]);
  const y = useTransform(smoothProgress, [0, 1], [50, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.4], [0.75, 1]);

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
              className="mx-auto !max-w-[920px] text-center text-[clamp(30px,8.5vw,38px)] sm:text-[46px] lg:text-[54px] leading-[1.16] tracking-tight font-medium"
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
                maxWidth: "920px",
              }}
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
              <Link
                to="/platform"
                className="primary-cta group inline-flex items-center gap-2 !bg-gov-accent hover:!bg-[#d94e18] !text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
              >
                Explore Platform{" "}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link className="secondary-cta" to="/contact">
                Book a demo <ArrowUpRight />
              </Link>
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

          {/* Morphy AI 3D Scroll Perspective Container */}
          <div
            ref={containerRef}
            className="hero-art relative"
            style={{
              perspective: "1200px",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="hero-ambient-mark hero-ambient-mark--one" />
            <div className="hero-ambient-mark hero-ambient-mark--two" />

            {/* Ambient Lighting Glow */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[88%] rounded-full blur-[100px] opacity-25"
              style={{
                background:
                  "radial-gradient(ellipse at center, var(--gov-accent, #ff6636) 0%, rgba(255,102,54,0.15) 50%, transparent 75%)",
              }}
            />

            <motion.div
              style={{
                rotateX,
                scale,
                y,
                opacity,
                transformStyle: "preserve-3d",
                transformOrigin: "center top",
              }}
              className="relative w-full"
            >
              <ProductWindow />
            </motion.div>
          </div>
        </div>
        <motion.div
          className="hero-bottomline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        ></motion.div>
      </section>
    </>
  );
}

export default HeroSection;
