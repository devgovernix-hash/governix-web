import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Brand from "@/components/common/Brand";
import { cn } from "@/utils/utils";

const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "Solutions", href: "#solutions" },
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
  { label: "Resources", href: "#resources" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 h-[var(--header-height,68px)] border-b border-gov-border bg-[color-mix(in_oklab,var(--gov-surface)_94%,transparent)] backdrop-blur-[18px]">
      <div className="relative mx-auto flex h-full w-[min(calc(100%_-_64px),1380px)] items-center justify-between mobile:w-[calc(100%_-_40px)] phone:w-[calc(100%_-_32px)]">
        <Brand />
        <nav
          className={cn(
            "flex h-full items-center gap-[clamp(18px,2.4vw,34px)] tablet:gap-[16px]",
            "mobile:absolute mobile:top-[calc(100%_+_1px)] mobile:right-[-20px] mobile:left-[-20px] mobile:h-auto mobile:flex-col mobile:items-stretch mobile:gap-0 mobile:border-b mobile:border-gov-border mobile:bg-gov-surface mobile:px-[20px] mobile:pt-[8px] mobile:pb-[14px] mobile:shadow-[var(--gov-shadow-soft)]",
            "phone:right-[-16px] phone:left-[-16px] phone:px-[16px]",
            menuOpen ? "mobile:flex" : "mobile:hidden",
          )}
          aria-label="Main navigation"
        >
          {navItems.map(({ label, href }) => (
            <a
              href={href}
              key={label}
              onClick={() => setMenuOpen(false)}
              className="flex h-full items-center text-[13px] font-medium whitespace-nowrap text-gov-secondary transition-colors duration-180 hover:text-gov-accent tablet:text-[12px] mobile:min-h-[43px] mobile:justify-between mobile:border-b mobile:border-gov-border mobile:text-[12px] mobile:last:border-b-0"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-none items-center gap-[24px] tablet:gap-[16px] mobile:mr-[10px] mobile:ml-auto phone:mr-[6px] phone:gap-0">
          <a
            className="text-[13px] font-medium text-gov-secondary transition-colors duration-180 hover:text-gov-accent phone:hidden"
            href="#contact"
          >
            Sign in
          </a>
          <Button
            asChild
            variant="ghost"
            className="h-[38px] rounded-[6px] bg-gov-accent px-[16px] py-0 text-[12px] font-semibold !text-white shadow-none transition-all duration-180 hover:bg-gov-accent hover:opacity-90 hover:!text-white [&_svg]:size-[13px] phone:h-[34px] phone:px-[10px] phone:text-[10px] phone:[&_svg]:size-[12px]"
          >
            <a
              href="#contact"
              className="!text-white text-white flex items-center gap-1.5"
              style={{ color: "#ffffff" }}
            >
              Book a demo{" "}
              <ArrowUpRight
                className="!text-white text-white shrink-0"
                style={{ color: "#ffffff" }}
              />
            </a>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="hidden mobile:inline-flex mobile:h-[36px] mobile:w-[36px] mobile:flex-none phone:h-[33px] phone:w-[33px]"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
    </header>
  );
}

export default Navbar;
