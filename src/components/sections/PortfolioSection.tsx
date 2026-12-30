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
      "[@media(min-width:1024px)_and_(min-height:700px)_and_(prefers-reduced-motion:no-preference)]:top-[84px]",
    zIndexClass: "z-[1]",
    surfaceClass: "border-[#CFE89B] bg-[#E8F7C8] text-ink",
    tone: "light",
    accentHex: "#D7FF69",
    sectorPillClass: "bg-ink text-white",
    checkBgClass: "bg-surface text-ink",
  },
  {
    stickyTopClass:
      "[@media(min-width:1024px)_and_(min-height:700px)_and_(prefers-reduced-motion:no-preference)]:top-[136px]",
    zIndexClass: "z-[2]",
    surfaceClass: "border-[#D8BFF7] bg-[#EFE3FD] text-ink",
    tone: "light",
    accentHex: "#E5D2FA",
    sectorPillClass: "bg-ink text-white",
    checkBgClass: "bg-surface text-ink",
  },
  {
    stickyTopClass:
      "[@media(min-width:1024px)_and_(min-height:700px)_and_(prefers-reduced-motion:no-preference)]:top-[188px]",
    zIndexClass: "z-[3]",
    surfaceClass: "border-[#B5E3E9] bg-[#DCF4F7] text-ink",
    tone: "light",
    accentHex: "#9EE8F0",
    sectorPillClass: "bg-ink text-white",
    checkBgClass: "bg-surface text-ink",
  },
];

const DESKTOP_STICKY_SLOT_BASE =
  "portfolio-stack-slot relative [@media(min-width:1024px)_and_(min-height:700px)_and_(prefers-reduced-motion:no-preference)]:sticky";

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
          isWide: "(min-width: 1024px)",
          isTall: "(min-height: 700px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isWide, isTall, reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          if (isWide && isTall) {
            const [card1, card2] = cards;
            const [scrim1, scrim2] = scrims;
            const [sentinel2, sentinel3] = sentinels;

            if (!card1 || !card2 || !sentinel2 || !sentinel3) return;

            gsap.set([card1, card2], {
              transformOrigin: "50% 0%",
              willChange: "transform",
            });

            // Card 01 recedes smoothly as Cards 02 and 03 glide upward over it.
            const tl1 = gsap.timeline({
              scrollTrigger: {
                trigger: sentinel2,
                start: "top 88%",
                endTrigger: sentinel3,
                end: "top 188px",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            });

            tl1.to(
              card1,
              {
                scale: 0.94,
                y: -8,
                ease: "none",
                duration: 1,
              },
              0
            );

            if (scrim1) {
              tl1.to(
                scrim1,
                {
                  opacity: 0.065,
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
                start: "top 88%",
                endTrigger: sentinel3,
                end: "top 188px",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            });

            tl2.to(
              card2,
              {
                scale: 0.97,
                y: -4,
                ease: "none",
                duration: 1,
              },
              0
            );

            if (scrim2) {
              tl2.to(
                scrim2,
                {
                  opacity: 0.05,
                  ease: "none",
                  duration: 1,
                },
                0
              );
            }
          } else {
            // Mobile, tablet, or short viewports: clean non-sticky scroll lift.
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
        <div className="portfolio-stack relative flex flex-col lg:pb-24">
          {FEATURED_PROJECTS.map((project: ProjectItem, idx: number) => {
            const theme = CARD_THEMES[idx] ?? CARD_THEMES[0];
            const isDark = theme.tone === "dark";

            return (
              <React.Fragment key={project.slug}>
                {idx > 0 && (
                  <>
                    <div
                      className="h-6 shrink-0 sm:h-8 lg:h-12"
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
                    DESKTOP_STICKY_SLOT_BASE,
                    theme.zIndexClass,
                    theme.stickyTopClass
                  )}
                >
                  <article
                    className={cn(
                      "portfolio-stack-card relative overflow-hidden rounded-[24px] border p-5 shadow-[0_-10px_30px_-18px_rgba(32,34,29,0.12),0_22px_50px_-26px_rgba(32,34,29,0.2)] sm:rounded-[34px] sm:p-8 lg:px-11 lg:pt-5 lg:pb-10",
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

                    {/* Stepped Top Header Strip — Stays Cleanly Visible When Next Card Stacks */}
                    <div
                      className={cn(
                        "flex min-h-10 flex-wrap items-center justify-between gap-3 border-b pb-4",
                        isDark ? "border-white/12" : "border-ink/10"
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={cn(
                            "font-heading text-xs font-bold tabular-nums",
                            isDark ? "text-lime" : "text-ink/70"
                          )}
                        >
                          {project.number}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 font-heading text-xs font-semibold",
                            theme.sectorPillClass
                          )}
                        >
                          {project.industry}
                        </span>
                        <span
                          className={cn(
                            "hidden text-xs font-medium sm:inline",
                            isDark ? "text-white/60" : "text-ink/65"
                          )}
                        >
                          {project.category}
                        </span>
                      </div>

                      <Button
                        variant={isDark ? "lime" : "default"}
                        size="sm"
                        className="h-9 px-4"
                        asChild
                      >
                        <Link href={`/work/${project.slug}`}>
                          View Case Study
                          <ArrowUpRight data-icon="inline-end" strokeWidth={1.85} />
                        </Link>
                      </Button>
                    </div>

                    {/* Clean 12-Column Split: Calm Plain-English Copy + Replaceable Image Placeholder */}
                    <div className="mt-6 grid grid-cols-1 items-center gap-7 sm:mt-8 lg:grid-cols-12 lg:gap-10">
                      {/* Left 5 Cols — Concise, Zero-Confusion Overview */}
                      <div className="flex flex-col gap-5 lg:col-span-5">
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
                            "type-body max-w-[44ch]",
                            isDark ? "text-white/78" : "text-ink/78"
                          )}
                        >
                          {project.summary}
                        </p>

                        {/* 3 Clear Highlights (Clean, Uncluttered) */}
                        <ul className="flex flex-col gap-3 pt-1">
                          {project.features.slice(0, 3).map((feat) => (
                            <li
                              key={feat}
                              className={cn(
                                "flex items-start gap-3 text-[0.95rem] font-medium",
                                isDark ? "text-white/95" : "text-ink"
                              )}
                            >
                              <span
                                className={cn(
                                  "mt-0.5 flex size-5.5 shrink-0 items-center justify-center rounded-full shadow-2xs",
                                  theme.checkBgClass
                                )}
                              >
                                <Check className="size-3.5" strokeWidth={2.5} />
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
