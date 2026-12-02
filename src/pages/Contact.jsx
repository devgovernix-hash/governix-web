import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
} from "lucide-react";

// 5 Core Institutional FAQs
const BANKING_FAQS = [
  {
    id: "deployment",
    q: "How fast can Governix be deployed in our banking environment?",
    a: "Core deployment typically completes within 48 to 72 hours. Governix supports on-premises air-gapped setups, private banking clouds, and hybrid sovereign architectures with full directory synchronization and zero downtime to branch operations.",
  },
  {
    id: "hallucination",
    q: "How does Governix ensure 100% zero-hallucination compliance?",
    a: "Every single answer is deterministically anchored to verified RBI Master Directions, circulars, and institutional SOPs. The platform enforces paragraph-level citations with cryptographic SHA-256 validation hashes, completely eliminating speculative answers.",
  },
  {
    id: "cbs-integration",
    q: "Does integration require code modifications to our Core Banking System (CBS)?",
    a: "No. Governix features plug-and-play, read-only connectors for Finacle 10/11, TCS BaNCS, Flexcube, and custom banking databases. Zero CBS code refactoring, schema alterations, or core system downtime are required.",
  },
  {
    id: "security-standards",
    q: "What security certifications and regulatory standards does Governix meet?",
    a: "Governix complies with the RBI Cyber Security Framework, Digital Personal Data Protection (DPDP) Act 2023, and FIPS 140-3 Hardware Security Module (HSM) standards. Data is protected with AES-256 at rest, TLS 1.3 in transit, and strict multi-tenant isolation.",
  },
  {
    id: "custom-poc",
    q: "Can we schedule a custom proof-of-concept (POC) using our bank's internal policies?",
    a: "Yes. Our regulatory engineering team conducts confidential, air-gapped POC evaluations. We can ingest your specific branch circulars, credit underwriting manuals, and internal SOPs in an isolated sandbox environment within 24 hours.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <main
      id="top"
      className="governix-site bg-[#fbfbfe] text-gov-text min-h-screen select-none"
    >
      {/* Subtle Ambient Radial Lighting */}
      <div
        className="pointer-events-none absolute top-20 right-1/4 h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.05),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-10 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,94,40,0.035),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* ================================================================ */}
      {/* MAIN SECTION: CONTACT HERO & 2-COLUMN (FAQ LEFT, FORM RIGHT)     */}
      {/* ================================================================ */}
      <section className="relative z-10 py-14 sm:py-18 lg:py-20 border-b border-gov-border/60">
        <div className="mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-10 sm:space-y-14">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center space-y-3.5">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.16] tracking-tight font-medium"
            >
              Let's Start a{" "}
              <span className="text-gov-accent font-medium">Conversation</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-[14.5px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-2xl mx-auto"
            >
              Have questions about our banking AI governance platform or ready
              to schedule a live demonstration? Reach out to our regulatory and
              technical team below.
            </motion.p>
          </div>

          {/* Main 2-Column Grid: FAQ (Left) & Form (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* ============================================================ */}
            {/* LEFT COLUMN: FAQ ACCORDION                                   */}
            {/* ============================================================ */}
            <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col space-y-5 text-left">
              {/* 5 FAQs Stacked Accordion */}
              <div className="space-y-3">
                {BANKING_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;

                  return (
                    <motion.div
                      key={faq.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: idx * 0.05 }}
                      className={`rounded-2xl border transition-all duration-300 text-left overflow-hidden ${
                        isOpen
                          ? "bg-white border-gov-accent/40 shadow-sm"
                          : "bg-white/80 hover:bg-white border-gov-border/80 hover:border-gov-accent/30"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer focus:outline-none"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-mono font-bold text-gov-accent shrink-0">
                            0{idx + 1}
                          </span>
                          <h3
                            style={{
                              fontFamily: "Sora, sans-serif",
                              fontWeight: 600,
                            }}
                            className={`text-[14.5px] sm:text-[15.5px] tracking-tight leading-snug transition-colors ${
                              isOpen ? "text-gov-accent" : "text-[#17181a]"
                            }`}
                          >
                            {faq.q}
                          </h3>
                        </div>

                        <div
                          className={`size-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen
                              ? "bg-gov-accent text-white rotate-180"
                              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                          }`}
                        >
                          <ChevronDown className="size-3.5" />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 text-[13px] sm:text-[13.5px] text-gov-secondary leading-relaxed font-normal border-t border-gray-100/80">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ============================================================ */}
            {/* RIGHT COLUMN: CONTACT FORM                                   */}
            {/* ============================================================ */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="rounded-3xl bg-white border border-gov-border/90 p-6 sm:p-8 shadow-[0_20px_50px_rgba(235,94,40,0.06)] text-left relative overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="py-12 flex flex-col items-center text-center space-y-4"
                    >
                      <div className="size-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border-2 border-emerald-200 shadow-md">
                        <CheckCircle2 className="size-9" />
                      </div>
                      <h3
                        style={{
                          fontFamily: "Sora, sans-serif",
                          fontWeight: 600,
                        }}
                        className="text-[24px] sm:text-[28px] text-[#17181a]"
                      >
                        Message Sent Successfully
                      </h3>
                      <p className="text-[14px] text-gray-500 max-w-md leading-relaxed">
                        Thank you,{" "}
                        <span className="font-semibold text-gray-800">
                          {formData.firstName || "there"}
                        </span>
                        . We have received your message. Our team will review
                        your inquiry and get back to you within 4 business
                        hours.
                      </p>

                      <div className="pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setIsSubmitted(false);
                            setFormData({
                              firstName: "",
                              lastName: "",
                              email: "",
                              phone: "",
                              message: "",
                            });
                          }}
                          className="px-6 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-[13px] font-semibold text-gray-700 transition-colors cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-4 sm:space-y-4.5"
                    >
                      <div className="border-b border-gray-100 pb-3">
                        <h3
                          style={{
                            fontFamily: "Sora, sans-serif",
                            fontWeight: 600,
                          }}
                          className="text-[20px] sm:text-[22px] text-[#17181a] tracking-tight"
                        >
                          Send Us a Message
                        </h3>
                        <p className="text-[13px] text-gray-400 mt-0.5 font-sans">
                          Fill out the details below and we will respond
                          promptly.
                        </p>
                      </div>

                      {/* Row 1: First Name & Last Name */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-[13px] font-medium text-gray-700 font-sans">
                            First Name{" "}
                            <span className="text-gov-accent">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="First name"
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                firstName: e.target.value,
                              })
                            }
                            className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50/40 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gov-accent focus:bg-white focus:ring-2 focus:ring-gov-accent/10 transition-all font-sans"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-[13px] font-medium text-gray-700 font-sans">
                            Last Name <span className="text-gov-accent">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Last name"
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lastName: e.target.value,
                              })
                            }
                            className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50/40 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gov-accent focus:bg-white focus:ring-2 focus:ring-gov-accent/10 transition-all font-sans"
                          />
                        </div>
                      </div>

                      {/* Row 2: Work Email & Phone Number */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-[13px] font-medium text-gray-700 font-sans">
                            Work Email{" "}
                            <span className="text-gov-accent">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="name@company.com"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50/40 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gov-accent focus:bg-white focus:ring-2 focus:ring-gov-accent/10 transition-all font-sans"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-[13px] font-medium text-gray-700 font-sans">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            className="w-full h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50/40 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gov-accent focus:bg-white focus:ring-2 focus:ring-gov-accent/10 transition-all font-sans"
                          />
                        </div>
                      </div>

                      {/* Row 3: Message Textarea */}
                      <div className="space-y-1.5">
                        <label className="block text-[13px] font-medium text-gray-700 font-sans">
                          Message <span className="text-gov-accent">*</span>
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Leave us a message..."
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          className="w-full p-3.5 rounded-xl border border-gray-200 bg-gray-50/40 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gov-accent focus:bg-white focus:ring-2 focus:ring-gov-accent/10 transition-all resize-none font-sans"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 rounded-xl bg-gov-accent hover:opacity-95 text-white font-medium text-[14px] flex items-center justify-center gap-2 shadow-lg shadow-gov-accent/25 hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-75 font-sans"
                        style={{ color: "#ffffff" }}
                      >
                        {isSubmitting ? (
                          <span>Sending Your Message...</span>
                        ) : (
                          <>
                            <span style={{ color: "#ffffff" }}>
                              Send Message
                            </span>
                            <ArrowRight className="size-4 text-white" />
                          </>
                        )}
                      </button>

                      <p className="text-[12px] text-center text-gray-400 font-sans">
                        Encrypted with 256-bit TLS · Strict enterprise privacy
                        policy.
                      </p>
                    </form>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
