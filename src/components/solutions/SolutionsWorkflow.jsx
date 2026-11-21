import { Database, Filter, Cpu, UserCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const STEPS = [
  {
    step: "01",
    title: "Ingestion & Sync",
    desc: "Ingests RBI directives, credit manuals, circulars, and departmental SOPs in real time with automated delta tracking.",
    icon: Database,
  },
  {
    step: "02",
    title: "Clause-Level Indexing",
    desc: "Breaks complex documents into discrete, tagged, and versioned semantic units with full structural fidelity.",
    icon: Filter,
  },
  {
    step: "03",
    title: "Deterministic Grounding",
    desc: "AI engine cross-references queries against authoritative clauses, eliminating hallucinations and ensuring zero drift.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "Role-Aware Delivery",
    desc: "Answers delivered instantly to tellers, underwriters, and compliance officers with exact citations and provenance.",
    icon: UserCheck,
  },
];

export default function SolutionsWorkflow() {
  return (
    <section className="py-20 bg-white border-t border-gov-border">
      <div className="mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase">
            <span className="size-1.5 rounded-full bg-gov-accent" />
            <span>Architecture & Process</span>
          </div>
          <h2
            style={{ fontFamily: "Sora, sans-serif" }}
            className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-gov-text"
          >
            How Governix Delivers Solution Value
          </h2>
          <p className="mt-3 text-[15px] text-gov-secondary leading-relaxed">
            A battle-tested 4-step pipeline designed specifically for the strict security,
            compliance, and governance needs of modern commercial banks.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="relative rounded-2xl border border-gov-border bg-gov-background p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-gov-accent bg-gov-soft px-2.5 py-1 rounded-md">
                      STEP {item.step}
                    </span>
                    <Icon className="size-5 text-gov-secondary" />
                  </div>
                  <h3
                    style={{ fontFamily: "Sora, sans-serif" }}
                    className="text-base font-semibold text-gov-text mb-2"
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-gov-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gov-border/60 text-[11px] font-mono text-gov-muted flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-emerald-500" />
                  Verified & Auditable
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
