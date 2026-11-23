import { Link } from "react-router-dom";
import { cn } from "@/utils/utils";

function Brand({
  nameClassName = "",
  showText = false,
  className = "",
  inverse = false,
}) {
  return (
    <Link
      className={cn("brand", inverse && "brand--inverse", className)}
      to="/"
      aria-label="Governix home"
    >
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {showText && (
        <span className={cn("brand-name", nameClassName)}>
          governix
        </span>
      )}
    </Link>
  );
}

export default Brand;
