import { Link } from "react-router-dom";
import { cn } from "@/utils/utils";

function Brand({ nameClassName = "" }) {
  return (
    <Link
      className="inline-flex flex-none items-center gap-[9px]"
      to="/"
      aria-label="Governix home"
    >
      <span
        className="flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-gov-accent shadow-sm"
        aria-hidden="true"
      >
        <span className="flex items-end gap-[2px]">
          <span className="h-[10px] w-[2.5px] rounded-[1px] bg-white opacity-80" />
          <span className="h-[16px] w-[2.5px] rounded-[1px] bg-white" />
          <span className="h-[13px] w-[2.5px] rounded-[1px] bg-white opacity-90" />
        </span>
      </span>
      <span
        className={cn(
          "font-display text-[15px] font-bold tracking-[0.14em] text-gov-text uppercase",
          nameClassName,
        )}
      >
        GOVERNIX
      </span>
    </Link>
  );
}

export default Brand;
