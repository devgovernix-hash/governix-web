import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  KeyRound,
  LockKeyhole,
  FileCheck2,
  FileClock,
  CheckCircle2,
} from "lucide-react";
import documentImg from "@/assets/solution/document.jpg";

// The 5 clean Enterprise Security items requested by the user
const SECURITY_ITEMS = [
  {
    id: "data-isolation",
    title: "Organization-level data isolation",
    icon: ShieldCheck,
    statNumber: "100%",
    statLabel: "Data Isolation",
    statSubtext: "Cryptographically air-gapped",
  },
  {
    id: "controlled-permissions",
    title: "Controlled document permissions",
    icon: KeyRound,
    statNumber: "RBAC",
    statLabel: "Controlled Permissions",
    statSubtext: "Role-gated clearance levels",
  },
  {
    id: "secure-access",
    title: "Secure information access",
    icon: LockKeyhole,
    statNumber: "Zero-Trust",
    statLabel: "Secure Access",
    statSubtext: "Pre-retrieval policy gates",
  },
  {
    id: "protected-documents",
    title: "Protected banking documents",
    icon: FileCheck2,
    statNumber: "AES-256",
    statLabel: "Protected Documents",
    statSubtext: "FIPS 140-2 HSM validated",
  },
  {
    id: "activity-tracking",
    title: "Access activity tracking",
    icon: FileClock,
    statNumber: "SHA-256",
    statLabel: "Activity Tracking",
    statSubtext: "Immutable audit trails",
  },
];

export default function EnterpriseSecuritySection() {
  const [activeItem, setActiveItem] = useState(0);
  const current = SECURITY_ITEMS[activeItem];

  return (
    <section
      id="enterprise-security"
      className="relative py-14 lg:py-18 bg-[#0c0d12] text-white overflow-hidden border-t border-white/10"
    >
      {/* Ambient background subtle lighting */}
      <div className="absolute top-1/3 -left-24 w-[500px] h-[500px] bg-gov-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ==============================================================
              LEFT COLUMN: Clean Typography & 5 Security Items (No bottom button)
              ============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5 text-left"
          >
            {/* Headline & Description */}
            <div className="space-y-2">
              <h2 className="text-[clamp(26px,3.2vw,38px)] font-semibold text-white tracking-tight font-sans leading-tight">
                Bank-Grade Security &amp;{" "}
                <span className="text-gov-accent">Data Protection</span>
              </h2>
              <p className="text-[13.5px] sm:text-[14px] text-white/60 leading-relaxed font-normal max-w-[540px]">
                Cryptographic isolation, role-based permissions, and immutable
                audit trails built for strict institutional compliance.
              </p>
            </div>

            {/* 5 Clean Security Points */}
            <div className="space-y-2.5 pt-1">
              {SECURITY_ITEMS.map((item, idx) => {
                const IconComponent = item.icon;
                const isSelected = activeItem === idx;

                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveItem(idx)}
                    className={`cursor-pointer rounded-xl p-3 sm:p-3.5 transition-all duration-200 border text-left flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-white/[0.08] border-gov-accent ring-1 ring-gov-accent/30 shadow-xs"
                        : "bg-white/[0.03] hover:bg-white/[0.06] border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`size-8 rounded-lg shrink-0 flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-gov-accent text-white shadow-sm"
                            : "bg-white/10 text-white/70 border border-white/15"
                        }`}
                      >
                        <IconComponent className="size-4" />
                      </div>

                      <div
                        className={`text-[14px] sm:text-[14.5px] font-medium tracking-tight transition-colors truncate ${
                          isSelected
                            ? "text-gov-accent font-semibold"
                            : "text-white/90"
                        }`}
                      >
                        {item.title}
                      </div>
                    </div>

                    <CheckCircle2
                      className={`size-4 shrink-0 transition-colors ${
                        isSelected ? "text-gov-accent" : "text-white/20"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ==============================================================
              RIGHT COLUMN: Image with Overlapping Floating White Stat Box
              Modeled directly after reference image
              ============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            {/* Image Canvas with Rounded Corners */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 select-none bg-white/[0.02] h-[360px] sm:h-[420px]">
              {/* Documentation Image */}
              <img
                src={documentImg}
                alt="Enterprise Security Documentation"
                className="w-full h-full object-cover object-center"
              />

              {/* Vignette Overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />

              {/* Floating White Stat Box - Modeled after 98% Customer satisfaction box */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.95, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute bottom-5 left-5 z-20 bg-white text-gov-text p-4 sm:p-5 rounded-2xl shadow-2xl border border-white/40 max-w-[200px] text-left space-y-1"
                >
                  <div className="text-[32px] font-bold font-sans tracking-tight text-gov-text leading-none">
                    {current.statNumber}
                  </div>
                  <div className="text-[13px] font-semibold text-gov-text leading-tight">
                    {current.statLabel}
                  </div>
                  <div className="text-[10.5px] text-gov-secondary leading-snug">
                    {current.statSubtext}
                  </div>
                  <div className="pt-1 flex items-center gap-1.5 text-[9.5px] font-mono font-semibold text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Verified Compliant</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
