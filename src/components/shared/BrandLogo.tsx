import { cn } from "cn";
import { SITE_BRAND } from "@/data/navigation";

interface BrandLogoProps {
  tone?: "dark" | "light";
  showDescriptor?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = "dark",
  showDescriptor = false,
  className,
}: BrandLogoProps) {
  const isLight = tone === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "relative flex size-8 items-center justify-center rounded-[10px] border transition-transform duration-200",
          isLight
            ? "border-white/15 bg-white/10 text-white"
            : "border-ink/10 bg-ink text-white"
        )}
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4.5"
            y="4.5"
            width="6.5"
            height="6.5"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <rect
            x="13"
            y="13"
            width="6.5"
            height="6.5"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <rect
            x="4.5"
            y="13"
            width="6.5"
            height="6.5"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeOpacity="0.45"
          />
          <circle cx="16.25" cy="7.75" r="3.1" fill="#D7FF69" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            "font-heading text-[1.0625rem] font-semibold tracking-[-0.03em] leading-none",
            isLight ? "text-white" : "text-ink"
          )}
        >
          {SITE_BRAND.name}
        </span>
        {showDescriptor && (
          <span
            className={cn(
              "mt-0.5 text-[0.65rem] font-medium tracking-[0.06em] uppercase",
              isLight ? "text-white/60" : "text-ink-muted"
            )}
          >
            LMS Studio
          </span>
        )}
      </span>
    </span>
  );
}
