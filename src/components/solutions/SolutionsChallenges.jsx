import { AlertCircle, CheckCircle2, FileQuestion, ShieldAlert, Clock, TrendingUp } from "lucide-react";

const CHALLENGES = [
  {
    title: "Document Fragmentation",
    problem:
      "Critical guidelines are scattered across circulars, addendums, board notes, and local branch drives, making accurate retrieval nearly impossible.",
    solution:
      "Governix creates a unified, multi-tier knowledge repository that continuously indexes all master circulars and SOPs with clause-level precision.",
    impact: "100% centralized institutional knowledge",
  },
  {
    title: "Regulatory Velocity & Compliance Drift",
    problem:
      "Central bank circulars change frequently. Branches often operate on outdated assumptions, risking punitive statutory non-compliance.",
    solution:
      "Instant regulatory ingestion with automated delta comparison highlights newly superseded guidelines and updates all teams simultaneously.",
    impact: "Zero compliance drift & real-time regulatory sync",
  },
  {
    title: "Slow Turnaround on Complex SOPs",
    problem:
      "Frontline tellers and loan officers spend hours scouring manuals or awaiting responses from regional compliance desks for complex exceptions.",
    solution:
      "Context-aware copilot gives instant, grounded operational answers with exact paragraph citations directly within daily workflows.",
    impact: "65% faster query resolution at the branch",
  },
  {
    title: "Manual & Strenuous Audit Preparation",
    problem:
      "Compiling verification records and proving adherence for RBI or internal audits requires weeks of manual document tracing and risk reviews.",
    solution:
      "End-to-end provenance and verifiable citation trees make every operational response and policy decision fully audit-ready on demand.",
    impact: "10x faster regulatory inspection preparation",
  },
];

export default function SolutionsChallenges() {
  return (
    <section className="py-20 bg-gov-background">
      <div className="mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase">
            <span className="size-1.5 rounded-full bg-gov-accent" />
            <span>Overcoming Systemic Friction</span>
          </div>
          <h2
            style={{ fontFamily: "Sora, sans-serif" }}
            className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-gov-text"
          >
            Banking Challenges Met with Intelligent Solutions
          </h2>
          <p className="mt-3 text-[15px] text-gov-secondary leading-relaxed">
            See how Governix directly solves the operational bottlenecks, compliance risks,
            and information silos that hinder financial institutions.
          </p>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CHALLENGES.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-gov-border bg-gov-surface p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow duration-200"
            >
              <h3
                style={{ fontFamily: "Sora, sans-serif" }}
                className="text-lg font-semibold text-gov-text mb-4"
              >
                {item.title}
              </h3>

              {/* Problem */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-50/60 border border-red-100 mb-3.5">
                <AlertCircle className="size-4.5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-700 block mb-0.5">
                    The Challenge
                  </span>
                  <p className="text-[13px] text-red-950/80 leading-relaxed">
                    {item.problem}
                  </p>
                </div>
              </div>

              {/* Solution */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 mb-4">
                <CheckCircle2 className="size-4.5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-800 block mb-0.5">
                    The Governix Solution
                  </span>
                  <p className="text-[13px] text-emerald-950/80 leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </div>

              {/* Impact Tag */}
              <div className="pt-3 border-t border-gov-border flex items-center justify-between text-xs">
                <span className="text-gov-muted font-medium">Measurable Outcome</span>
                <span className="font-mono font-semibold text-gov-accent">
                  {item.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
