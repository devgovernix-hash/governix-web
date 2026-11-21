import { motion } from "motion/react";
import {
  Building2,
  Calendar,
  FolderClosed,
  KeyRound,
  Rocket,
} from "lucide-react";

const STEPS = [
  {
    week: "WEEK 1",
    title: "Map your structure",
    description: "Set up your bank, branches, departments and roles.",
    icon: Building2,
    isFinal: false,
  },
  {
    week: "WEEK 2",
    title: "Bring in documents",
    description: "Upload policies and procedures, then route them for approval.",
    icon: FolderClosed,
    isFinal: false,
  },
  {
    week: "WEEK 3",
    title: "Assign access",
    description: "Connect each role to the knowledge it should see.",
    icon: KeyRound,
    isFinal: false,
  },
  {
    week: "WEEK 4",
    title: "Go live",
    description: "Teams start asking questions and getting cited answers.",
    icon: Rocket,
    isFinal: true,
  },
];

export default function PlatformGettingStarted() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-gov-border/60">
      <div className="relative mx-auto w-[min(calc(100%_-_40px),1340px)] px-2 sm:px-4">
        
        {/* ============================================================== */}
        {/* SECTION HEADER: Centered Title & Animated Eyebrow              */}
        {/* ============================================================== */}
        <div className="mx-auto max-w-[760px] text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-[#eb5e28] uppercase"
          >
            <motion.span
              animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              className="size-1.5 rounded-full bg-[#eb5e28] shadow-[0_0_8px_#eb5e28]"
            />
            <span>GETTING STARTED</span>
          </motion.div>

          {/* Masked Slide-up Headline */}
          <div className="mt-4 overflow-hidden">
            <motion.h2
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "Sora, sans-serif",
                letterSpacing: "-1.3px",
                color: "#17181a",
              }}
              className="text-[32px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.14]"
            >
              Live in four weeks, not four quarters.
            </motion.h2>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 4-WEEK PROGRESS TIMELINE                                       */}
        {/* ============================================================== */}
        <div className="relative mt-16 lg:mt-24">
          
          {/* Connecting Track Line (Desktop Horizontal) */}
          <div className="hidden lg:block absolute top-[28px] left-[12%] right-[12%] h-[1.5px] bg-[#e5e7eb] z-0">
            {/* Active colored segment connecting Week 3 to Week 4 */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "33%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 h-full bg-[#eb5e28]"
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.week}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: 0.15 + idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative z-10 flex flex-col items-center text-center group"
                >
                  {/* Step Node Circle */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 350, damping: 20 }}
                    className={`flex size-14 items-center justify-center rounded-full transition-all duration-300 shadow-xs ${
                      step.isFinal
                        ? "bg-[#eb5e28] text-white shadow-[0_0_20px_rgba(235,94,40,0.35)] ring-4 ring-[#eb5e28]/20"
                        : "bg-white text-[#17181a] border border-[#e5e7eb] group-hover:border-[#eb5e28]/60 group-hover:text-[#eb5e28]"
                    }`}
                  >
                    <Icon className="size-5" />
                  </motion.div>

                  {/* Week Tag */}
                  <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] font-mono font-bold tracking-wider text-[#eb5e28] uppercase">
                    <Calendar className="size-3 text-[#eb5e28]" />
                    <span>{step.week}</span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="mt-2 text-[17px] font-semibold text-[#17181a]"
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 max-w-[240px] text-[13.5px] leading-relaxed text-[#6b7280]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
