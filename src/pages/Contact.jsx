import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Database,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Lock,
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
      {/* TOP SECTION: CONTACT HERO & 2-COLUMN CONTACT FORM                */}
      {/* ================================================================ */}
      <section className="relative z-10 py-16 sm:py-20 lg:py-24 border-b border-gov-border/60">
        <div className="mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-12 sm:space-y-16">
          {/* Section Header */}
          <div className="max-w-3xl text-left space-y-3.5">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase"
            >
              <span className="size-1.5 rounded-full bg-gov-accent animate-pulse" />
              <span>GET IN TOUCH</span>
            </motion.div>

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
              <span className="text-gov-accent font-medium">
                Conversation
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-[14.5px] sm:text-[16px] text-gov-secondary leading-relaxed font-normal max-w-2xl"
            >
              Have questions about our banking AI governance platform or ready
              to schedule a live demonstration? Reach out to our regulatory and
              technical team below.
            </motion.p>
          </div>

          {/* Main 2-Column Grid: Contact Details (Left) & Form (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* ============================================================ */}
            {/* LEFT COLUMN: DIRECT CHANNELS & INSTITUTIONAL LIAISON         */}
            {/* ============================================================ */}
            <div className="lg:col-span-5 flex flex-col space-y-6 text-left">
              {/* Card 1: Visit Our Office */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="p-5 rounded-2xl bg-white border border-gov-border/80 shadow-xs flex items-start gap-4"
              >
                <div className="size-10 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center shrink-0 border border-gov-accent/20">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <h4
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[15px] text-[#17181a]"
                  >
                    Visit Our Office
                  </h4>
                  <p className="text-[13px] text-gray-500 leading-relaxed mt-1 font-normal">
                    Bandra-Kurla Complex (BKC), G Block,
                    <br />
                    Mumbai, Maharashtra 400051, India
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Email Us */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="p-5 rounded-2xl bg-white border border-gov-border/80 shadow-xs flex items-start gap-4"
              >
                <div className="size-10 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center shrink-0 border border-gov-accent/20">
                  <Mail className="size-5" />
                </div>
                <div>
                  <h4
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[15px] text-[#17181a]"
                  >
                    Email Us Directly
                  </h4>
                  <p className="text-[13px] text-gray-500 mt-1 font-normal">
                    General Inquiries:{" "}
                    <a
                      href="mailto:contact@governix.ai"
                      className="text-gov-accent font-mono font-medium hover:underline"
                    >
                      contact@governix.ai
                    </a>
                  </p>
                  <p className="text-[13px] text-gray-500 font-normal">
                    Regulatory Solutions:{" "}
                    <a
                      href="mailto:solutions@governix.ai"
                      className="text-gov-accent font-mono font-medium hover:underline"
                    >
                      solutions@governix.ai
                    </a>
                  </p>
                </div>
              </motion.div>

              {/* Card 3: Call Us */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="p-5 rounded-2xl bg-white border border-gov-border/80 shadow-xs flex items-start gap-4"
              >
                <div className="size-10 rounded-xl bg-orange-50 text-gov-accent flex items-center justify-center shrink-0 border border-gov-accent/20">
                  <Phone className="size-5" />
                </div>
                <div>
                  <h4
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600 }}
                    className="text-[15px] text-[#17181a]"
                  >
                    Call Our Team
                  </h4>
                  <p className="text-[13px] font-mono text-gray-800 font-semibold mt-1">
                    +91 (022) 4890 2000
                  </p>
                  <p className="text-[12px] text-gray-400 font-mono mt-0.5">
                    Monday to Friday, 9:00 AM – 6:00 PM IST
                  </p>
                </div>
              </motion.div>

              {/* Card 4: Response SLA & Security Assurance */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="p-5 rounded-2xl bg-gradient-to-br from-orange-50/40 via-white to-gray-50/50 border border-gov-border/80 shadow-xs space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                    Institutional Response SLA
                  </span>
                </div>
                <p className="text-[13px] text-gov-secondary leading-relaxed font-normal">
                  Guaranteed response within 4 business hours for scheduled
                  commercial banks, regional rural banks, and regulatory bodies.
                </p>
                <div className="pt-2 border-t border-gray-100 flex items-center gap-2 text-[11px] font-mono text-gray-500">
                  <ShieldCheck className="size-3.5 text-gov-accent" />
                  <span>Protected by TLS 1.3 & FIPS 140-3 Hardware HSM</span>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="rounded-3xl bg-white border border-gov-border/90 p-7 sm:p-9 shadow-[0_20px_50px_rgba(235,94,40,0.06)] text-left relative overflow-hidden"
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
                      className="space-y-4 sm:space-y-5"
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
      <section id="faq" className="relative z-10 py-16 sm:py-20 lg:py-24 border-b border-gov-border/60">
        <div className="mx-auto w-[min(calc(100%_-_32px),1340px)] px-2 sm:px-4 lg:px-6 space-y-10 sm:space-y-14">
          {/* FAQ Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gov-accent/10 border border-gov-accent/20 text-[11px] font-mono font-bold tracking-wider text-gov-accent uppercase"
            >
              <HelpCircle className="size-3 text-gov-accent" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.06 }}
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 600,
                letterSpacing: "-1.5px",
                color: "#17181a",
              }}
              className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16]"
            >
              Common Questions About{" "}
              <span className="text-gov-accent font-semibold">Governix</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-[14px] sm:text-[15.5px] text-gov-secondary leading-relaxed font-normal"
            >
              Everything you need to know about our deployment timeline, zero
              CBS code refactoring, and deterministic compliance standards.
            </motion.p>
          </div>

          {/* 5 FAQs Stacked Accordion */}
          <div className="max-w-3xl mx-auto space-y-3.5 sm:space-y-4">
            {BANKING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className={`rounded-2xl border transition-all duration-300 text-left overflow-hidden ${
                    isOpen
                      ? "bg-white border-gov-accent/40 shadow-sm"
                      : "bg-white/70 hover:bg-white border-gov-border/80 hover:border-gov-accent/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-mono font-bold text-gov-accent">
                        0{idx + 1}
                      </span>
                      <h3
                        style={{
                          fontFamily: "Sora, sans-serif",
                          fontWeight: 600,
                        }}
                        className={`text-[15.5px] sm:text-[17px] tracking-tight leading-snug transition-colors ${
                          isOpen ? "text-gov-accent" : "text-[#17181a]"
                        }`}
                      >
                        {faq.q}
                      </h3>
                    </div>

                    <div
                      className={`size-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-gov-accent text-white rotate-180"
                          : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                      }`}
                    >
                      <ChevronDown className="size-4" />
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
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-[13.5px] sm:text-[14.5px] text-gov-secondary leading-relaxed font-normal border-t border-gray-100/80">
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
      </section>
    </main>
  );
}
