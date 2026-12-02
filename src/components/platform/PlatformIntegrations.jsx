import { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  FileText,
  HelpCircle,
  Landmark,
  Network,
  Search,
} from "lucide-react";

const OPERATIONS_CARDS = [
  {
    category: "KNOWLEDGE",
    title: "Banking policy management",
    description:
      "Keep policies in a clear, organized place, ready for the people who need them.",
    icon: BookOpen,
  },
  {
    category: "ORGANIZATION",
    title: "Branch operations",
    description:
      "Connect branches, managers, and headquarters in one visible hierarchy.",
    icon: Building2,
  },
  {
    category: "EMPLOYEE ACCESS",
    title: "Employee knowledge access",
    description:
      "Give your people a more natural way to find trusted internal information.",
    icon: HelpCircle,
  },
  {
    category: "GOVERNANCE",
    title: "Document governance",
    description:
      "Make versions, ownership, approvals, and access easier to keep track of.",
    icon: FileText,
  },
  {
    category: "OPERATIONS",
    title: "Operational standardization",
    description:
      "Bring teams onto the same structured, current institutional guidance.",
    icon: Network,
  },
  {
    category: "DISCOVERY",
    title: "Institutional knowledge discovery",
    description:
      "Find a meaningful answer across your organization's authorized documents.",
    icon: Search,
  },
];

const HEADLINE_LINE1 = ["Designed", "around"];
const HEADLINE_LINE2 = ["real", "banking", "operations."];

function PlatformIntegrations() {
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  const goToSlide = (index) => {
    const clamped = (index + OPERATIONS_CARDS.length) % OPERATIONS_CARDS.length;
    setActiveSlide(clamped);
    const el = carouselRef.current;
    if (el) {
      el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || !el.clientWidth) return;
    const nextIndex = Math.round(el.scrollLeft / el.clientWidth);
    if (
      nextIndex !== activeSlide &&
      nextIndex >= 0 &&
      nextIndex < OPERATIONS_CARDS.length
    ) {
      setActiveSlide(nextIndex);
    }
  };

  return (
    <section
      id="integrations"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24 border-t border-gov-border/60 scroll-mt-20"
    >
      <div className="relative mx-auto w-[min(calc(100%_-_40px),1340px)] px-2 sm:px-4">
        {/* ============================================================ */}
        {/* SECTION HEADER: Left Title, Right Description                */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-end justify-between pb-12 sm:pb-16">
          {/* Left Column: Eyebrow + Title */}
          <div className="lg:col-span-7 text-left">
            {/* Animated Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase mb-3.5"
            >
              <span className="size-1.5 rounded-full bg-gov-accent" />
              <span>MADE FOR THE WAY BANKS WORK</span>
            </motion.div>

            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[32px] sm:text-[42px] lg:text-[48px] leading-[40px] sm:leading-[52px] lg:leading-[56px]"
            >
              {/* Line 1: "Designed around" */}
              <span className="block overflow-hidden py-0.5">
                {HEADLINE_LINE1.map((word, idx) => (
                  <motion.span
                    key={idx}
                    custom={idx}
                    variants={{
                      hidden: { opacity: 0, y: 35, filter: "blur(4px)" },
                      visible: (i) => ({
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 0.65,
                          delay: i * 0.08,
                          ease: [0.215, 0.61, 0.355, 1],
                        },
                      }),
                    }}
                    className="inline-block mr-2.5 sm:mr-3.5"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>

              {/* Line 2: "real banking operations." */}
              <span className="block overflow-hidden py-0.5 text-gov-accent">
                {HEADLINE_LINE2.map((word, idx) => (
                  <motion.span
                    key={idx}
                    custom={idx + HEADLINE_LINE1.length}
                    variants={{
                      hidden: { opacity: 0, y: 35, filter: "blur(4px)" },
                      visible: (i) => ({
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 0.65,
                          delay: i * 0.08,
                          ease: [0.215, 0.61, 0.355, 1],
                        },
                      }),
                    }}
                    className="inline-block mr-2.5 sm:mr-3.5"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </motion.h2>
          </div>

          {/* Right Column: Description + Badge */}
          <div className="lg:col-span-5 lg:justify-self-end text-left flex flex-col items-start gap-4 lg:pb-1.5">
            <motion.p
              initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.65,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-sans text-[15px] sm:text-[16px] leading-[1.7] text-[#4b5563] max-w-[480px] font-normal"
            >
              From head office to department teams, bring important day-to-day
              knowledge and organizational context together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: 0.32,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-flex items-center gap-2.5 rounded-full border border-gov-border/80 bg-gov-background/60 px-3.5 py-1.5 text-[12px] text-gov-secondary shadow-2xs"
            >
              <span className="flex size-5 items-center justify-center rounded-full bg-gov-accent text-white shrink-0 shadow-2xs">
                <Landmark className="size-3" />
              </span>
              <span>
                <strong className="font-semibold text-gov-text">
                  Institutional knowledge,
                </strong>{" "}
                not generic workflows.
              </span>
            </motion.div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MOBILE CAROUSEL (< md)                                       */}
        {/* ============================================================ */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth border border-gov-border/70 rounded-2xl bg-white"
            role="region"
            aria-label="Banking operations capabilities carousel"
          >
            {OPERATIONS_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="w-full shrink-0 snap-center p-6 text-left flex flex-col justify-between min-h-[215px] relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-gov-accent/25 bg-[#fff8f5] text-gov-accent">
                      <Icon className="size-4.5" />
                    </span>
                    <ArrowUpRight className="size-4 text-neutral-400" />
                  </div>

                  <div>
                    <span className="font-mono text-[10.5px] font-bold tracking-[1.5px] text-neutral-400 uppercase block mb-1.5">
                      {card.category}
                    </span>
                    <h3
                      style={{ fontFamily: "Sora, sans-serif" }}
                      className="text-[17px] font-medium text-gov-text tracking-tight"
                    >
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-gov-secondary leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Carousel Controls */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => goToSlide(activeSlide - 1)}
              aria-label="Previous card"
              className="grid size-9 place-items-center rounded-full border border-gov-border bg-white text-gov-text hover:border-gov-accent hover:text-gov-accent transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {OPERATIONS_CARDS.map((card, idx) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to ${card.title}`}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeSlide
                      ? "w-6 bg-gov-accent"
                      : "w-1.5 bg-gov-border"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeSlide + 1)}
              aria-label="Next card"
              className="grid size-9 place-items-center rounded-full border border-gov-border bg-white text-gov-text hover:border-gov-accent hover:text-gov-accent transition-colors cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 6-CARD GRID (Tablet & Laptop: >= md, unchanged)              */}
        {/* ============================================================ */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gov-border/70">
          {OPERATIONS_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.15 + idx * 0.08,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                whileHover={{
                  y: -5,
                  backgroundColor: "#fffcfb",
                  transition: { duration: 0.22, ease: "easeOut" },
                }}
                className="group relative border-r border-b border-gov-border/70 p-7 sm:p-9 text-left flex flex-col justify-between transition-colors duration-200 cursor-pointer min-h-[220px] overflow-hidden"
              >
                {/* Gentle Ambient Corner Glow on Hover */}
                <div
                  className="pointer-events-none absolute -top-16 -right-16 size-40 bg-gov-accent/6 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                {/* Top Row: Icon Container with Motion Micro-Interaction + Arrow */}
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <motion.span
                    whileHover={{ scale: 1.12, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="flex size-10 items-center justify-center rounded-xl border border-gov-accent/25 bg-[#fff8f5] text-gov-accent transition-all duration-200 group-hover:border-gov-accent/50 group-hover:bg-[#fff2ec] group-hover:shadow-xs"
                  >
                    <Icon className="size-4.5 transition-transform duration-200 group-hover:scale-105" />
                  </motion.span>

                  <ArrowUpRight className="size-4 text-neutral-400 transition-all duration-200 group-hover:text-gov-accent group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                {/* Text Content */}
                <div className="relative z-10">
                  <span className="font-mono text-[10.5px] font-bold tracking-[1.5px] text-neutral-400 uppercase block mb-1.5 transition-colors duration-200 group-hover:text-gov-accent/80">
                    {card.category}
                  </span>

                  <h3
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="text-[17px] sm:text-[18px] font-medium text-gov-text tracking-tight transition-colors duration-200 group-hover:text-gov-accent"
                  >
                    {card.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] text-gov-secondary leading-relaxed transition-colors duration-200 group-hover:text-neutral-700">
                    {card.description}
                  </p>
                </div>

                {/* Animated Bottom Accent Line on Hover */}
                <span
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gov-accent origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PlatformIntegrations;
