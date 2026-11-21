import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PlatformCTA() {
  return (
    <section className="relative overflow-hidden bg-gov-background py-16 lg:py-24 border-t border-gov-border/60">
      {/* Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(235,94,40,0.1),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[min(calc(100%_-_40px),1380px)] px-2 sm:px-4">
        <div className="rounded-3xl border border-gov-border bg-gov-surface p-8 sm:p-12 lg:p-16 text-center shadow-sm relative overflow-hidden">
          {/* Subtle Ambient Decorative Pattern */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-30"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[780px] mx-auto flex flex-col items-center">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gov-accent/30 bg-gov-soft px-3.5 py-1 text-[11px] font-mono font-semibold tracking-wider text-gov-accent uppercase shadow-2xs">
              <span className="size-1.5 rounded-full bg-gov-accent" />
              <span>Deploy Governed Banking AI</span>
            </div>

            {/* Headline in Sora */}
            <h2
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                letterSpacing: "-1.2px",
                color: "#17181a",
              }}
              className="mt-5 text-[32px] sm:text-[42px] lg:text-[50px] leading-[40px] sm:leading-[50px] lg:leading-[58px]"
            >
              Modernize Your Bank's Knowledge Operations.
            </h2>

            {/* Description */}
            <p className="mt-4 font-sans text-[15px] sm:text-[16px] leading-relaxed text-gov-secondary max-w-[580px]">
              Empower your branch bankers, loan underwriters, and compliance
              officers with instant, zero-drift policy intelligence. Turnkey
              integration in under 48 hours.
            </p>

            {/* CTAs with pure white text */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                className="group relative h-12 overflow-hidden rounded-xl bg-gov-accent hover:bg-gov-accent/90 px-7 text-[13px] font-semibold !text-white shadow-sm transition-all hover:shadow-md cursor-pointer"
              >
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 !text-white"
                  style={{ color: "#ffffff" }}
                >
                  <Calendar
                    className="size-4 text-white"
                    style={{ color: "#ffffff" }}
                  />
                  <span className="!text-white" style={{ color: "#ffffff" }}>
                    Schedule an Institutional Demo
                  </span>
                  <ArrowRight
                    className="size-3.5 text-white transition-transform group-hover:translate-x-1"
                    style={{ color: "#ffffff" }}
                  />
                </Link>
              </Button>

              <Link
                to="/#capabilities"
                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-gov-text hover:bg-black px-6 text-[13px] font-semibold !text-white shadow-xs transition-all hover:shadow-md cursor-pointer"
                style={{ color: "#ffffff" }}
              >
                <span className="!text-white" style={{ color: "#ffffff" }}>
                  Explore Capabilities
                </span>
                <ArrowUpRight
                  className="size-3.5 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "#ffffff" }}
                />
              </Link>
            </div>

            {/* Trust Signals */}
            <div className="mt-10 pt-6 border-t border-gov-border/60 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[12px] font-mono text-gov-muted">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>100% Zero-Hallucination Grounding</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-gov-accent" />
                <span>RBI Cyber Security & DPDP Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="size-4 text-amber-500" />
                <span>Under 48-Hour Turnkey Deployment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
