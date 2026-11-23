import { Link } from "react-router-dom";
import { cn } from "@/utils/utils";
import logoImg from "@/assets/logo/logo.png";

function Brand({
  nameClassName = "",
  showText = true,
  className = "",
  inverse = false,
}) {
  return (
    <Link
      className={cn("brand", inverse && "brand--inverse", className)}
      to="/"
      aria-label="Governix home"
    >
      <img
        src={logoImg}
        alt="Governix"
        className="w-[24px] h-[26px] object-contain shrink-0"
      />
      {showText && (
        <span
          className={cn(
            "brand-name font-['Sora',sans-serif] text-[20px] font-semibold tracking-normal text-gov-text",
            nameClassName,
          )}
        >
          governix
        </span>
      )}
    </Link>
  );
}

export default Brand;
