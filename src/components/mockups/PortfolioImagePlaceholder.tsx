import Image from "next/image";
import { ImagePlus, Monitor, Smartphone } from "lucide-react";
import { cn } from "cn";

import type { ProjectLayoutType } from "@/data/projects";

interface PortfolioImagePlaceholderProps {
  layout: ProjectLayoutType;
  tone: "light" | "dark";
  accentHex: string;
  projectNumber: string;
  placeholderTitle: string;
  placeholderHint: string;
  previewImage?: string;
  mobilePreviewImage?: string;
  alt: string;
}

export function PortfolioImagePlaceholder({
  layout,
  tone,
  accentHex,
  projectNumber,
  placeholderTitle,
  placeholderHint,
  previewImage,
  mobilePreviewImage,
  alt,
}: PortfolioImagePlaceholderProps) {
  const isDark = tone === "dark";

  if (layout === "desktop-mobile") {
    return (
      <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_132px] sm:gap-4 lg:grid-cols-[1fr_144px]">
        {/* Desktop Screenshot Slot */}
        <div
          className={cn(
            "flex flex-col overflow-hidden rounded-[20px] border",
            isDark
              ? "border-white/14 bg-[#22261F]"
              : "border-ink/10 bg-surface"
          )}
        >
          {/* Minimal Browser Chrome Bar */}
          <div
            className={cn(
              "flex items-center justify-between border-b px-3.5 py-2.5",
              isDark ? "border-white/10" : "border-border"
            )}
          >
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  "size-2 rounded-full",
                  isDark ? "bg-white/25" : "bg-border-strong"
                )}
              />
              <span
                className={cn(
                  "size-2 rounded-full",
                  isDark ? "bg-white/25" : "bg-border-strong"
                )}
              />
              <span
                className={cn(
                  "size-2 rounded-full",
                  isDark ? "bg-white/25" : "bg-border-strong"
                )}
              />
            </div>
            <span
              className={cn(
                "text-[0.68rem] font-medium tracking-wide",
                isDark ? "text-white/55" : "text-ink-subtle"
              )}
            >
              Desktop View · 16:10
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full flex-1 p-2.5 sm:p-4">
            {previewImage ? (
              <div className="relative h-full w-full overflow-hidden rounded-[12px]">
                <Image
                  src={previewImage}
                  alt={alt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 560px"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div
                className={cn(
                  "flex h-full w-full flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed px-3.5 py-4 text-center sm:gap-3 sm:px-4 sm:py-6",
                  isDark
                    ? "border-white/20 bg-white/[0.03]"
                    : "border-ink/15 bg-surface-warm/70"
                )}
              >
                <span
                  className="flex size-9 items-center justify-center rounded-xl text-ink sm:size-11 sm:rounded-2xl"
                  style={{ backgroundColor: accentHex }}
                >
                  <Monitor className="size-4.5 sm:size-5" strokeWidth={1.85} />
                </span>
                <div>
                  <p
                    className={cn(
                      "font-heading text-sm font-semibold",
                      isDark ? "text-white" : "text-ink"
                    )}
                  >
                    {placeholderTitle}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-xs",
                      isDark ? "text-white/60" : "text-ink-muted"
                    )}
                  >
                    {placeholderHint}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.7rem] font-medium",
                    isDark
                      ? "border-white/15 bg-white/[0.05] text-white/75"
                      : "border-border bg-surface text-ink-muted"
                  )}
                >
                  <ImagePlus className="size-3.5" />
                  Image Slot {projectNumber}A · Replaceable
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Companion Mobile Screenshot Slot */}
        <div
          className={cn(
            "hidden flex-col overflow-hidden rounded-[22px] border sm:flex",
            isDark
              ? "border-white/16 bg-[#22261F]"
              : "border-ink/12 bg-surface"
          )}
        >
          <div className="flex justify-center pt-2.5 pb-1.5">
            <span
              className={cn(
                "h-1.5 w-10 rounded-full",
                isDark ? "bg-white/20" : "bg-border-strong"
              )}
            />
          </div>

          <div className="relative flex-1 p-2.5">
            {mobilePreviewImage ? (
              <div className="relative h-full w-full overflow-hidden rounded-[12px]">
                <Image
                  src={mobilePreviewImage}
                  alt={`${alt} mobile view`}
                  fill
                  sizes="160px"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div
                className={cn(
                  "flex h-full w-full flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed px-2 text-center",
                  isDark
                    ? "border-white/20 bg-white/[0.03]"
                    : "border-ink/15 bg-surface-warm/70"
                )}
              >
                <span
                  className="flex size-9 items-center justify-center rounded-xl text-ink"
                  style={{ backgroundColor: accentHex }}
                >
                  <Smartphone className="size-4" strokeWidth={1.9} />
                </span>
                <p
                  className={cn(
                    "font-heading text-xs font-semibold",
                    isDark ? "text-white" : "text-ink"
                  )}
                >
                  Mobile App
                </p>
                <span
                  className={cn(
                    "text-[0.65rem] leading-tight",
                    isDark ? "text-white/55" : "text-ink-muted"
                  )}
                >
                  Slot {projectNumber}B
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Standard Clean 16:10 Browser Screenshot Placeholder Frame
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[20px] border shadow-[0_18px_40px_-28px_rgba(32,34,29,0.22)] sm:rounded-[24px]",
        isDark ? "border-white/14 bg-[#22261F]" : "border-ink/10 bg-surface"
      )}
    >
      {/* Minimal Studio Browser Header */}
      <div
        className={cn(
          "flex items-center justify-between border-b px-4 py-2.5",
          isDark ? "border-white/10" : "border-border"
        )}
      >
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "size-2.5 rounded-full",
              isDark ? "bg-white/20" : "bg-border-strong"
            )}
          />
          <span
            className={cn(
              "size-2.5 rounded-full",
              isDark ? "bg-white/20" : "bg-border-strong"
            )}
          />
          <span
            className={cn(
              "size-2.5 rounded-full",
              isDark ? "bg-white/20" : "bg-border-strong"
            )}
          />
        </div>
        <span
          className={cn(
            "text-[0.7rem] font-medium",
            isDark ? "text-white/55" : "text-ink-subtle"
          )}
        >
          Project {projectNumber} · Screenshot Preview
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full p-2.5 sm:p-5">
        {previewImage ? (
          <div className="relative h-full w-full overflow-hidden rounded-[14px]">
            <Image
              src={previewImage}
              alt={alt}
              fill
              sizes="(max-width: 1023px) 100vw, 680px"
              className="object-cover object-top"
            />
          </div>
        ) : (
          <div
            className={cn(
              "flex h-full w-full flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed px-3.5 py-4 text-center sm:gap-3.5 sm:rounded-[16px] sm:px-5 sm:py-7",
              isDark
                ? "border-white/20 bg-white/[0.03]"
                : "border-ink/15 bg-surface-warm/75"
            )}
          >
            <span
              className="flex size-9 items-center justify-center rounded-xl text-ink shadow-xs sm:size-12 sm:rounded-2xl"
              style={{ backgroundColor: accentHex }}
            >
              <ImagePlus className="size-4.5 sm:size-5" strokeWidth={1.85} />
            </span>

            <div className="max-w-xs">
              <p
                className={cn(
                  "font-heading text-base font-semibold tracking-[-0.015em]",
                  isDark ? "text-white" : "text-ink"
                )}
              >
                {placeholderTitle}
              </p>
              <p
                className={cn(
                  "mt-1 text-xs leading-relaxed sm:text-[0.8125rem]",
                  isDark ? "text-white/65" : "text-ink-muted"
                )}
              >
                {placeholderHint}
              </p>
            </div>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium",
                isDark
                  ? "border-white/15 bg-white/[0.06] text-white/80"
                  : "border-border bg-surface text-ink-muted"
              )}
            >
              Replaceable Image Slot · {projectNumber}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
