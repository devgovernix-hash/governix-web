import {
  Check,
  FileCheck2,
  HardDrive,
  Key,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const SECURITY_PILLARS = [
  {
    icon: Server,
    title: "Air-Gapped & Sovereign Deployment",
    subtitle: "On-Premises or Private Bank Cloud",
    description:
      "Governix operates fully air-gapped within the bank's secure perimeter (bare metal, VMware, OpenShift, or AWS GovCloud/Azure Sovereign). Zero external network egress; no telemetry leaves your institution.",
    badge: "100% Isolated",
  },
  {
    icon: Lock,
    title: "Zero Model Training Guarantee",
    subtitle: "Data Privacy & Confidentiality",
    description:
      "Your institutional policies, customer records, and credit dossiers are never used to train or fine-tune public foundation models. Customer data is processed strictly in-memory during retrieval.",
    badge: "DPDP 2023 Aligned",
  },
  {
    icon: Key,
    title: "Cryptographic Audit Ledger",
    subtitle: "Tamper-Proof SHA-256 Provenance",
    description:
      "Every single banker query, clause match, and decision support dispatch is signed and logged with an immutable cryptographic timestamp hash for internal audit and RBI inspection.",
    badge: "Immutable Trail",
  },
  {
    icon: ShieldCheck,
    title: "RBI Cyber Security Framework",
    subtitle: "Basel Committee & MeitY Standards",
    description:
      "Pre-configured to satisfy RBI CSFB guidelines, Section 65B evidence standards, and CERT-In mandates. Built-in granular role-based access control (RBAC) with Active Directory/SSO integration.",
    badge: "RBI Compliant",
  },
];

export default function PlatformSecurity() {
  return (
    <section className="relative overflow-hidden bg-gov-background py-16 lg:py-24 border-t border-gov-border/60">
      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        
        {/* Section Header */}
        <div className="max-w-[760px] text-left">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-gov-accent uppercase">
            <span className="size-1.5 rounded-full bg-gov-accent" />
            <span>Institutional Security & Governance</span>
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
            Institutional Security.
            <br />
            <span className="text-gov-accent">Sovereign by Architecture.</span>
          </h2>

          <p className="mt-4 font-sans text-[15px] sm:text-[16px] leading-relaxed text-gov-secondary max-w-[620px]">
            Designed from day one for Tier-1 banks and scheduled financial institutions.
            Engineered to exceed strict regulatory mandates with zero vendor lock-in.
          </p>
        </div>

        {/* Security Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {SECURITY_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-gov-border bg-gov-surface p-6 sm:p-7 text-left flex flex-col justify-between shadow-2xs hover:border-gov-accent/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-gov-accent/10 text-gov-accent border border-gov-accent/20">
                      <Icon className="size-5" />
                    </span>

                    <span className="font-mono text-[10.5px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                      {item.badge}
                    </span>
                  </div>

                  <b className="text-[16px] font-semibold text-gov-text block leading-tight">
                    {item.title}
                  </b>
                  <span className="text-[12px] font-mono text-gov-muted block mt-1">
                    {item.subtitle}
                  </span>

                  <p className="text-[13px] text-gov-secondary leading-relaxed mt-3">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-3.5 border-t border-gov-border/60 flex items-center justify-between text-[11px] font-mono text-gov-muted">
                  <span>ENTERPRISE GRADE</span>
                  <span className="text-gov-accent flex items-center gap-1 font-semibold">
                    <Check className="size-3" /> Verified Compliant
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Cryptographic Audit Log Visual Strip */}
        <div className="mt-8 rounded-2xl border border-gov-border bg-gov-surface p-5 sm:p-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-gov-border/70 text-[11px] font-mono">
            <div className="flex items-center gap-2 text-gov-text font-semibold">
              <Terminal className="size-4 text-gov-accent" />
              <span>CRYPTOGRAPHIC AUDIT RECORD SAMPLE (SHA-256)</span>
            </div>
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              TAMPER-PROOF LEDGER ACTIVE
            </span>
          </div>

          <div className="pt-3.5 grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-[11.5px]">
            <div>
              <span className="text-[10px] text-gov-muted uppercase block">QUERY HASH</span>
              <b className="text-gov-text truncate block mt-0.5">0x8f4a21...c9e1</b>
            </div>
            <div>
              <span className="text-[10px] text-gov-muted uppercase block">POLICY PROVENANCE</span>
              <b className="text-gov-text truncate block mt-0.5">RBI/2026-27/42 §4.2(b)</b>
            </div>
            <div>
              <span className="text-[10px] text-gov-muted uppercase block">TIMESTAMP ATTESTATION</span>
              <b className="text-gov-text truncate block mt-0.5">2026-11-21 10:42:18 IST</b>
            </div>
            <div>
              <span className="text-[10px] text-gov-muted uppercase block">AUDIT VERDICT</span>
              <b className="text-emerald-700 block mt-0.5">✓ 100% Zero-Drift Grounded</b>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
