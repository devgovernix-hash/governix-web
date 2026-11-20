// Shared Tailwind class strings for small UI atoms reused across sections.

export const status =
  "inline-flex flex-none items-center gap-[4px] rounded-[2px] border border-gov-border px-[6px] py-[3px] font-sans text-[7px] whitespace-nowrap tablet:px-[4px] tablet:py-[3px]";
export const statusApproved =
  "border-[color-mix(in_oklab,var(--gov-success)_24%,var(--gov-border))] bg-[color-mix(in_oklab,var(--gov-success)_7%,var(--gov-surface))] text-gov-success";
export const statusReview =
  "border-[color-mix(in_oklab,var(--gov-accent)_26%,var(--gov-border))] bg-gov-soft text-gov-accent";
export const statusFor = (value) => (value === "Approved" ? statusApproved : statusReview);

export const greenDot = "inline-block h-[6px] w-[6px] flex-none rounded-full bg-gov-success";

export const avatar =
  "grid h-[27px] w-[27px] flex-none place-items-center rounded-[4px] bg-gov-soft font-display text-[10px] font-semibold text-gov-accent";
export const userAvatar = `${avatar} bg-[oklch(0.93_0.025_226)] text-[oklch(0.43_0.06_245)]`;

export const secureLabel =
  "inline-flex items-center gap-[5px] font-sans text-[9px] whitespace-nowrap text-gov-success [&_svg]:h-[13px] [&_svg]:w-[13px]";

export const workspaceDate = "font-sans text-[8px] font-semibold tracking-[.85px] text-gov-muted";

export const textLink =
  "inline-flex items-center gap-[7px] text-[12px] font-semibold text-gov-accent";
