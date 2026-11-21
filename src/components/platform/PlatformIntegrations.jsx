import {
  ArrowRight,
  Blocks,
  CheckCircle2,
  Database,
  FolderGit2,
  Globe2,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  Share2,
} from "lucide-react";

const INTEGRATION_CATEGORIES = [
  {
    title: "Core Banking Systems (CBS)",
    subtitle: "Real-Time Context Synchronization",
    desc: "Plugs seamlessly into legacy and modern CBS platforms without intrusive core modifications or downtime.",
    tags: ["Infosys Finacle", "Oracle FLEXCUBE", "TCS BaNCS", "FIS Profile"],
    icon: Database,
  },
  {
    title: "Enterprise Document Repositories",
    subtitle: "Automated Continuous Ingestion",
    desc: "Connects directly to your internal document management systems to ingest circulars and SOP revisions the moment they publish.",
    tags: ["Microsoft SharePoint", "OpenText", "IBM FileNet", "Internal DMS"],
    icon: FolderGit2,
  },
  {
    title: "Identity, Access & RBAC",
    subtitle: "Enterprise SSO & Role Enforcement",
    desc: "Inherits your bank's existing user hierarchy, employee roles, branch IDs, and authorization boundaries automatically.",
    tags: [
      "Microsoft Azure AD",
      "Active Directory / LDAP",
      "Okta",
      "SAML 2.0 / OIDC",
    ],
    icon: KeyRound,
  },
  {
    title: "Frontline Delivery Channels",
    subtitle: "Anywhere Bankers Need Grounded Policy",
    desc: "Embeds zero-hallucination policy intelligence into teller web apps, credit origination systems, and relationship manager tools.",
    tags: [
      "Branch Web Portals",
      "Loan Origination Desks",
      "REST / GraphQL APIs",
      "Intranet Copilot",
    ],
    icon: Globe2,
  },
];

export default function PlatformIntegrations() {
  return (
    <section className="relative overflow-hidden bg-gov-surface py-16 lg:py-24 border-t border-gov-border/60">
      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        {/* Section Header */}
        <div className="max-w-[760px] text-left">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase">
            <span className="size-1.5 rounded-full bg-gov-accent" />
            <span>Ecosystem Connectors</span>
          </div>

          <h2
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              letterSpacing: "-1.1px",
              color: "#17181a",
            }}
            className="mt-3.5 text-[30px] sm:text-[40px] lg:text-[46px] leading-[38px] sm:leading-[48px] lg:leading-[54px]"
          >
            Plugs Directly Into Your{" "}
            <span className="text-gov-accent">Existing Bank Stack.</span>
          </h2>

          <p className="mt-4 font-sans text-[15px] sm:text-[16px] leading-relaxed text-gov-secondary max-w-[620px]">
            Governix acts as an intelligent overlay. No rip-and-replace, no
            lengthy multi-year core migrations. Full turnkey connectivity in
            under 48 hours.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {INTEGRATION_CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-gov-border bg-gov-background p-6 sm:p-7 text-left flex flex-col justify-between shadow-2xs hover:border-gov-accent/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-gov-accent/10 text-gov-accent border border-gov-accent/20">
                      <Icon className="size-4.5" />
                    </span>
                    <div>
                      <b className="text-[15px] font-semibold text-gov-text block leading-tight">
                        {cat.title}
                      </b>
                      <span className="text-[11px] font-mono text-gov-muted block">
                        {cat.subtitle}
                      </span>
                    </div>
                  </div>

                  <p className="text-[13px] text-gov-secondary leading-relaxed mb-4">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-gov-border/60">
                  <div className="flex flex-wrap gap-1.5">
                    {cat.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-flex items-center gap-1 rounded-md border border-gov-border/80 bg-gov-surface px-2 py-0.5 font-mono text-[11px] text-gov-text font-medium"
                      >
                        <CheckCircle2 className="size-3 text-emerald-600" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Turnkey Deployment Banner */}
        <div className="mt-8 rounded-2xl border border-gov-accent/30 bg-[#fff5f0] p-5 sm:p-6 text-left flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gov-accent text-white shadow-xs shrink-0">
              <Blocks className="size-5" />
            </span>
            <div>
              <b className="text-[14px] font-semibold text-gov-text block">
                Turnkey Core Deployment Under 48 Hours
              </b>
              <p className="text-[12.5px] text-gov-secondary mt-0.5">
                Standard REST APIs and pre-built Finacle & Flexcube connectors
                allow pilot activation without straining bank IT bandwidth.
              </p>
            </div>
          </div>

          <span className="shrink-0 font-mono text-[11px] text-gov-accent bg-gov-surface px-3 py-1.5 rounded-lg border border-gov-accent/30 font-semibold shadow-2xs">
            Plug & Play Architecture
          </span>
        </div>
      </div>
    </section>
  );
}
