import React from "react";
import { ArrowRight, ArrowUp } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logoImg from "@/assets/logo/logo.png";
import { cn } from "@/utils/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "About Us", href: "/about" },
];

function Footer() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-gov-border bg-white text-gov-text">
      <div className="mx-auto w-[min(calc(100%_-_64px),1380px)] mobile:w-[calc(100%_-_40px)] phone:w-[calc(100%_-_32px)] py-8 sm:py-10">
        {/* Main Row: Brand on Left, Navigation & CTA on Right */}
        <div className="flex flex-col items-center text-center sm:items-stretch sm:text-left lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
          {/* Brand & Description */}
          <div className="flex flex-col items-center sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link
              to="/"
              className="inline-flex items-center justify-center sm:justify-start gap-3 shrink-0 group"
            >
              <div className="size-9 rounded-lg bg-gov-accent/10 border border-gov-accent/20 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                <img
                  src={logoImg}
                  alt="Governix AI"
                  className="w-4.5 h-4.5 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-['Sora',sans-serif] text-[15px] font-bold tracking-tight text-gov-text leading-tight">
                  GOVERNIX AI
                </span>
                <span className="text-[9.5px] font-mono tracking-wider font-semibold text-gov-muted uppercase">
                  BANKING INTELLIGENCE
                </span>
              </div>
            </Link>

            <span className="hidden sm:block h-7 w-px bg-gov-border shrink-0" />

            <p className="text-[12.5px] text-gov-secondary leading-relaxed max-w-md font-normal text-center sm:text-left">
              Enterprise policy grounding, automated compliance verification,
              and immutable audit trails for tier-1 financial institutions.
            </p>
          </div>

          {/* Navigation Links & Action */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 lg:gap-8 shrink-0">
            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-7"
            >
              {navLinks.map(({ label, href }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={label}
                    to={href}
                    className={cn(
                      "text-[13.5px] font-medium transition-colors whitespace-nowrap outline-none focus:outline-none focus-visible:text-gov-accent",
                      active
                        ? "text-gov-accent font-semibold"
                        : "text-gov-secondary hover:text-gov-accent",
                    )}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-gov-accent text-white text-[13px] font-semibold shadow-none transition-all duration-180 hover:opacity-90 active:scale-[0.98] shrink-0"
              style={{ color: "#ffffff" }}
            >
              <span style={{ color: "#ffffff" }}>Contact Us</span>
              <ArrowRight
                className="size-3.5 shrink-0 text-white"
                style={{ color: "#ffffff" }}
              />
            </Link>
          </div>
        </div>

        {/* Subtle Horizontal Divider */}
        <div className="w-full border-t border-gov-border/70 my-6 sm:my-7" />

        {/* Bottom Bar: Copyright, Legal Links, Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-gov-muted font-normal">
          {/* Copyright */}
          <div className="order-2 sm:order-1 text-center sm:text-left">
            © 2026{" "}
            <span className="font-semibold text-gov-text">
              Governix AI Banking Intelligence
            </span>
            . All rights reserved.
          </div>

          {/* Center Legal Links */}
          <div className="order-1 sm:order-2 flex items-center gap-3 sm:gap-4">
            <Link
              to="/privacy-policy"
              className="text-gov-secondary hover:text-gov-accent transition-colors outline-none focus:outline-none focus-visible:text-gov-accent"
            >
              Privacy Policy
            </Link>
            <span className="text-gov-border">•</span>
            <Link
              to="/terms-conditions"
              className="text-gov-secondary hover:text-gov-accent transition-colors outline-none focus:outline-none focus-visible:text-gov-accent"
            >
              Terms &amp; Conditions
            </Link>
          </div>

          {/* Right: Back to Top */}
          <div className="order-3 text-center sm:text-right">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-gov-secondary hover:text-gov-accent transition-colors cursor-pointer group outline-none focus:outline-none focus-visible:text-gov-accent"
              aria-label="Back to top of page"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5 text-gov-accent" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
