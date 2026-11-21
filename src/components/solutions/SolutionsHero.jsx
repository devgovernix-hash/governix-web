import { useEffect, useRef } from "react";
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

  // High-performance 3D Dot-Matrix Particle Sphere (Canvas)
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

      // Subtle rotation speed
      angleY += 0.0035;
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
        const alpha = Math.max(0.08, Math.min(0.85, normalZ * normalZ * 0.95));
        const dotSize = Math.max(0.6, scale * 1.55);

        // Dot color: predominantly crisp white with slight warm orange tint near front
        if (normalZ > 0.7 && i % 7 === 0) {
          ctx.fillStyle = `rgba(235, 94, 40, ${alpha * 0.9})`; // Governix Accent
        } else {
          ctx.fillStyle = `rgba(240, 240, 245, ${alpha})`;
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
    <section className="relative min-h-[calc(100vh-68px)] w-full overflow-hidden bg-[#07080a] text-white flex flex-col justify-between selection:bg-gov-accent selection:text-white">
      {/* Background Radial Light Accent Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.14),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Subtle Blueprint & Technical Measurement Marks on Right Side (As seen in Reference Image) */}
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 hidden xl:flex flex-col justify-between py-16 opacity-30 select-none"
        aria-hidden="true"
      >
        <div className="border-l border-white/20 h-full w-full relative">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute left-0 flex items-center gap-1.5"
              style={{ top: `${(i / 11) * 94}%` }}
            >
              <span className="w-2.5 h-px bg-white/40 block" />
              <span className="font-mono text-[9px] text-white/40">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Left Blueprint Line */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 hidden xl:block opacity-20 select-none"
        aria-hidden="true"
      >
        <div className="border-r border-white/20 h-full w-full relative">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute right-0 flex items-center"
              style={{ top: `${(i / 5) * 90}%` }}
            >
              <span className="w-2 h-px bg-white/40 block" />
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
          className="w-full h-full max-w-[1100px] max-h-[850px] opacity-90"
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
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] font-mono tracking-widest uppercase text-gov-accent backdrop-blur-md"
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
          }}
          className="mt-6 text-[36px] sm:text-[54px] md:text-[66px] lg:text-[76px] leading-[1.08] text-white max-w-[1120px]"
        >
          Solving Banking Challenges <br className="hidden sm:inline" />
          <span className="text-white">Through </span>
          <span className="text-gov-accent">Intelligent Technology.</span>
        </motion.h1>

        {/* Supporting Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-[15px] sm:text-[17px] md:text-[18px] text-gray-300/90 max-w-[760px] leading-relaxed font-light"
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
            className="group relative h-12 overflow-hidden rounded-xl bg-gov-accent hover:bg-gov-accent/90 px-7 text-[13.5px] font-semibold !text-white shadow-[0_0_30px_rgba(235,94,40,0.35)] transition-all hover:shadow-[0_0_40px_rgba(235,94,40,0.5)] cursor-pointer"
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
            className="group inline-flex h-12 items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 text-[13.5px] font-semibold !text-white backdrop-blur-md transition-all hover:border-white/35 cursor-pointer shadow-sm"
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
      </div>

      {/* ============================================================ */}
      {/* BOTTOM FEATURE RAIL (Exact layout from the reference image)   */}
      {/* ============================================================ */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.4 }}
        className="relative z-10 w-full border-t border-white/10 bg-black/40 backdrop-blur-md"
      >
        <div className="mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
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
                      className="text-[15px] font-semibold text-white tracking-tight"
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[12.5px] text-gray-400 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-gray-500">
                  <span>{item.subtitle}</span>
                  <span className="text-white/40 group-hover:text-gov-accent transition-colors">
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
