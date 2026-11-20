import { cn } from "@/utils/utils";

function SectionIntro({
  eyebrow,
  title,
  description,
  className = "",
  eyebrowClassName = "",
  descriptionClassName = "",
}) {
  return (
    <div className={cn("max-w-[660px]", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-[9px] text-[9px] font-semibold tracking-[1px] text-gov-accent phone:text-[8px] phone:tracking-[.75px]",
          eyebrowClassName,
        )}
      >
        <span className="h-[6px] w-[6px] rounded-full bg-gov-accent" />
        {eyebrow}
      </span>
      <h2 className="mt-[15px] text-[clamp(27px,3.1vw,38px)] leading-[1.25] font-medium tracking-[0] phone:mt-[12px] phone:text-[clamp(26px,7.4vw,33px)] phone:leading-[1.28]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-[12px] max-w-[545px] font-sans text-[13px] leading-[1.75] text-gov-muted phone:mt-[9px] phone:text-[11px] phone:leading-[1.75]",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionIntro;
