import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Brand from "@/components/common/Brand";
import { navigation } from "@/utils/homeData";
import { cn } from "@/utils/utils";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 h-[var(--header-height)] border-b border-gov-border bg-[color-mix(in_oklab,var(--gov-surface)_94%,transparent)] backdrop-blur-[18px]">
      <div className="relative mx-auto flex h-full w-[min(calc(100%_-_64px),1380px)] items-center justify-between mobile:w-[calc(100%_-_40px)] phone:w-[calc(100%_-_32px)]">
        <Brand />
        <nav
          className={cn(
            "flex h-full items-center gap-[clamp(15px,2.1vw,31px)] tablet:gap-[13px]",
            "mobile:absolute mobile:top-[calc(100%_+_1px)] mobile:right-[-20px] mobile:left-[-20px] mobile:h-auto mobile:flex-col mobile:items-stretch mobile:gap-0 mobile:border-b mobile:border-gov-border mobile:bg-gov-surface mobile:px-[20px] mobile:pt-[8px] mobile:pb-[14px] mobile:shadow-[var(--gov-shadow-soft)]",
            "phone:right-[-16px] phone:left-[-16px] phone:px-[16px]",
            menuOpen ? "mobile:flex" : "mobile:hidden",
          )}
          aria-label="Main navigation"
        >
          {navigation.map(([label, href], index) => (
            <a
              href={href}
              key={label}
              onClick={() => setMenuOpen(false)}
              className="flex h-full items-center gap-[4px] text-[12px] font-medium whitespace-nowrap text-gov-secondary [transition:color_180ms_ease] hover:text-gov-accent tablet:text-[11px] mobile:min-h-[43px] mobile:justify-between mobile:border-b mobile:border-gov-border mobile:text-[12px] mobile:last:border-b-0"
            >
              {label}
              {index < 4 && (
                <ChevronDown
                  aria-hidden="true"
                  className="h-[11px] w-[11px] opacity-[.62] mobile:h-[13px] mobile:w-[13px]"
                />
              )}
            </a>
          ))}
        </nav>
        <div className="flex flex-none items-center gap-[24px] tablet:gap-[15px] mobile:mr-[10px] mobile:ml-auto phone:mr-[6px] phone:gap-0">
          <a
            className="text-[12px] font-medium text-gov-secondary [transition:color_180ms_ease] hover:text-gov-accent phone:hidden"
            href="#contact"
          >
            Sign in
          </a>
          <Button
            asChild
            className="h-[38px] rounded-[4px] bg-gov-text px-[15px] py-0 text-[11px] text-gov-surface shadow-none hover:bg-gov-accent [&_svg]:size-[13px] phone:h-[34px] phone:px-[10px] phone:text-[9px] phone:[&_svg]:size-[12px]"
          >
            <a href="#contact">
              Book a demo <ArrowUpRight />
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
