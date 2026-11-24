import React from "react";
import { motion } from "motion/react";
import {
  Lock,
  Brain,
  ShieldCheck,
  LineChart,
  Cloud,
  FileText,
  RotateCw,
  Users,
} from "lucide-react";

const KEY_FEATURES = [
  {
    title: "Advanced Encryption",
    description: "Protecting your data in transit and at rest.",
    icon: Lock,
  },
  {
    title: "Secure AI Processing",
    description: "Responsible, secure and grounded AI responses.",
    icon: Brain,
  },
  {
    title: "Compliant by Design",
    description: "Aligned with industry regulations and standards.",
    icon: ShieldCheck,
  },
  {
    title: "Real-Time Monitoring",
    description: "Detect and prevent security threats instantly.",
    icon: LineChart,
  },
  {
    title: "Secure Infrastructure",
    description: "Enterprise-grade cloud security and resilience.",
    icon: Cloud,
  },
  {
    title: "Activity Audit Logs",
    description: "Complete traceability of all important actions.",
    icon: FileText,
  },
  {
    title: "Disaster Recovery",
    description: "Business continuity with reliable backup.",
    icon: RotateCw,
  },
  {
    title: "Access Control",
    description: "Granular permissions for secure access.",
    icon: Users,
  },
];

export default function KeySecurityFeatures() {
  return (
    <section
      id="security-features"
      className="relative w-full bg-[#0c0d10] text-white py-16 sm:py-20 lg:py-24 overflow-hidden border-t border-b border-white/[0.08] scroll-mt-20"
    >
      {/* Subtle Ambient Radial Lighting for Dark Theme */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(235,94,40,0.12),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[300px] bg-[radial-gradient(circle_at_bottom_right,rgba(235,94,40,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-0 w-[400px] h-[300px] bg-[radial-gradient(circle_at_center,rgba(255,122,69,0.05),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3.5 max-w-2xl mx-auto">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center px-4 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/30 text-gov-accent text-[11px] sm:text-[12px] font-mono font-medium tracking-wide shadow-xs">
            Key Security Features
          </div>

          {/* Heading */}
          <h2
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 600,
              letterSpacing: "-1.2px",
            }}
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold text-white tracking-tight leading-[1.2]"
          >
            Built for Trust. Designed for{" "}
            <span className="text-gov-accent font-semibold">Security.</span>
          </h2>
        </div>

        {/* 8 Features Grid: 4 Columns x 2 Rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {KEY_FEATURES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={{
                y: -3,
                borderColor: "rgba(235, 94, 40, 0.45)",
                backgroundColor: "#191a20",
              }}
              className="rounded-2xl bg-[#141519]/90 border border-white/[0.08] p-5 sm:p-6 flex items-start gap-4 text-left transition-all duration-200 shadow-sm select-none"
            >
              <div className="shrink-0 text-gov-accent mt-0.5">
                <item.icon
                  className="size-6 text-gov-accent"
                  strokeWidth={2.2}
                />
              </div>
              <div className="space-y-1.5">
                <h3
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                  className="text-[15.5px] sm:text-[16.5px] font-semibold text-white tracking-tight leading-snug"
                >
                  {item.title}
                </h3>
                <p className="text-[12.5px] sm:text-[13px] text-gray-400 leading-relaxed font-normal font-sans">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
