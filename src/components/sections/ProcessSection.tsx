"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProcessPhaseVisual } from "@/components/mockups/ProcessPhaseVisuals";
import { DEVELOPMENT_PROCESS } from "@/data/company";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PhaseStyleMeta {
  surfaceClass: string;
  activeBorderClass: string;
  badgeClass: string;
  isDark: boolean;
  alignRight: boolean;
  dotAccent: string;
}

const PHASE_STYLES: Record<string, PhaseStyleMeta> = {
  "01": {
    surfaceClass: "bg-[#F4FAEA]",
    activeBorderClass: "border-[#9BC44D]",
    badgeClass: "bg-[#E8F7C8] text-ink",
    isDark: false,
    alignRight: false,
    dotAccent: "#D7FF69",
  },
  "02": {
    surfaceClass: "bg-[#F8F3FE]",
    activeBorderClass: "border-[#BCA0EC]",
    badgeClass: "bg-[#EFE3FD] text-ink",
    isDark: false,
    alignRight: true,
    dotAccent: "#E5D2FA",
  },
  "03": {
    surfaceClass: "bg-[#EFFAFB]",
    activeBorderClass: "border-[#78CDD8]",
    badgeClass: "bg-[#DCF4F7] text-ink",
    isDark: false,
    alignRight: false,
    dotAccent: "#9EE8F0",
  },
  "04": {
    surfaceClass: "bg-[#FFF7EA]",
    activeBorderClass: "border-[#E3B76B]",
    badgeClass: "bg-[#FEF1DC] text-ink",
    isDark: false,
    alignRight: true,
    dotAccent: "#FFD9A0",
  },
  "05": {
    surfaceClass: "bg-charcoal text-white",
    activeBorderClass: "border-lime/65",
    badgeClass: "bg-lime text-ink",
    isDark: true,
    alignRight: false,
    dotAccent: "#D7FF69",
  },
};

export function ProcessSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const zigStageRef = React.useRef<HTMLDivElement | null>(null);
  const basePathRef = React.useRef<SVGPathElement | null>(null);
  const progressPathRef = React.useRef<SVGPathElement | null>(null);

  const [activePhase, setActivePhase] = React.useState<number>(0);
  const [svgState, setSvgState] = React.useState<{
    w: number;
    h: number;
    d: string;
  }>({ w: 0, h: 0, d: "" });

  // Measure actual DOM positions of the 5 phase anchor dots to draw a mathematically exact S-wave zig-zag path
  const measureConnectorPath = React.useCallback(() => {
    const stage = zigStageRef.current;
    if (!stage) return;

    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width < 100 || stageRect.height < 100) return;

    const anchors = Array.from(
      stage.querySelectorAll<HTMLElement>(".process-node-anchor")
    );
    if (anchors.length < 2) return;

    const points = anchors.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2,
      };
    });

    let pathD = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const midY = (prev.y + curr.y) / 2;
      pathD += ` C ${prev.x.toFixed(1)} ${midY.toFixed(1)}, ${curr.x.toFixed(1)} ${midY.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }

    setSvgState({
      w: Math.round(stageRect.width),
      h: Math.round(stageRect.height),
      d: pathD,
    });
  }, []);

  React.useEffect(() => {
    measureConnectorPath();
    const stage = zigStageRef.current;
    if (!stage) return;

    const ro = new ResizeObserver(() => measureConnectorPath());
    ro.observe(stage);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => measureConnectorPath());
    }

    return () => ro.disconnect();
  }, [measureConnectorPath]);

  // Animate the curved S-wave SVG stroke as the user scrolls naturally (no pinning)
  useGSAP(
    () => {
      const stage = zigStageRef.current;
      const progPath = progressPathRef.current;
      if (!stage || !progPath || !svgState.d) return;

      const totalLength = progPath.getTotalLength();
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (!isDesktop) return;

          if (reduceMotion) {
            gsap.set(progPath, {
              strokeDasharray: totalLength,
              strokeDashoffset: 0,
            });
            return;
          }

          gsap.set(progPath, {
            strokeDasharray: totalLength,
            strokeDashoffset: totalLength,
          });

          gsap.to(progPath, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 68%",
              end: "bottom 96%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [svgState.d], revertOnUpdate: true }
  );

  // Active phase tracking + subtle editorial zig-zag panel entrances + mobile vertical rail fill
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Mobile / tablet straight vertical progress rail
        gsap.fromTo(
          ".process-mobile-rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-zig-stage",
              start: "top 72%",
              end: "bottom 75%",
              scrub: 0.5,
            },
          }
        );

        // Staggered subtle horizontal zig-zag reveals per panel
        const panels = gsap.utils.toArray<HTMLElement>(".process-phase-panel");
        panels.forEach((panel, idx) => {
          const isRightOffset = idx % 2 === 1;
          gsap.from(panel, {
            autoAlpha: 0,
            y: 24,
            x: isRightOffset ? 18 : -18,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: panel,
              start: "top 86%",
              once: true,
            },
          });
        });
      });

      // Active phase ScrollTriggers run cleanly even with reduced motion
      const panels = gsap.utils.toArray<HTMLElement>(".process-phase-panel");
      panels.forEach((panel, idx) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top 62%",
          end: "bottom 42%",
          onEnter: () => setActivePhase(idx),
          onEnterBack: () => setActivePhase(idx),
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const jumpToPhase = (phaseNum: string, idx: number) => {
    setActivePhase(idx);
    const el = document.getElementById(`process-phase-${phaseNum}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px] rounded-[22px] border border-border bg-surface px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT — Sticky Editorial Introduction + Interactive 01 -> 05 Stepper */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <SectionHeader
              eyebrow="Development Process"
              heading={
                <>
                  From the first idea to a platform{" "}
                  <span className="type-serif-accent font-normal">ready</span>{" "}
                  to scale.
                </>
              }
              description="Five structured phases that remove ambiguity from custom LMS engineering — giving your academic and business stakeholders full visibility from scoping through post-launch support."
            />

            {/* Live Interactive Phase Navigator (Desktop & Tablet) */}
            <nav
              aria-label="Project development phases"
              className="mt-7 hidden rounded-[20px] border border-border bg-surface-warm p-3.5 sm:block"
            >
              <div className="mb-2.5 flex items-center justify-between px-2">
                <span className="type-eyebrow text-[0.68rem] text-ink-muted">
                  Journey Progress
                </span>
                <span className="font-heading text-xs font-semibold tabular-nums text-ink">
                  0{activePhase + 1} / 0{DEVELOPMENT_PROCESS.length}
                </span>
              </div>

              <ol className="flex flex-col gap-1">
                {DEVELOPMENT_PROCESS.map((step, idx) => {
                  const isCurrent = idx === activePhase;
                  const isCompleted = idx < activePhase;
                  return (
                    <li key={step.number}>
                      <button
                        type="button"
                        onClick={() => jumpToPhase(step.number, idx)}
                        aria-current={isCurrent ? "step" : undefined}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-2.5 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                          isCurrent
                            ? "bg-ink text-white"
                            : "text-ink-muted hover:bg-canvas hover:text-ink"
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-6 shrink-0 items-center justify-center rounded-full font-heading text-[0.68rem] font-bold tabular-nums transition-colors",
                            isCurrent
                              ? "bg-lime text-ink"
                              : isCompleted
                                ? "bg-soft-green text-ink"
                                : "border border-border-strong bg-surface text-ink-muted"
                          )}
                        >
                          {step.number}
                        </span>
                        <span className="truncate font-heading text-[0.8125rem] font-medium">
                          {step.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className="mt-5 rounded-2xl border border-border bg-canvas/75 p-5">
              <p className="type-eyebrow text-ink-muted">Transparent Cadence</p>
              <p className="type-supporting mt-2 text-ink">
                Every sprint ships to a live staging environment where your
                instructors, coordinators, and leadership can test real
                workflows early.
              </p>
            </div>
          </div>

          {/* RIGHT — Editorial Zig-Zag 5-Phase Journey with Dynamic Curved S-Wave Path */}
          <div
            ref={zigStageRef}
            className="process-zig-stage relative pl-7 sm:pl-11 lg:col-span-8 lg:pl-0"
          >
            {/* Mobile / Tablet Straight Progress Rail */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-2.5 w-0.5 bg-border sm:left-4 lg:hidden"
            />
            <div
              aria-hidden="true"
              className="process-mobile-rail-fill absolute top-6 bottom-6 left-2.5 w-0.5 origin-top bg-ink sm:left-4 lg:hidden"
              style={{ willChange: "transform" }}
            />

            {/* Desktop Dynamically Measured Curved Zig-Zag S-Wave Connector */}
            {svgState.d && (
              <svg
                aria-hidden="true"
                width={svgState.w}
                height={svgState.h}
                viewBox={`0 0 ${svgState.w} ${svgState.h}`}
                fill="none"
                className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
              >
                {/* Hairline Base Curve */}
                <path
                  ref={basePathRef}
                  d={svgState.d}
                  stroke="#D6DACF"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                {/* Scroll-Drawn Active Charcoal Progress Curve */}
                <path
                  ref={progressPathRef}
                  d={svgState.d}
                  stroke="#20221D"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            )}

            <ol className="relative z-10 flex flex-col gap-7 sm:gap-9 lg:gap-12">
              {DEVELOPMENT_PROCESS.map((step, idx) => {
                const meta = PHASE_STYLES[step.number] ?? PHASE_STYLES["01"];
                const isCurrent = idx === activePhase;
                const isPassed = idx < activePhase;

                return (
                  <li
                    key={step.number}
                    id={`process-phase-${step.number}`}
                    data-active={isCurrent ? "true" : "false"}
                    className={cn(
                      "process-phase-panel scroll-mt-28 relative w-full transition-[transform,opacity] duration-300",
                      "lg:w-[86%]",
                      meta.alignRight ? "lg:ml-auto" : "lg:mr-auto"
                    )}
                  >
                    {/* Mobile / Tablet Rail Anchor Dot */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-7 -left-[29px] flex size-6 items-center justify-center rounded-full border-2 font-heading text-[0.62rem] font-bold transition-colors sm:-left-[44px] sm:size-7 lg:hidden",
                        isCurrent
                          ? "border-ink bg-lime text-ink shadow-[0_0_0_4px_rgba(215,255,105,0.45)]"
                          : isPassed
                            ? "border-ink bg-soft-green text-ink"
                            : "border-border-strong bg-surface text-ink-muted"
                      )}
                    >
                      {step.number}
                    </span>

                    {/* Desktop Zig-Zag Outer S-Wave Anchor Node */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "process-node-anchor absolute top-10 z-20 hidden size-8 items-center justify-center rounded-full border-2 font-heading text-[0.68rem] font-bold transition-[background-color,border-color,color,box-shadow,transform] duration-300 lg:flex",
                        meta.alignRight ? "-left-11" : "-right-11",
                        isCurrent
                          ? "scale-110 border-ink bg-lime text-ink shadow-[0_0_0_6px_rgba(215,255,105,0.42)]"
                          : isPassed
                            ? "border-ink bg-ink text-lime"
                            : "border-border-strong bg-surface text-ink-muted"
                      )}
                    >
                      {step.number}
                    </span>

                    {/* Editorial Phase Content Panel */}
                    <article
                      className={cn(
                        "relative overflow-hidden rounded-[22px] border p-5 transition-[border-color,box-shadow] duration-300 sm:rounded-[28px] sm:p-7 lg:p-8",
                        meta.surfaceClass,
                        isCurrent
                          ? cn(
                              meta.activeBorderClass,
                              meta.isDark
                                ? "shadow-[0_24px_54px_-24px_rgba(24,26,22,0.48)]"
                                : "shadow-[0_20px_48px_-26px_rgba(32,34,29,0.22)]"
                            )
                          : meta.isDark
                            ? "border-white/12"
                            : "border-border"
                      )}
                    >
                      {/* Oversized Subtle Editorial Serif Watermark Numeral */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute -top-2 right-4 font-serif text-[3.75rem] leading-none italic select-none sm:text-[4.6rem]",
                          meta.isDark
                            ? "text-white/[0.06]"
                            : "text-ink/[0.055]"
                        )}
                      >
                        {step.number}
                      </span>

                      <div className="relative z-10 flex flex-col gap-4">
                        {/* Phase Metadata Header */}
                        <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pr-16">
                          <span
                            className={cn(
                              "inline-flex items-center gap-2 rounded-full px-3 py-1 font-heading text-xs font-bold tracking-[0.02em]",
                              meta.badgeClass
                            )}
                          >
                            <span
                              className="size-1.5 rounded-full"
                              style={{
                                backgroundColor: meta.isDark
                                  ? "#181A16"
                                  : "#20221D",
                              }}
                            />
                            Phase {step.number}
                          </span>
                          <span
                            className={cn(
                              "text-xs font-medium",
                              meta.isDark ? "text-white/65" : "text-ink-muted"
                            )}
                          >
                            {step.summary}
                          </span>
                        </div>

                        {/* Title & Description */}
                        <div className="pr-2 sm:pr-12">
                          <h3
                            className={cn(
                              "type-service",
                              meta.isDark ? "text-white" : "text-ink"
                            )}
                          >
                            {step.title}
                          </h3>
                          <p
                            className={cn(
                              "type-body mt-2",
                              meta.isDark ? "text-white/80" : "text-ink-muted"
                            )}
                          >
                            {step.details}
                          </p>
                        </div>

                        {/* Bespoke Minimal Phase Visual Diagram */}
                        <ProcessPhaseVisual
                          phaseNumber={step.number}
                          isActive={isCurrent || isPassed}
                        />

                        {/* Preserved Deliverable Pills */}
                        <div className="flex flex-wrap gap-2 pt-0.5">
                          {step.deliverables.map((del) => (
                            <Badge
                              key={del}
                              variant={meta.isDark ? "charcoal" : "outline"}
                              className={cn(
                                "rounded-full px-3 py-1 text-xs font-medium",
                                meta.isDark
                                  ? "border-white/15 bg-white/[0.06] text-white/90"
                                  : "border-ink/12 bg-surface text-ink"
                              )}
                            >
                              {del}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
