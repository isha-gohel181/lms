import { cn } from "cn";
import type { InsightArticle } from "@/data/insights";

interface InsightThumbnailProps {
  variant: InsightArticle["visualVariant"];
  className?: string;
}

export function InsightThumbnail({ variant, className }: InsightThumbnailProps) {
  if (variant === "architecture") {
    return (
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-soft-green/75 p-6",
          className
        )}
      >
        <div className="bg-subtle-grid absolute inset-0 opacity-70" />
        <svg
          viewBox="0 0 360 200"
          className="relative z-10 h-full w-full max-w-[340px]"
          aria-hidden="true"
        >
          <rect x="18" y="26" width="128" height="62" rx="14" fill="#FFFFFF" stroke="#20221D" strokeWidth="1.4" />
          <rect x="34" y="44" width="68" height="8" rx="4" fill="#20221D" />
          <rect x="34" y="60" width="90" height="6" rx="3" fill="#B5BCA8" />

          <rect x="214" y="26" width="128" height="62" rx="14" fill="#20221D" />
          <rect x="230" y="44" width="64" height="8" rx="4" fill="#D7FF69" />
          <rect x="230" y="60" width="84" height="6" rx="3" fill="#74776D" />

          <path d="M146 57 H214" stroke="#20221D" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="180" cy="57" r="7" fill="#D7FF69" stroke="#20221D" strokeWidth="1.4" />

          <rect x="64" y="118" width="232" height="58" rx="16" fill="#FFFFFF" stroke="#20221D" strokeWidth="1.4" />
          <circle cx="96" cy="147" r="14" fill="#E5D2FA" />
          <rect x="122" y="137" width="110" height="8" rx="4" fill="#20221D" />
          <rect x="122" y="152" width="146" height="6" rx="3" fill="#B5BCA8" />

          <path d="M82 88 V118 M278 88 V118" stroke="#20221D" strokeWidth="1.4" />
        </svg>
      </div>
    );
  }

  if (variant === "cohort") {
    return (
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-lavender/50 p-6",
          className
        )}
      >
        <div className="bg-subtle-grid absolute inset-0 opacity-60" />
        <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full max-w-[290px]" aria-hidden="true">
          <rect x="24" y="22" width="272" height="136" rx="18" fill="#FFFFFF" stroke="#20221D" strokeWidth="1.4" />
          <rect x="44" y="42" width="104" height="10" rx="5" fill="#20221D" />
          <rect x="44" y="66" width="232" height="20" rx="8" fill="#F4F8E9" />
          <rect x="54" y="73" width="140" height="6" rx="3" fill="#20221D" />
          <rect x="44" y="96" width="110" height="44" rx="12" fill="#E8F7C8" />
          <rect x="166" y="96" width="110" height="44" rx="12" fill="#D6F0F3" />
          <circle cx="254" cy="47" r="9" fill="#D7FF69" stroke="#20221D" strokeWidth="1.3" />
        </svg>
      </div>
    );
  }

  if (variant === "assessment") {
    return (
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-cyan/60 p-6",
          className
        )}
      >
        <div className="bg-subtle-grid absolute inset-0 opacity-60" />
        <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full max-w-[290px]" aria-hidden="true">
          <rect x="28" y="24" width="264" height="132" rx="18" fill="#FFFFFF" stroke="#20221D" strokeWidth="1.4" />
          {[50, 82, 114].map((y, idx) => (
            <g key={y}>
              <rect x="48" y={y} width="224" height="22" rx="8" fill={idx === 1 ? "#E8F7C8" : "#FAFBF6"} stroke="#EAECE5" />
              <circle cx="64" cy={y + 11} r="5" fill={idx === 1 ? "#20221D" : "#D6DACF"} />
              <rect x="78" y={y + 8} width={idx === 1 ? 150 : 120} height="6" rx="3" fill={idx === 1 ? "#20221D" : "#96998E"} />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === "transformation") {
    return (
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-charcoal p-6",
          className
        )}
      >
        <div className="bg-dark-grid absolute inset-0" />
        <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full max-w-[290px]" aria-hidden="true">
          <circle cx="90" cy="90" r="46" fill="none" stroke="#E5D2FA" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="160" cy="90" r="46" fill="#D7FF69" fillOpacity="0.14" stroke="#D7FF69" strokeWidth="1.6" />
          <circle cx="230" cy="90" r="46" fill="none" stroke="#D6F0F3" strokeWidth="1.5" />
          <circle cx="160" cy="90" r="10" fill="#D7FF69" />
          <circle cx="90" cy="90" r="6" fill="#E5D2FA" />
          <circle cx="230" cy="90" r="6" fill="#D6F0F3" />
        </svg>
      </div>
    );
  }

  // saas
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-canvas p-6",
        className
      )}
    >
      <div className="bg-subtle-grid absolute inset-0 opacity-70" />
      <svg viewBox="0 0 320 180" className="relative z-10 h-full w-full max-w-[290px]" aria-hidden="true">
        <rect x="26" y="34" width="80" height="112" rx="14" fill="#FFFFFF" stroke="#20221D" strokeWidth="1.3" />
        <rect x="120" y="22" width="80" height="136" rx="14" fill="#20221D" />
        <rect x="214" y="34" width="80" height="112" rx="14" fill="#FFFFFF" stroke="#20221D" strokeWidth="1.3" />
        <rect x="136" y="42" width="48" height="8" rx="4" fill="#D7FF69" />
        <rect x="136" y="62" width="40" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.4" />
        <circle cx="66" cy="64" r="12" fill="#E8F7C8" />
        <circle cx="254" cy="64" r="12" fill="#D6F0F3" />
      </svg>
    </div>
  );
}
