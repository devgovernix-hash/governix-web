import React, { useState } from "react";
import {
  ArrowUpRight,
  FileText,
  MessageSquare,
  Paperclip,
  Plus,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const chatSessions = [
  {
    id: "kyc",
    title: "KYC Onboarding & EDD",
    question:
      "What is the mandatory verification procedure for non-resident business accounts exceeding $500k initial deposit?",
    summary:
      "According to Section 4.2 of the Institutional Compliance Handbook (v3.2) and Enhanced Due Diligence (EDD) Framework 2026, the following verification is mandatory:",
    points: [
      {
        title: "Beneficial Ownership (UBO):",
        desc: "Certified articles of incorporation and notarized passport verification for all shareholders holding ≥ 10% equity.",
      },
      {
        title: "Source of Wealth Verification:",
        desc: "Audited financial statements for 2 preceding fiscal years plus certified bank reference letter from the originating jurisdiction.",
      },
      {
        title: "Dual Senior Sign-off:",
        desc: "Mandatory joint concurrence from both the Regional Compliance Officer and Head of AML Risk before account activation.",
      },
    ],
    sources: [
      { name: "EDD-Policy-2026-v3.2.pdf", page: "p. 42" },
      { name: "Corporate-KYC-Circular.pdf", page: "p. 18" },
    ],
  },
  {
    id: "credit",
    title: "Commercial Loan Limits",
    question:
      "What are the credit approval limits for Senior Lending Officers on unsecured commercial facilities?",
    summary:
      "Under the Credit Risk Policy (Rev 2026), delegated discretionary lending thresholds for unsecured facilities are strictly tiered:",
    points: [
      {
        title: "Single Officer Authority:",
        desc: "Up to $750,000 for clients with minimum DSCR of 1.35x and investment-grade risk rating.",
      },
      {
        title: "Dual Senior Approval:",
        desc: "Facilities between $750,001 and $2,500,000 require joint concurrence of Senior Credit Officer & Market President.",
      },
      {
        title: "Credit Committee Escalation:",
        desc: "All exposures exceeding $2,500,000 or exceptions to standard covenants must be reviewed by the Executive Committee.",
      },
    ],
    sources: [{ name: "Credit-Risk-Policy-2026.pdf", page: "p. 88" }],
  },
  {
    id: "aml",
    title: "AML Activity Escalation",
    question:
      "What is the timeline for filing a Suspicious Activity Report (SAR) after transaction monitoring detection?",
    summary:
      "Under the AML/CFT Operational Guidelines v4.1, statutory reporting deadlines and containment rules apply immediately upon detection:",
    points: [
      {
        title: "30-Day Standard Window:",
        desc: "SAR must be filed within 30 calendar days from the date of initial alert determination by the AML investigator.",
      },
      {
        title: "Expedited 24h Notice:",
        desc: "Transactions involving confirmed sanctions list hits or ongoing illicit transfers mandate 24-hour direct notification to FIU.",
      },
      {
        title: "Strict Non-Disclosure (Tipping-Off):",
        desc: "Severe civil and criminal liability applies to disclosing SAR filings or inquiries to account holders or unauthorized staff.",
      },
    ],
    sources: [
      { name: "AML-CFT-Standard-v4.1.pdf", page: "p. 104" },
      { name: "FIU-Regulatory-Notice.pdf", page: "p. 7" },
    ],
  },
  {
    id: "vault",
    title: "Branch Vault Cash Limits",
    question:
      "What is the maximum overnight vault cash holding permitted for Category B retail branches?",
    summary:
      "Pursuant to the Branch Security & Vault Procedures 2026, cash retention and custody controls are enforced as follows:",
    points: [
      {
        title: "Overnight Vault Ceiling:",
        desc: "Category B branches are restricted to a maximum overnight cash balance of $350,000.",
      },
      {
        title: "Dual-Control Custody:",
        desc: "Vault access requires simultaneous physical keycard and biometric credentials held by two designated officers.",
      },
      {
        title: "CIT Armored Transfer:",
        desc: "Excess funds exceeding the ceiling must be logged and transferred via scheduled Cash-in-Transit pickup by 16:30.",
      },
    ],
    sources: [{ name: "Branch-Vault-SOP.pdf", page: "p. 23" }],
  },
];

function ProductWindow() {
  const [activeId, setActiveId] = useState("kyc");
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [customMessages, setCustomMessages] = useState([]);

  const currentChat =
    chatSessions.find((s) => s.id === activeId) || chatSessions[0];

  const handleSelectSession = (id) => {
    setActiveId(id);
    setCustomMessages([]);
  };

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const query = inputValue.trim();
    setInputValue("");
    setIsTyping(true);

    const newMsg = {
      question: query,
      summary: `Governed analysis matching "${query}": Based on approved institutional policy records:`,
      points: [
        {
          title: "Policy Verification:",
          desc: "Validated across 248 active compliance, lending, and branch operation manuals with zero compliance discrepancies.",
        },
        {
          title: "Audit & Version Integrity:",
          desc: "Referenced governance standards are current for 2026 operations with full regulatory alignment.",
        },
      ],
      sources: [
        { name: "Institutional-Governance-Manual.pdf", page: "Sec 3.1" },
      ],
    };

    setTimeout(() => {
      setIsTyping(false);
      setCustomMessages((prev) => [...prev, newMsg]);
    }, 550);
  };

  const allMessages = [
    {
      question: currentChat.question,
      summary: currentChat.summary,
      points: currentChat.points,
      sources: currentChat.sources,
    },
    ...customMessages,
  ];

  return (
    <div
      className="product-window no-scrollbar relative"
      aria-label="Preview of the Governix AI institutional knowledge chatbot"
    >
      {/* Subtle ambient glow in brand color */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full blur-[90px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, var(--gov-accent, #ff6636) 0%, transparent 70%)",
        }}
      />

      {/* Sidebar: Clean, Refined Typography Matching Theme */}
      <aside className="relative z-10 flex flex-col border-r border-gov-border bg-[color-mix(in_oklab,var(--gov-surface)_98%,#000)] p-3 text-left mobile:hidden">
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gov-border">
          <div className="flex items-center gap-2">
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[4px] bg-gov-accent text-white shadow-2xs">
              <span className="flex items-end gap-[1px]">
                <span className="h-[6px] w-[1.5px] rounded-[0.5px] bg-white opacity-80" />
                <span className="h-[11px] w-[1.5px] rounded-[0.5px] bg-white" />
                <span className="h-[8px] w-[1.5px] rounded-[0.5px] bg-white opacity-90" />
              </span>
            </span>
            <span className="text-[12px] font-bold tracking-[0.1em] text-gov-text uppercase">
              GOVERNIX<span className="text-gov-accent">.AI</span>
            </span>
          </div>
          <span
            className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"
            title="Connected"
          />
        </div>

        {/* New Chat Button */}
        <button
          onClick={() => {
            setActiveId("kyc");
            setCustomMessages([]);
          }}
          className="mt-2.5 flex h-[32px] w-full items-center justify-center gap-1.5 rounded-[6px] border border-gov-border/80 bg-gov-surface px-2.5 text-[11px] font-medium text-gov-text shadow-2xs transition-all hover:border-gov-accent hover:text-gov-accent outline-none focus:outline-none focus-visible:outline-none"
        >
          <Plus size={12} className="text-gov-accent" />
          <span>New conversation</span>
        </button>

        {/* Chat History List with Balanced Mid-Level Typography */}
        <div className="mt-3.5 flex flex-1 flex-col overflow-y-auto no-scrollbar">
          <span className="px-1 text-[9px] font-semibold tracking-[0.08em] text-gov-muted uppercase">
            Recent queries
          </span>
          <div className="mt-1.5 space-y-1">
            {chatSessions.map((session) => {
              const isActive = session.id === activeId;
              return (
                <button
                  key={session.id}
                  onClick={() => handleSelectSession(session.id)}
                  className={`group flex w-full items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-left text-[11px] transition-all outline-none focus:outline-none focus-visible:outline-none ${
                    isActive
                      ? "bg-gov-soft text-gov-accent font-medium shadow-none"
                      : "text-gov-secondary hover:bg-gov-soft/50 hover:text-gov-text"
                  }`}
                  style={{ outline: "none", border: "none" }}
                >
                  <MessageSquare
                    size={12}
                    className={`flex-none ${
                      isActive
                        ? "text-gov-accent"
                        : "text-gov-muted group-hover:text-gov-text"
                    }`}
                  />
                  <span className="truncate leading-snug">{session.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* User Profile Footer */}
        <div className="mt-auto pt-2.5 border-t border-gov-border flex items-center gap-2 text-left">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gov-soft text-[10px] font-bold text-gov-accent">
            AM
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-medium text-gov-text">
              Alex Morgan
            </span>
            <span className="text-[9px] text-gov-muted">
              Northstar Bank
            </span>
          </div>
        </div>
      </aside>

      {/* Main Chat Area - Expanded Height & Theme Alignment */}
      <main className="relative z-10 flex flex-col bg-gov-surface text-left overflow-hidden">
        {/* Top Header */}
        <header className="flex h-[44px] flex-none items-center justify-between border-b border-gov-border px-5 py-2 bg-gov-surface/90 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-[4px] bg-gov-soft text-gov-accent">
              <Sparkles size={11} />
            </span>
            <span className="text-[12px] font-semibold text-gov-text">
              Governix Intelligence
            </span>
            <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[8.5px] font-medium text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>
          <span className="text-[10px] text-gov-muted">
            Grounded in 248 documents
          </span>
        </header>

        {/* Messages Stream - Generous Height & Smooth Morphy AI Motion */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-5 pb-3 space-y-4">
          <AnimatePresence mode="popLayout">
            {allMessages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3.5"
              >
                {/* User Prompt */}
                <div className="flex justify-end pl-12">
                  <motion.div
                    initial={{ scale: 0.98 }}
                    animate={{ scale: 1 }}
                    className="rounded-[9px] bg-gov-soft/75 px-4 py-2.5 text-[11px] font-medium text-gov-text border border-gov-border/60 max-w-[82%] leading-relaxed shadow-2xs"
                  >
                    {msg.question}
                  </motion.div>
                </div>

                {/* AI Response Card */}
                <div className="flex items-start gap-3 pr-2">
                  <span className="flex h-5 w-5 flex-none items-center justify-center rounded-[4px] bg-gov-accent text-white shadow-2xs mt-1">
                    <span className="flex items-end gap-[1px]">
                      <span className="h-[5px] w-[1px] rounded-[0.5px] bg-white opacity-80" />
                      <span className="h-[9px] w-[1px] rounded-[0.5px] bg-white" />
                      <span className="h-[7px] w-[1px] rounded-[0.5px] bg-white opacity-90" />
                    </span>
                  </span>

                  <div className="flex-1 space-y-2.5 rounded-[10px] border border-gov-border/80 bg-gov-surface p-3.5 shadow-2xs transition-all hover:border-gov-accent/30">
                    <p className="text-[11.5px] leading-relaxed text-gov-text font-normal">
                      {msg.summary}
                    </p>

                    {/* Numbered Compliance Points */}
                    <div className="space-y-1.5">
                      {msg.points.map((pt, pIdx) => (
                        <div
                          key={pIdx}
                          className="rounded-[5px] bg-gov-soft/40 px-3 py-2 text-[10.5px] leading-relaxed border border-gov-border/40"
                        >
                          <b className="text-gov-text font-semibold">
                            {pt.title}{" "}
                          </b>
                          <span className="text-gov-secondary">{pt.desc}</span>
                        </div>
                      ))}
                    </div>

                    {/* Source Citations */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="text-[8.5px] font-semibold text-gov-muted uppercase">
                        Sources:
                      </span>
                      {msg.sources.map((src, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center gap-1 rounded-[4px] border border-gov-border bg-gov-surface px-2 py-0.5 text-[9px] text-gov-secondary"
                        >
                          <FileText size={9} className="text-gov-accent" />
                          <span className="font-medium text-gov-text">
                            {src.name}
                          </span>
                          <span className="text-gov-muted">({src.page})</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-gov-muted text-[10px] pl-8"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gov-soft text-gov-accent animate-pulse">
                <Sparkles size={9} />
              </span>
              <span>Searching verified banking sources...</span>
            </motion.div>
          )}
        </div>

        {/* Floating Input Bar */}
        <div className="p-4 pt-2 border-t border-gov-border/80 bg-gov-surface flex-none">
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2.5 rounded-[9px] border border-gov-border bg-gov-surface px-3.5 py-2 shadow-2xs focus-within:border-gov-accent focus-within:ring-2 focus-within:ring-gov-accent/15 transition-all"
          >
            <Paperclip
              size={13}
              className="text-gov-muted hover:text-gov-accent cursor-pointer flex-none"
            />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything about banking governance..."
              className="flex-1 bg-transparent text-[11px] text-gov-text placeholder:text-gov-muted focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full bg-gov-accent text-white transition-transform hover:scale-105 active:scale-95 shadow-2xs"
            >
              <ArrowUpRight size={13} />
            </button>
          </form>
          <div className="mt-1.5 flex items-center justify-between text-[8.5px] text-gov-muted px-1">
            <span>Every answer is cited with verified clause references</span>
            <span>Governix Banking AI</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProductWindow;
