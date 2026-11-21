import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const HERO_PILLARS = [
  {
    title: "Banking Information",
    subtitle: "Unified Knowledge",
    description:
      "Consolidate fragmented circulars, credit manuals, and branch SOPs into a single semantic layer for instant, verified retrieval.",
  },
  {
    title: "Intelligent Documentation",
    subtitle: "Clause-Level Index",
    description:
      "Transform static 500-page banking policies into living, clause-indexed assets with automated amendment diffing and version governance.",
  },
  {
    title: "Regulatory Compliance",
    subtitle: "Zero Compliance Drift",
    description:
      "Continuously synchronize with central bank directives, track revisions automatically, and provide immutable audit trails for inspections.",
  },
  {
    title: "Operational Processes",
    subtitle: "Frontline Velocity",
    description:
      "Empower branch tellers, credit underwriters, and customer service teams with sub-second procedural guidance and exact clause citations.",
  },
];

export default function SolutionsHero() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  // High-performance 3D Dot-Matrix Particle Sphere with Opening Burst & Mouse Interaction
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    // Generate points on sphere using Fibonacci distribution
    const numPoints = 1450;
    const targetRadius = Math.min(width, height) * 0.42;
    const points = [];

    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = 0.1 * i * Math.PI * (3 - Math.sqrt(5));

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      points.push({
        origX: x,
        origY: y,
        origZ: z,
      });
    }

    // Interactive mouse tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0.2;
    let targetRotY = 0;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / width - 0.5;
      const y = (e.clientY - rect.top) / height - 0.5;
      targetRotY = x * 0.8;
      targetRotX = 0.2 - y * 0.6;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Dynamic Entrance Animation state: smoothly expand from 0 to targetRadius
    let currentRadius = 0;
    let currentOpacity = 0;
    let angleY = 0;
    let angleX = 0.2;
    let startTime = performance.now();

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      const elapsed = (now - startTime) / 1000; // seconds

      // Smooth opening burst expansion (easeOutCubic over 1.4s)
      const progress = Math.min(1, elapsed / 1.4);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      currentRadius = targetRadius * easeProgress;
      currentOpacity = Math.min(1, easeProgress * 1.15);

      const cx = width / 2;
      const cy = height / 2 - 15;
      const fov = 440;

      // Smooth rotation with mouse influence
      angleY += 0.0035 + (targetRotY - angleY) * 0.05;
      angleX += (targetRotX - angleX) * 0.05;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Render dots
      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        const origX = p.origX * currentRadius;
        const origY = p.origY * currentRadius;
        const origZ = p.origZ * currentRadius;

        // Rotate Y
        const x1 = origX * cosY - origZ * sinY;
        const z1 = origZ * cosY + origX * sinY;

        // Rotate X
        const y2 = origY * cosX - z1 * sinX;
        const z2 = z1 * cosX + origY * sinX;

        // 3D Perspective Projection
        const scale = fov / (fov + z2 + currentRadius);
        const projX = cx + x1 * scale;
        const projY = cy + y2 * scale;

        // Depth Cueing
        const normalZ = (z2 + currentRadius) / (2 * currentRadius || 1);
        const alpha = Math.max(
          0.05,
          Math.min(0.85, normalZ * normalZ * 0.95 * currentOpacity),
        );
        const dotSize = Math.max(0.65, scale * 1.55);

        // Highlight front dots with Governix accent coral
        if (normalZ > 0.68 && i % 6 === 0) {
          ctx.fillStyle = `rgba(235, 94, 40, ${alpha * 0.95})`;
        } else {
          ctx.fillStyle = `rgba(32, 38, 50, ${alpha * 0.72})`;
        }

        ctx.beginPath();
        ctx.arc(projX, projY, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100vh-68px)] w-full overflow-hidden bg-gov-background text-gov-text flex flex-col justify-between selection:bg-gov-soft selection:text-gov-text"
    >
      {/* Background Ambient Radial Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[740px] w-[740px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.12),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e4e9_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        aria-hidden="true"
      />

      {/* Blueprint & Technical Measurement Marks on Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 0.45, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 hidden xl:flex flex-col justify-between py-16 select-none"
        aria-hidden="true"
      >
        <div className="border-l border-gov-border/70 h-full w-full relative">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute left-0 flex items-center gap-1.5"
              style={{ top: `${(i / 11) * 94}%` }}
            >
              <span className="w-2.5 h-px bg-gov-border block" />
              <span className="font-mono text-[9px] text-gov-muted">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Left Blueprint Line */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 0.35, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 hidden xl:block select-none"
        aria-hidden="true"
      >
        <div className="border-r border-gov-border/70 h-full w-full relative">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute right-0 flex items-center"
              style={{ top: `${(i / 5) * 90}%` }}
            >
              <span className="w-2 h-px bg-gov-border block" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* ============================================================ */}
      {/* 3D PARTICLE SPHERE CANVAS (Behind content in the center)       */}
      {/* ============================================================ */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full max-w-[1100px] max-h-[850px]"
        />
      </div>

      {/* ============================================================ */}
      {/* CENTERED HERO CONTENT (Directly over the particle sphere)    */}
      {/* ============================================================ */}
      <div className="relative z-10 mx-auto w-[min(calc(100%_-_40px),1380px)] px-4 pt-16 sm:pt-24 pb-12 flex-1 flex flex-col items-center justify-center text-center">
        {/* Eyebrow Tag: Smooth Fade & Spring */}
        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-gov-border bg-gov-soft/60 px-4 py-1.5 text-[11px] font-mono tracking-widest uppercase text-gov-accent backdrop-blur-xs shadow-2xs"
        >
          <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
          <span>Intelligent Banking Solutions</span>
        </motion.div>

        {/* Main Headline with Masked Kinetic Line Reveals */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
              },
            },
          }}
          style={{
            fontFamily: "Sora, sans-serif",
            fontWeight: 500,
            letterSpacing: "-1.5px",
            color: "#17181a",
          }}
          className="mt-6 text-[36px] sm:text-[54px] md:text-[66px] lg:text-[76px] leading-[1.08] max-w-[1120px]"
        >
          <span className="block overflow-hidden py-0.5">
            <motion.span
              className="block"
              variants={{
                hidden: { y: "115%", opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              Solving Banking Challenges
            </motion.span>
          </span>

          <span className="block overflow-hidden py-0.5">
            <motion.span
              className="block"
              variants={{
                hidden: { y: "115%", opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              Through{" "}
              <span className="text-gov-accent inline-block">
                Intelligent Technology.
              </span>
            </motion.span>
          </span>
        </motion.h1>

        {/* Supporting Narrative with Smooth Reveal */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-6 text-[15px] sm:text-[17px] md:text-[18px] text-gov-secondary max-w-[760px] leading-relaxed font-normal"
        >
          Governix simplifies banking information, documentation, compliance,
          and operational processes. By unifying thousands of regulatory
          circulars, credit manuals, and branch SOPs into a single grounded
          intelligence system, we empower bankers to act decisively with
          verified clause citations and zero compliance drift.
        </motion.p>

        {/* CTAs with Bounce-Free Tactile Motion */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.42,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          {/* CTA 1: Explore Solutions */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              asChild
              className="group relative h-12 overflow-hidden rounded-xl bg-gov-accent hover:bg-gov-accent/90 px-7 text-[13.5px] font-semibold !text-white shadow-sm transition-all hover:shadow-md cursor-pointer"
            >
              <a
                href="#solutions-pillars"
                className="inline-flex items-center gap-2.5 !text-white"
                style={{ color: "#ffffff" }}
              >
                <span className="!text-white" style={{ color: "#ffffff" }}>
                  Explore Solutions
                </span>
                <ArrowRight
                  className="size-4 text-white transition-transform group-hover:translate-x-1"
                  style={{ color: "#ffffff" }}
                />
              </a>
            </Button>
          </motion.div>

          {/* CTA 2: Book a Demo */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/#contact"
              className="group inline-flex h-12 items-center gap-2.5 rounded-xl bg-gov-text hover:bg-black px-6 text-[13.5px] font-semibold !text-white transition-all hover:shadow-md cursor-pointer shadow-xs"
              style={{ color: "#ffffff" }}
            >
              <Calendar className="size-4 text-gov-accent" />
              <span className="!text-white" style={{ color: "#ffffff" }}>
                Book a Demo
              </span>
              <ArrowUpRight
                className="size-4 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: "#ffffff" }}
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* ============================================================ */}
      {/* BOTTOM FEATURE RAIL                                          */}
      {/* Pure section background color (no white color), smooth anim  */}
      {/* ============================================================ */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.55,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 w-full border-t border-gov-border/70 bg-gov-background"
      >
        <div className="mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-gov-border/70">
            {HERO_PILLARS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.62 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -2 }}
                className="lg:px-6 first:pl-0 last:pr-0 flex flex-col justify-between group transition-transform duration-200"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="size-1.5 rounded-full bg-gov-accent group-hover:scale-125 transition-transform" />
                    <h3
                      style={{ fontFamily: "Sora, sans-serif" }}
                      className="text-[15px] font-semibold text-gov-text tracking-tight"
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[12.5px] text-gov-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-gov-muted">
                  <span>{item.subtitle}</span>
                  <span className="text-gov-muted group-hover:text-gov-accent transition-colors">
                    0{idx + 1}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
