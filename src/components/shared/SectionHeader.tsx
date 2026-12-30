import * as React from "react";
import { cn } from "cn";

interface SectionHeaderProps {
  eyebrow?: string;
  heading: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  headingSize?: "section" | "subheading";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
  align = "left",
  tone = "light",
  headingSize = "section",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCentered ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1.5",
            isDark
              ? "border-white/12 bg-white/5 text-white/75"
              : "border-border bg-surface-warm text-ink-muted"
          )}
        >
          <span
            className="size-1.5 rounded-full bg-lime ring-2 ring-lime/30"
            aria-hidden="true"
          />
          <span className="type-eyebrow">{eyebrow}</span>
        </div>
      )}

      <h2
        className={cn(
          headingSize === "section" ? "type-section" : "type-subheading",
          isDark ? "text-white" : "text-ink"
        )}
      >
        {heading}
      </h2>

      {description && (
        <p
          className={cn(
            "type-body max-w-[56ch]",
            isDark ? "text-white/70" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
