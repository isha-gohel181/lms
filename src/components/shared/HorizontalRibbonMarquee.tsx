"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface RibbonMarqueeItem {
  label: string;
  accent?: boolean;
}

interface HorizontalRibbonMarqueeProps {
  items: RibbonMarqueeItem[];
  tone?: "charcoal" | "lime" | "surface";
  duration?: number;
  ariaLabel?: string;
  className?: string;
}

const TONE_STYLES = {
  charcoal: {
    bar: "border-y border-white/10 bg-charcoal text-white",
    accentText: "text-lime",
    diamond: "text-lime",
    edgeFadeLeft: "from-charcoal",
    edgeFadeRight: "from-charcoal",
  },
  lime: {
    bar: "border-y border-[#C7E663] bg-lime text-ink",
    accentText: "text-ink",
    diamond: "text-ink",
    edgeFadeLeft: "from-lime",
    edgeFadeRight: "from-lime",
  },
  surface: {
    bar: "border-y border-border bg-surface text-ink",
    accentText: "text-ink",
    diamond: "text-[#79B21D]",
    edgeFadeLeft: "from-surface",
    edgeFadeRight: "from-surface",
  },
} as const;

export function HorizontalRibbonMarquee({
  items,
  tone = "charcoal",
  duration = 32,
  ariaLabel = "Core LMS development capabilities marquee",
  className,
}: HorizontalRibbonMarqueeProps) {
  const sectionRef = React.useRef<HTMLDivElement | null>(null);
  const beltRef = React.useRef<HTMLDivElement | null>(null);
  const tweenRef = React.useRef<gsap.core.Tween | null>(null);

  const styles = TONE_STYLES[tone];

  // Double items inside each half-track so even ultrawide screens stay completely seamless
  const trackItems = React.useMemo(() => [...items, ...items], [items]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          finePointer: "(hover: hover) and (pointer: fine)",
        },
        (context) => {
          const { reduceMotion, finePointer } = context.conditions ?? {};
          const belt = beltRef.current;
          if (!belt) return;

          if (reduceMotion) {
            gsap.set(belt, { xPercent: 0 });
            return;
          }

          // Infinite pixel-seamless horizontal loop across the exact 50% half-belt
          const loop = gsap.to(belt, {
            xPercent: -50,
            duration,
            ease: "none",
            repeat: -1,
          });
          tweenRef.current = loop;

          // Subtle scroll-velocity speed boost that eases smoothly back to 1x
          let resetTimer: gsap.core.Tween | null = null;
          const st = ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const speedBoost = Math.min(Math.abs(self.getVelocity()) / 700, 1.8);
              const targetScale = 1 + speedBoost;
              gsap.to(loop, {
                timeScale: targetScale,
                duration: 0.2,
                overwrite: "auto",
              });
              if (resetTimer) resetTimer.kill();
              resetTimer = gsap.delayedCall(0.18, () => {
                gsap.to(loop, {
                  timeScale: 1,
                  duration: 0.75,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              });
            },
          });

          // Gentle slow-down on desktop pointer hover for comfortable scanning
          const container = sectionRef.current;
          const onEnter = () => {
            if (!finePointer) return;
            gsap.to(loop, { timeScale: 0.28, duration: 0.35, overwrite: "auto" });
          };
          const onLeave = () => {
            if (!finePointer) return;
            gsap.to(loop, { timeScale: 1, duration: 0.45, overwrite: "auto" });
          };

          if (finePointer && container) {
            container.addEventListener("mouseenter", onEnter);
            container.addEventListener("mouseleave", onLeave);
          }

          return () => {
            if (resetTimer) resetTimer.kill();
            st.kill();
            loop.kill();
            tweenRef.current = null;
            if (finePointer && container) {
              container.removeEventListener("mouseenter", onEnter);
              container.removeEventListener("mouseleave", onLeave);
            }
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [duration] }
  );

  const renderTrack = (isClone: boolean) => (
    <div
      aria-hidden={isClone || undefined}
      className="flex shrink-0 items-center"
    >
      {trackItems.map((item, idx) => (
        <div
          key={`${item.label}-${idx}`}
          className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9"
        >
          <span
            className={cn(
              "whitespace-nowrap tracking-[-0.02em]",
              item.accent
                ? cn(
                    "type-serif-accent text-[1.4rem] leading-none sm:text-[1.95rem] lg:text-[2.25rem]",
                    styles.accentText
                  )
                : "font-heading text-[1.0625rem] font-medium leading-none sm:text-[1.375rem] lg:text-[1.625rem]"
            )}
          >
            {item.label}
          </span>

          {/* Crisp 4-point editorial diamond separator */}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
            className={cn("size-2.5 shrink-0 sm:size-3", styles.diamond)}
          >
            <path d="M6 0L7.55 4.45L12 6L7.55 7.55L6 12L4.45 7.55L0 6L4.45 4.45L6 0Z" />
          </svg>
        </div>
      ))}
    </div>
  );

  return (
    <div
      ref={sectionRef}
      role="region"
      aria-label={ariaLabel}
      className={cn("relative w-full overflow-hidden py-1 sm:py-2", className)}
    >
      <div className={cn("relative overflow-hidden py-4 sm:py-5", styles.bar)}>
        {/* Subtle edge fades */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r to-transparent sm:w-20",
            styles.edgeFadeLeft
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l to-transparent sm:w-20",
            styles.edgeFadeRight
          )}
        />

        {/* Animated dual-track belt */}
        <div
          ref={beltRef}
          className="flex w-max items-center"
          style={{ willChange: "transform" }}
        >
          {renderTrack(false)}
          {renderTrack(true)}
        </div>
      </div>
    </div>
  );
}
