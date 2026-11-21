import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Calendar } from "lucide-react";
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

  // High-performance 3D Dot-Matrix Particle Sphere adapted for Governix light theme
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

    // Generate points on sphere using Fibonacci spiral distribution
    const numPoints = 1400;
    const radius = Math.min(width, height) * 0.42;
    const points = [];

    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2; // -1 to 1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = 0.1 * i * Math.PI * (3 - Math.sqrt(5)); // Golden angle increment

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      points.push({
        origX: x * radius,
        origY: y * radius,
        origZ: z * radius,
      });
    }

    let angleY = 0;
    let angleX = 0.22;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 - 20;
      const fov = 440;

      // Gentle rotation speed
      angleY += 0.0032;
      angleX = 0.18 + Math.sin(angleY * 0.5) * 0.05;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Render dots with depth sorting / opacity
      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        // Rotate around Y axis
        const x1 = p.origX * cosY - p.origZ * sinY;
        const z1 = p.origZ * cosY + p.origX * sinY;

        // Rotate around X axis
        const y2 = p.origY * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.origY * sinX;

        // Perspective projection
        const scale = fov / (fov + z2 + radius);
        const projX = cx + x1 * scale;
        const projY = cy + y2 * scale;

        // Depth cue: alpha and size based on Z
        const normalZ = (z2 + radius) / (2 * radius); // 0 to 1
        const alpha = Math.max(0.06, Math.min(0.85, normalZ * normalZ * 0.95));
        const dotSize = Math.max(0.65, scale * 1.55);

        // Dot color: Charcoal & Gov-Accent on light theme
        if (normalZ > 0.65 && i % 6 === 0) {
          ctx.fillStyle = `rgba(235, 94, 40, ${alpha * 0.95})`; // Governix Accent Coral
        } else {
          ctx.fillStyle = `rgba(32, 38, 50, ${alpha * 0.72})`; // Deep Slate/Charcoal
        }

        ctx.beginPath();
        ctx.arc(projX, projY, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-68px)] w-full overflow-hidden bg-gov-background text-gov-text flex flex-col justify-between selection:bg-gov-soft selection:text-gov-text">
      {/* Background Ambient Radial Glow & Subtle Dot Pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e4e9_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.11),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.7),transparent_60%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Blueprint & Technical Measurement Marks on Right Side */}
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 hidden xl:flex flex-col justify-between py-16 opacity-45 select-none"
        aria-hidden="true"
      >
        <div className="border-l border-gov-border h-full w-full relative">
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
      </div>

      {/* Left Blueprint Line */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 hidden xl:block opacity-35 select-none"
        aria-hidden="true"
      >
        <div className="border-r border-gov-border h-full w-full relative">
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
      </div>

      {/* ============================================================ */}
      {/* 3D PARTICLE SPHERE CANVAS (Behind content in the center)       */}
      {/* ============================================================ */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full max-w-[1100px] max-h-[850px] opacity-85"
        />
      </div>

      {/* ============================================================ */}
      {/* CENTERED HERO CONTENT (Directly over the particle sphere)    */}
      {/* ============================================================ */}
      <div className="relative z-10 mx-auto w-[min(calc(100%_-_40px),1380px)] px-4 pt-16 sm:pt-24 pb-12 flex-1 flex flex-col items-center justify-center text-center">
        {/* Eyebrow Tag */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-gov-border bg-gov-soft/60 px-4 py-1.5 text-[11px] font-mono tracking-widest uppercase text-gov-accent backdrop-blur-sm"
        >
          <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
          <span>Intelligent Banking Solutions</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "Sora, sans-serif",
            fontWeight: 500,
            letterSpacing: "-1.5px",
            color: "#17181a",
          }}
          className="mt-6 text-[36px] sm:text-[54px] md:text-[66px] lg:text-[76px] leading-[1.08] max-w-[1120px]"
        >
          Solving Banking Challenges <br className="hidden sm:inline" />
          <span>Through </span>
          <span className="text-gov-accent">Intelligent Technology.</span>
        </motion.h1>

        {/* Supporting Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-[15px] sm:text-[17px] md:text-[18px] text-gov-secondary max-w-[760px] leading-relaxed font-normal"
        >
          Governix simplifies banking information, documentation, compliance,
          and operational processes. By unifying thousands of regulatory
          circulars, credit manuals, and branch SOPs into a single grounded
          intelligence system, we empower bankers to act decisively with
          verified clause citations and zero compliance drift.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          {/* CTA 1: Explore Solutions */}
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

          {/* CTA 2: Book a Demo */}
          <Link
            to="/#contact"
            className="group inline-flex h-12 items-center gap-2.5 rounded-xl border border-gov-border bg-gov-surface hover:bg-gov-background px-6 text-[13.5px] font-semibold text-gov-text transition-all hover:border-gov-text/30 cursor-pointer shadow-xs"
          >
            <Calendar className="size-4 text-gov-accent" />
            <span>Book a Demo</span>
            <ArrowUpRight className="size-4 text-gov-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gov-text" />
          </Link>
        </motion.div>
      </div>

      {/* ============================================================ */}
      {/* BOTTOM FEATURE RAIL (Theme color version of reference layout) */}
      {/* ============================================================ */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.4 }}
        className="relative z-10 w-full border-t border-gov-border  backdrop-blur-md shadow-xs"
      >
        <div className="mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-gov-border">
            {HERO_PILLARS.map((item, idx) => (
              <div
                key={idx}
                className="lg:px-6 first:pl-0 last:pr-0 flex flex-col justify-between group"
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
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
