"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CurvedWaveMarqueeProps {
  phrases: string[];
  tone?: "lime" | "charcoal";
  duration?: number;
  ariaLabel?: string;
  className?: string;
}

/**
 * C1-continuous periodic sinusoidal cubic-Bézier wave spanning x = -2400..2400
 * (6 identical 800-unit periods). Starting at x = -2400 allows positive-only
 * startOffset animation (+unitLen -> 0) for 100% cross-browser seamless looping
 * across Chrome, Firefox, and Safari/iOS without negative startOffset quirks.
 */
const WAVE_PATH_D =
  "M -2400 118 " +
  "C -2267 54, -2133 54, -2000 118 " +
  "S -1733 182, -1600 118 " +
  "S -1333 54, -1200 118 " +
  "S -933 182, -800 118 " +
  "S -533 54, -400 118 " +
  "S -133 182, 0 118 " +
  "S 267 54, 400 118 " +
  "S 667 182, 800 118 " +
  "S 1067 54, 1200 118 " +
  "S 1467 182, 1600 118 " +
  "S 1867 54, 2000 118 " +
  "S 2267 182, 2400 118";

const GHOST_WAVE_D =
  "M -800 124 " +
  "C -667 186, -533 186, -400 124 " +
  "S -133 62, 0 124 " +
  "S 267 186, 400 124 " +
  "S 667 62, 800 124 " +
  "S 1067 186, 1200 124 " +
  "S 1467 62, 1600 124 " +
  "S 1867 186, 2000 124 " +
  "S 2267 62, 2400 124";

export function CurvedWaveMarquee({
  phrases,
  tone = "lime",
  duration = 28,
  ariaLabel = "Learning platform engineering rhythm",
  className,
}: CurvedWaveMarqueeProps) {
  const pathId = React.useId().replace(/:/g, "");
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const svgWrapRef = React.useRef<HTMLDivElement | null>(null);
  const textPathRef = React.useRef<SVGTextPathElement | null>(null);
  const measureRef = React.useRef<SVGTextElement | null>(null);

  const unitString = React.useMemo(
    () => `${phrases.join("   ✦   ")}   ✦   `,
    [phrases]
  );

  // Repeat enough copies to pack the entire 4800-unit wave path plus loop margin
  const repeatedText = React.useMemo(() => unitString.repeat(8), [unitString]);

  useGSAP(
    () => {
      let disposed = false;
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          finePointer: "(hover: hover) and (pointer: fine)",
        },
        (context) => {
          const { reduceMotion, finePointer } = context.conditions ?? {};
          const textPath = textPathRef.current;
          const measureEl = measureRef.current;
          if (!textPath || !measureEl) return;

          if (reduceMotion) {
            textPath.setAttribute("startOffset", "420");
            return;
          }

          let loopTween: gsap.core.Tween | null = null;
          let stVelocity: ScrollTrigger | null = null;
          let stFloat: gsap.core.Tween | null = null;
          let resetCall: gsap.core.Tween | null = null;
          const container = containerRef.current;

          const onEnter = () => {
            if (!finePointer || !loopTween) return;
            gsap.to(loopTween, { timeScale: 0.3, duration: 0.35, overwrite: "auto" });
          };
          const onLeave = () => {
            if (!finePointer || !loopTween) return;
            gsap.to(loopTween, { timeScale: 1, duration: 0.45, overwrite: "auto" });
          };

          const initWaveAnimation = () => {
            if (disposed || !textPathRef.current || !measureRef.current) return;

            const rawLen = measureRef.current.getComputedTextLength();
            // Clamp inside safe positive runway (path starts 2400px left of visible x=0)
            const safeUnitLen =
              rawLen > 120 && rawLen < 2100 ? rawLen : Math.min(rawLen || 1200, 2000);

            const proxy = { offset: safeUnitLen };
            textPathRef.current.setAttribute("startOffset", `${safeUnitLen.toFixed(2)}`);

            loopTween = gsap.to(proxy, {
              offset: 0,
              duration,
              ease: "none",
              repeat: -1,
              onUpdate: () => {
                textPathRef.current?.setAttribute(
                  "startOffset",
                  `${proxy.offset.toFixed(2)}`
                );
              },
            });

            if (container) {
              // Subtle scroll-responsive velocity flow along the curve
              stVelocity = ScrollTrigger.create({
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                onUpdate: (self) => {
                  if (!loopTween) return;
                  const boost = Math.min(Math.abs(self.getVelocity()) / 750, 1.6);
                  gsap.to(loopTween, {
                    timeScale: 1 + boost,
                    duration: 0.22,
                    overwrite: "auto",
                  });
                  if (resetCall) resetCall.kill();
                  resetCall = gsap.delayedCall(0.18, () => {
                    if (!loopTween) return;
                    gsap.to(loopTween, {
                      timeScale: 1,
                      duration: 0.8,
                      ease: "power2.out",
                      overwrite: "auto",
                    });
                  });
                },
              });

              // Subtle vertical scroll drift on the wave ribbon
              if (svgWrapRef.current) {
                stFloat = gsap.fromTo(
                  svgWrapRef.current,
                  { y: -8 },
                  {
                    y: 8,
                    ease: "none",
                    scrollTrigger: {
                      trigger: container,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: 0.7,
                    },
                  }
                );
              }

              if (finePointer) {
                container.addEventListener("mouseenter", onEnter);
                container.addEventListener("mouseleave", onLeave);
              }
            }
          };

          if (typeof document !== "undefined" && document.fonts?.ready) {
            document.fonts.ready.then(initWaveAnimation);
          } else {
            initWaveAnimation();
          }

          return () => {
            disposed = true;
            if (resetCall) resetCall.kill();
            if (stVelocity) stVelocity.kill();
            if (stFloat) stFloat.kill();
            if (loopTween) loopTween.kill();
            if (finePointer && container) {
              container.removeEventListener("mouseenter", onEnter);
              container.removeEventListener("mouseleave", onLeave);
            }
          };
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [unitString, duration] }
  );

  const isLime = tone === "lime";

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "relative w-full overflow-hidden py-3 select-none sm:py-5 lg:py-7",
        className
      )}
    >
      {/* Accessible static text summary for screen readers */}
      <span className="sr-only">{phrases.join(", ")}</span>

      <div ref={svgWrapRef} style={{ willChange: "transform" }}>
        <svg
          viewBox="0 0 1600 236"
          preserveAspectRatio="xMidYMid slice"
          className="block h-[126px] w-full sm:h-[168px] lg:h-[214px]"
          aria-hidden="true"
        >
          <defs>
            <path id={`wave-path-${pathId}`} d={WAVE_PATH_D} fill="none" />
          </defs>

          {/* Subtle opposing dashed wave echo for editorial depth */}
          <path
            d={GHOST_WAVE_D}
            fill="none"
            stroke="#20221D"
            strokeOpacity="0.09"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />

          {/* Soft silhouette shadow beneath the sculpted ribbon */}
          <path
            d={WAVE_PATH_D}
            fill="none"
            stroke="#20221D"
            strokeOpacity="0.08"
            strokeWidth="66"
            transform="translate(0, 7)"
          />

          {/* Crisp hairline outer contour border */}
          <path
            d={WAVE_PATH_D}
            fill="none"
            stroke={isLime ? "#20221D" : "#D7FF69"}
            strokeOpacity={isLime ? "0.14" : "0.28"}
            strokeWidth="64"
          />

          {/* Primary solid wave ribbon body */}
          <path
            d={WAVE_PATH_D}
            fill="none"
            stroke={isLime ? "#D7FF69" : "#181A16"}
            strokeWidth="61"
          />

          {/* Hidden unit-measurement text (identical font metrics) */}
          <text
            ref={measureRef}
            x="-9999"
            y="-9999"
            opacity="0"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "21px",
              fontWeight: 500,
              letterSpacing: "0.02em",
            }}
          >
            {unitString}
          </text>

          {/* Flowing typography bound smoothly along the SVG wave curve */}
          <text
            dy="7.5"
            fill={isLime ? "#20221D" : "#FFFFFF"}
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "21px",
              fontWeight: 500,
              letterSpacing: "0.02em",
            }}
          >
            <textPath
              ref={textPathRef}
              href={`#wave-path-${pathId}`}
              startOffset="420"
            >
              {repeatedText}
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}
