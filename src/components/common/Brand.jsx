import { cn } from "@/utils/utils";

const bar = "block rounded-[2px_2px_1px_1px] bg-gov-accent";

function Brand({ nameClassName = "" }) {
  return (
    <a className="inline-flex flex-none items-center gap-[10px]" href="#top" aria-label="Governix home">
      <span
        className="relative grid h-[26px] w-[24px] grid-cols-[repeat(3,1fr)] items-end gap-[2px] phone:h-[24px] phone:w-[22px]"
        aria-hidden="true"
      >
        <span className={cn(bar, "h-[13px] opacity-[.65]")} />
        <span className={cn(bar, "h-[21px]")} />
        <span className={cn(bar, "h-[17px] opacity-[.82]")} />
      </span>
      <span
        className={cn(
          "font-display text-[20px] font-semibold tracking-[0] phone:text-[18px]",
          nameClassName,
        )}
      >
        governix
      </span>
    </a>
  );
}

export default Brand;
