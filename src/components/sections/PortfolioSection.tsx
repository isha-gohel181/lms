"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PortfolioImagePlaceholder } from "@/components/mockups/PortfolioImagePlaceholder";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

if (typeof window !== "undefined") {
  ScrollTrigger.config({ ignoreMobileResize: true });
}

interface CardTheme {
  stickyTopClass: string;
  zIndexClass: string;
  surfaceClass: string;
  tone: "light" | "dark";
  accentHex: string;
  sectorPillClass: string;
  checkBgClass: string;
}

const CARD_THEMES: CardTheme[] = [
  {
    stickyTopClass:
      "[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:top-[76px] sm:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:top-[84px] lg:[@media(min-height:700px)_and_(prefers-reduced-motion:no-preference)]:top-[84px]",
    zIndexClass: "z-[1]",
    surfaceClass: "border-[#CFE89B] bg-[#E8F7C8] text-ink",
    tone: "light",
    accentHex: "#D7FF69",
    sectorPillClass: "bg-ink text-white",
    checkBgClass: "bg-surface text-ink",
  },
  {
    stickyTopClass:
      "[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:top-[124px] sm:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:top-[132px] lg:[@media(min-height:700px)_and_(prefers-reduced-motion:no-preference)]:top-[136px]",
    zIndexClass: "z-[2]",
    surfaceClass: "border-[#D8BFF7] bg-[#EFE3FD] text-ink",
    tone: "light",
    accentHex: "#E5D2FA",
    sectorPillClass: "bg-ink text-white",
    checkBgClass: "bg-surface text-ink",
  },
  {
    stickyTopClass:
      "[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:top-[172px] sm:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:top-[180px] lg:[@media(min-height:700px)_and_(prefers-reduced-motion:no-preference)]:top-[188px]",
    zIndexClass: "z-[3]",
    surfaceClass: "border-[#B5E3E9] bg-[#DCF4F7] text-ink",
    tone: "light",
    accentHex: "#9EE8F0",
    sectorPillClass: "bg-ink text-white",
    checkBgClass: "bg-surface text-ink",
  },
];

const STICKY_SLOT_BASE =
  "portfolio-stack-slot relative [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:sticky";

export function PortfolioSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const slots = Array.from(
        root.querySelectorAll<HTMLElement>(".portfolio-stack-slot")
      );
      const cards = Array.from(
        root.querySelectorAll<HTMLElement>(".portfolio-stack-card")
      );
      const scrims = Array.from(
        root.querySelectorAll<HTMLElement>(".portfolio-card-scrim")
      );
      const sentinels = Array.from(
        root.querySelectorAll<HTMLElement>(".portfolio-stack-sentinel")
      );

      let disposed = false;
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isTablet: "(min-width: 640px) and (max-width: 1023px)",
          canStack: "(min-height: 580px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, isTablet, canStack, reduceMotion } =
            context.conditions ?? {};
          if (reduceMotion) return;

          if (canStack) {
            const [card1, card2] = cards;
            const [scrim1, scrim2] = scrims;
            const [sentinel2, sentinel3] = sentinels;

            if (!card1 || !card2 || !sentinel2 || !sentinel3) return;

            const endOffset = isDesktop
              ? "top 188px"
              : isTablet
                ? "top 180px"
                : "top 172px";
            const card1Scale = isDesktop ? 0.94 : 0.93;
            const card1Y = isDesktop ? -8 : -6;
            const card2Scale = isDesktop ? 0.97 : 0.965;
            const card2Y = isDesktop ? -4 : -3;

            gsap.set([card1, card2], {
              transformOrigin: "50% 0%",
              willChange: "transform",
            });

            // Card 01 recedes smoothly as Cards 02 and 03 glide upward over it.
            const tl1 = gsap.timeline({
              scrollTrigger: {
                trigger: sentinel2,
                start: "top 92%",
                endTrigger: sentinel3,
                end: endOffset,
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            });

            tl1.to(
              card1,
              {
                scale: card1Scale,
                y: card1Y,
                ease: "none",
                duration: 1,
              },
              0
            );

            if (scrim1) {
              tl1.to(
                scrim1,
                {
                  opacity: 0.068,
                  ease: "none",
                  duration: 1,
                },
                0
              );
            }

            // Card 02 recedes smoothly as Card 03 glides upward over it.
            const tl2 = gsap.timeline({
              scrollTrigger: {
                trigger: sentinel3,
                start: "top 92%",
                endTrigger: sentinel3,
                end: endOffset,
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            });

            tl2.to(
              card2,
              {
                scale: card2Scale,
                y: card2Y,
                ease: "none",
                duration: 1,
              },
              0
            );

            if (scrim2) {
              tl2.to(
                scrim2,
                {
                  opacity: 0.052,
                  ease: "none",
                  duration: 1,
                },
                0
              );
            }
          } else {
            // Very short landscape viewports: clean non-sticky scroll lift.
            slots.forEach((slot, idx) => {
              const card = cards[idx];
              if (!card) return;

              gsap.fromTo(
                card,
                {
                  scale: 0.975,
                  y: 22,
                  transformOrigin: "50% 0%",
                },
                {
                  scale: 1,
                  y: 0,
                  ease: "none",
                  scrollTrigger: {
                    trigger: slot,
                    start: "top 92%",
                    end: "top 50%",
                    scrub: 0.35,
                    invalidateOnRefresh: true,
                  },
                }
              );
            });
          }
        }
      );

      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!disposed) {
            ScrollTrigger.refresh();
          }
        });
      }

      return () => {
        disposed = true;
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Calm, Clean Section Header */}
        <div className="mb-8 flex flex-col gap-4 px-1.5 sm:mb-12 sm:px-2 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Our Work"
            heading={
              <>
                Real platforms.{" "}
                <span className="type-serif-accent font-normal">Clean</span>{" "}
                engineering.
              </>
            }
            description="Scroll through three clear examples of the learning platforms we build — each ready for your live project screenshots."
          />

          <span className="w-fit shrink-0 rounded-full border border-dashed border-border-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted">
            3 Sample Showcases · Image Slots Ready
          </span>
        </div>

        {/* Distinct-Color Stepped Sticky Scroll Stack */}
        <div className="portfolio-stack relative flex flex-col pb-14 sm:pb-20 lg:pb-24">
          {FEATURED_PROJECTS.map((project: ProjectItem, idx: number) => {
            const theme = CARD_THEMES[idx] ?? CARD_THEMES[0];
            const isDark = theme.tone === "dark";

            return (
              <React.Fragment key={project.slug}>
                {idx > 0 && (
                  <>
                    <div
                      className="h-10 shrink-0 sm:h-12"
                      aria-hidden="true"
                    />
                    <div
                      className="portfolio-stack-sentinel pointer-events-none h-0 w-full shrink-0"
                      aria-hidden="true"
                    />
                  </>
                )}

                <div
                  className={cn(
                    STICKY_SLOT_BASE,
                    theme.zIndexClass,
                    theme.stickyTopClass
                  )}
                >
                  <article
                    className={cn(
                      "portfolio-stack-card relative overflow-hidden rounded-[22px] border px-4 pt-3 pb-4 shadow-[0_-10px_30px_-18px_rgba(32,34,29,0.14),0_22px_50px_-26px_rgba(32,34,29,0.22)] sm:rounded-[34px] sm:p-8 lg:px-11 lg:pt-5 lg:pb-10",
                      theme.surfaceClass
                    )}
                  >
                    {/* Subtle Receding Depth Scrim (Animated by ScrollTrigger on Layers 01 & 02) */}
                    {idx < FEATURED_PROJECTS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="portfolio-card-scrim pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-[#181A16] opacity-0"
                      />
                    )}

                    {/* Stepped Top Header Strip — Single Line on Mobile So Previous Cards Peek Cleanly */}
                    <div
                      className={cn(
                        "flex min-h-9 flex-nowrap items-center justify-between gap-2 border-b pb-3 sm:min-h-10 sm:gap-3 sm:pb-4",
                        isDark ? "border-white/12" : "border-ink/10"
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                        <span
                          className={cn(
                            "shrink-0 font-heading text-xs font-bold tabular-nums",
                            isDark ? "text-lime" : "text-ink/70"
                          )}
                        >
                          {project.number}
                        </span>
                        <span
                          className={cn(
                            "truncate rounded-full px-2.5 py-1 font-heading text-[0.68rem] font-semibold sm:px-3 sm:text-xs",
                            theme.sectorPillClass
                          )}
                        >
                          {project.industry}
                        </span>
                        <span
                          className={cn(
                            "hidden truncate text-xs font-medium md:inline",
                            isDark ? "text-white/60" : "text-ink/65"
                          )}
                        >
                          {project.category}
                        </span>
                      </div>

                      <Button
                        variant={isDark ? "lime" : "default"}
                        size="sm"
                        className="h-8 shrink-0 px-3 text-xs sm:h-9 sm:px-4"
                        asChild
                      >
                        <Link href={`/work/${project.slug}`}>
                          <span>
                            <span className="hidden sm:inline">View </span>
                            Case Study
                          </span>
                          <ArrowUpRight data-icon="inline-end" strokeWidth={1.85} />
                        </Link>
                      </Button>
                    </div>

                    {/* Clean 12-Column Split: Calm Plain-English Copy + Replaceable Image Placeholder */}
                    <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:mt-8 sm:gap-7 lg:grid-cols-12 lg:gap-10">
                      {/* Left 5 Cols — Concise, Zero-Confusion Overview */}
                      <div className="flex flex-col gap-3 sm:gap-5 lg:col-span-5">
                        <h3
                          className={cn(
                            "type-project",
                            isDark ? "text-white" : "text-ink"
                          )}
                        >
                          {project.title}
                        </h3>

                        <p
                          className={cn(
                            "text-[0.92rem] leading-relaxed sm:type-body max-w-[44ch]",
                            isDark ? "text-white/78" : "text-ink/78"
                          )}
                        >
                          {project.summary}
                        </p>

                        {/* 3 Clear Highlights (Clean, Uncluttered) */}
                        <ul className="flex flex-col gap-2 sm:gap-3 sm:pt-1">
                          {project.features.slice(0, 3).map((feat) => (
                            <li
                              key={feat}
                              className={cn(
                                "flex items-start gap-2.5 text-[0.86rem] leading-snug font-medium sm:gap-3 sm:text-[0.95rem]",
                                isDark ? "text-white/95" : "text-ink"
                              )}
                            >
                              <span
                                className={cn(
                                  "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full shadow-2xs sm:size-5.5",
                                  theme.checkBgClass
                                )}
                              >
                                <Check className="size-3 sm:size-3.5" strokeWidth={2.5} />
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Right 7 Cols — Dedicated Replaceable Image Placeholder Frame */}
                      <div className="lg:col-span-7">
                        <PortfolioImagePlaceholder
                          layout={project.layout}
                          tone={theme.tone}
                          accentHex={theme.accentHex}
                          projectNumber={project.number}
                          placeholderTitle={project.placeholderTitle}
                          placeholderHint={project.placeholderHint}
                          previewImage={project.previewImage}
                          mobilePreviewImage={project.mobilePreviewImage}
                          alt={project.title}
                        />
                      </div>
                    </div>
                  </article>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
