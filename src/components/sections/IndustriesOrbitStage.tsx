"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight } from "lucide-react";
import { cn } from "cn";

import type { IndustryItem } from "@/data/industries";
import coachingImg from "../../../public/images/industries-orbit/coaching-institutes.webp";
import schoolsImg from "../../../public/images/industries-orbit/schools-universities.webp";
import academiesImg from "../../../public/images/industries-orbit/online-academies.webp";
import corporateImg from "../../../public/images/industries-orbit/corporate-training.webp";
import edtechImg from "../../../public/images/industries-orbit/edtech-startups.webp";
import professionalImg from "../../../public/images/industries-orbit/professional-training.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface IndustriesOrbitStageProps {
  industries: IndustryItem[];
  activeSectorId?: string;
  onSelectSector?: (id: string) => void;
}

interface SectorMediaMeta {
  image: StaticImageData;
  alt: string;
  shortTitle: string;
  ringAccent: string;
}

const SECTOR_MEDIA: Record<IndustryItem["id"], SectorMediaMeta> = {
  "coaching-institutes": {
    image: coachingImg,
    alt: "Mentor guiding exam-prep students over notebooks and a laptop in a bright coaching studio",
    shortTitle: "Coaching Institutes",
    ringAccent: "ring-[#CFE89B]/80",
  },
  "schools-and-universities": {
    image: schoolsImg,
    alt: "University students collaborating across oak tables inside a sunlit campus library atrium",
    shortTitle: "Schools & Universities",
    ringAccent: "ring-[#D7C0F4]/80",
  },
  "online-academies": {
    image: academiesImg,
    alt: "Educator recording an interactive course lesson at a minimalist sunlit desk",
    shortTitle: "Online Academies",
    ringAccent: "ring-[#B9E2E8]/80",
  },
  "corporate-training": {
    image: corporateImg,
    alt: "Diverse workplace team collaborating in a modern daylight corporate training workshop",
    shortTitle: "Corporate Training",
    ringAccent: "ring-[#CFE89B]/80",
  },
  "edtech-startups": {
    image: edtechImg,
    alt: "Product designers and software engineers reviewing an educational platform together",
    shortTitle: "EdTech Startups",
    ringAccent: "ring-[#D7C0F4]/80",
  },
  "professional-training": {
    image: professionalImg,
    alt: "Accredited professionals participating in a hands-on certification seminar",
    shortTitle: "Professional Training",
    ringAccent: "ring-[#B9E2E8]/80",
  },
};

// Wider horizontal diagonal placement so cards generously clear both headline & supporting paragraph.
const INITIAL_ANGLES_DEG = [-132, -48, 0, 48, 132, 180];

// Converged layered stack offsets & tilts (card 0 sits on front, alternating fanned depth behind it).
const STACK_POSE = [
  { z: 6, rot: -1.5, dx: 0, dy: -2, scale: 0.98 },
  { z: 5, rot: 6.5, dx: 9, dy: 2, scale: 0.95 },
  { z: 4, rot: -7.5, dx: -10, dy: 3, scale: 0.93 },
  { z: 3, rot: 10.5, dx: 15, dy: 6, scale: 0.9 },
  { z: 2, rot: -11.5, dx: -15, dy: 7, scale: 0.88 },
  { z: 1, rot: 3.5, dx: 4, dy: 10, scale: 0.86 },
];

const DEG_TO_RAD = Math.PI / 180;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function IndustriesOrbitStage({
  industries,
  activeSectorId,
  onSelectSector,
}: IndustriesOrbitStageProps) {
  const stageRef = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const cards = Array.from(
        stage.querySelectorAll<HTMLElement>(".orbit-card-anchor")
      );
      const captionArrows = Array.from(
        stage.querySelectorAll<HTMLElement>(".orbit-card-arrow")
      );
      const headlineEl = stage.querySelector<HTMLElement>(".orbit-headline-wrap");
      const stackCaptionEl = stage.querySelector<HTMLElement>(".orbit-stack-caption");
      const ringsEl = stage.querySelector<HTMLElement>(".orbit-rings-svg");
      const progressBarEl = stage.querySelector<HTMLElement>(".orbit-progress-fill");
      const progressHintEl = stage.querySelector<HTMLElement>(".orbit-progress-hint");

      if (cards.length === 0 || !headlineEl) return;

      let disposed = false;
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isTablet: "(min-width: 768px) and (max-width: 1023px)",
          isTallEnough: "(min-height: 580px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, isTablet, isTallEnough, reduceMotion } =
            context.conditions ?? {};

          // Static accessible fallback for reduced motion or ultra-short viewports.
          if (reduceMotion || !isTallEnough) return;

          const easeOrbit = gsap.parseEase("sine.inOut");
          const easeConverge = gsap.parseEase("power2.inOut");
          const easeSettle = gsap.parseEase("power3.out");

          let metrics = {
            w: 1200,
            h: 680,
            cardW: 148,
            cardH: 164,
            rx: 420,
            ry: 220,
            headlineLiftY: -150,
            stackCenterY: 118,
            finalCols: 6,
            finalStepX: 170,
            finalStepY: 164,
            finalScale: 1,
            finalOriginY: 124,
            stackOffsetScale: 1,
          };

          const computeMetrics = () => {
            // Batch all DOM measurements before GSAP writes.
            const w = stage.clientWidth;
            const h = stage.clientHeight;
            const cardW = cards[0]?.offsetWidth || (isDesktop ? 148 : isTablet ? 110 : 78);
            const cardH = cards[0]?.offsetHeight || (isDesktop ? 164 : isTablet ? 122 : 88);

            if (isDesktop) {
              const maxRx = Math.max(260, w / 2 - cardW / 2 - 24);
              const maxRy = Math.max(175, h / 2 - cardH / 2 - 22);
              const rx = Math.min(maxRx, Math.max(w * 0.37, 360), 495);
              const ry = Math.min(maxRy, Math.max(h * 0.37, 215), 275);
              const headlineLiftY = -Math.min(h * 0.19, 134);
              const stackCenterY = Math.min(h * 0.21, 146);
              const availW = Math.max(w - 72, cardW * 6);
              const finalScale = Math.min(1, availW / (cardW * 6 + 14 * 5));
              const scaledW = cardW * finalScale;
              const finalStepX = Math.min((w - 72 - scaledW) / 5, scaledW + 24);

              metrics = {
                w,
                h,
                cardW,
                cardH,
                rx,
                ry,
                headlineLiftY,
                stackCenterY,
                finalCols: 6,
                finalStepX,
                finalStepY: cardH,
                finalScale,
                finalOriginY: stackCenterY + 6,
                stackOffsetScale: 1,
              };
            } else if (isTablet) {
              const maxRx = Math.max(185, w / 2 - cardW / 2 - 16);
              const maxRy = Math.max(155, h / 2 - cardH / 2 - 18);
              const rx = Math.min(maxRx, 295);
              const ry = Math.min(maxRy, 225);
              const headlineLiftY = -Math.min(h * 0.23, 145);
              const stackCenterY = Math.min(h * 0.16, 102);
              const finalScale = 0.96;

              metrics = {
                w,
                h,
                cardW,
                cardH,
                rx,
                ry,
                headlineLiftY,
                stackCenterY,
                finalCols: 3,
                finalStepX: cardW * finalScale + 18,
                finalStepY: cardH * finalScale + 16,
                finalScale,
                finalOriginY: stackCenterY - (cardH * finalScale + 16) * 0.3,
                stackOffsetScale: 0.78,
              };
            } else {
              const maxRx = Math.max(118, w / 2 - cardW / 2 - 8);
              const maxRy = Math.max(155, h / 2 - cardH / 2 - 14);
              const rx = Math.min(maxRx, 152);
              const ry = Math.min(maxRy, 206);
              const headlineLiftY = -Math.min(h * 0.25, 140);
              const stackCenterY = Math.min(h * 0.16, 92);
              const finalScale = Math.min(1, (w - 32) / (cardW * 3 + 24));

              metrics = {
                w,
                h,
                cardW,
                cardH,
                rx,
                ry,
                headlineLiftY,
                stackCenterY,
                finalCols: 3,
                finalStepX: cardW * finalScale + 14,
                finalStepY: cardH * finalScale + 14,
                finalScale,
                finalOriginY: stackCenterY - (cardH * finalScale + 14) * 0.36,
                stackOffsetScale: 0.6,
              };
            }
          };

          // Center anchor once via xPercent/yPercent so every frame updates pure GPU x/y/scale/rotation.
          gsap.set(cards, {
            xPercent: -50,
            yPercent: -50,
            transformOrigin: "50% 50%",
            willChange: "transform",
          });

          const renderAt = (t: number) => {
            // Phase split:
            // [0.00 -> 0.45] Pure circular/elliptical orbit around centered headline
            // [0.45 -> 0.72] Spiral inward convergence into overlapping layered stack
            // [0.72 -> 0.78] Converged layered stack visual hold
            // [0.78 -> 1.00] Smooth fan-out into final interactive sector positions
            const pOrbit = clamp01(t / 0.45);
            const pConverge = clamp01((t - 0.45) / 0.27);
            const pSettle = clamp01((t - 0.78) / 0.22);

            const eOrbit = easeOrbit(pOrbit);
            const eConverge = easeConverge(pConverge);
            const eSettle = easeSettle(pSettle);

            // Central headline rises smoothly during convergence to keep 100% readable above the stack & settled row.
            const headlineY = lerp(0, metrics.headlineLiftY, eConverge);
            const headlineScale = lerp(1, isDesktop ? 0.94 : 0.92, eConverge);
            gsap.set(headlineEl, {
              y: headlineY,
              scale: headlineScale,
            });

            // Subtle counter-rotation & contraction on architectural orbital rings.
            if (ringsEl) {
              gsap.set(ringsEl, {
                rotation: lerp(0, -18, eOrbit) + lerp(0, -8, eConverge),
                scale: lerp(1, 0.78, eConverge),
                opacity: lerp(1, 0.32, eConverge) * lerp(1, 0.45, eSettle),
              });
            }

            // Converged stack micro-caption peaks during stack hold and fades smoothly as cards fan out.
            if (stackCaptionEl) {
              const captionIn = clamp01((t - 0.62) / 0.12);
              const captionOut = 1 - clamp01((t - 0.79) / 0.12);
              const captionOpacity = captionIn * captionOut;
              gsap.set(stackCaptionEl, {
                opacity: captionOpacity,
                y:
                  metrics.stackCenterY +
                  metrics.cardH * 0.56 +
                  lerp(18, 8, captionIn),
              });
            }

            // Subtle scroll progress bar & cue fade out cleanly once settled.
            if (progressBarEl) {
              gsap.set(progressBarEl, { scaleX: t });
            }
            if (progressHintEl) {
              gsap.set(progressHintEl, {
                opacity: 1 - clamp01((t - 0.86) / 0.12),
              });
            }

            const orbitSweepDeg = 136 * eOrbit + 42 * eConverge;

            cards.forEach((card, i) => {
              const baseAngle = INITIAL_ANGLES_DEG[i] ?? i * 60;
              const pose = STACK_POSE[i] ?? STACK_POSE[STACK_POSE.length - 1];
              const theta = (baseAngle + orbitSweepDeg) * DEG_TO_RAD;

              // Elliptical orbital point spiraling smoothly inward toward stackCenterY.
              const curRx = metrics.rx * (1 - eConverge);
              const curRy = metrics.ry * (1 - eConverge);

              const stackX = pose.dx * metrics.stackOffsetScale;
              const stackY = metrics.stackCenterY + pose.dy * metrics.stackOffsetScale;

              const spiralX = Math.cos(theta) * curRx + stackX * eConverge;
              const spiralY = Math.sin(theta) * curRy + stackY * eConverge;

              // Natural upright orientation with subtle kinetic tilt during orbit -> fanned stack tilt.
              const orbitTilt = Math.sin(theta) * 4.5 * (1 - eConverge);
              const spiralRot = orbitTilt + pose.rot * eConverge;
              const spiralScale = lerp(1, pose.scale, eConverge);

              // Final settled position (6-across desktop strip or 3x2 tablet/mobile grid).
              let finalX = 0;
              let finalY = metrics.finalOriginY;
              if (metrics.finalCols === 6) {
                finalX = (i - 2.5) * metrics.finalStepX;
                finalY = metrics.finalOriginY;
              } else {
                const col = i % 3;
                const row = Math.floor(i / 3);
                finalX = (col - 1) * metrics.finalStepX;
                finalY = metrics.finalOriginY + row * metrics.finalStepY;
              }

              const x = lerp(spiralX, finalX, eSettle);
              const y = lerp(spiralY, finalY, eSettle);
              const rotation = lerp(spiralRot, 0, eSettle);
              const scale = lerp(spiralScale, metrics.finalScale, eSettle);

              gsap.set(card, {
                x,
                y,
                rotation,
                scale,
                zIndex: pose.z,
              });

              const arrow = captionArrows[i];
              if (arrow) {
                gsap.set(arrow, {
                  opacity: lerp(0.35, 1, eSettle),
                  scale: lerp(0.85, 1, eSettle),
                });
              }
            });
          };

          computeMetrics();
          renderAt(0);

          const state = { progress: 0 };
          const pinStart = isDesktop ? "top 80px" : isTablet ? "top 78px" : "top 72px";
          const pinDistance = isDesktop ? "+=2100" : isTablet ? "+=1650" : "+=1150";

          gsap.to(state, {
            progress: 1,
            ease: "none",
            onUpdate: () => renderAt(state.progress),
            scrollTrigger: {
              trigger: stage,
              start: pinStart,
              end: pinDistance,
              pin: true,
              pinSpacing: true,
              scrub: 0.65,
              anticipatePin: 1,
              refreshPriority: 10,
              invalidateOnRefresh: true,
              onRefreshInit: () => {
                computeMetrics();
              },
              onRefresh: (self) => {
                computeMetrics();
                renderAt(self.progress);
              },
            },
          });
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
    { scope: stageRef }
  );

  return (
    <div
      ref={stageRef}
      className="orbit-stage relative overflow-hidden rounded-[22px] border border-border bg-surface px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-12 lg:px-14 [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:h-[min(calc(100svh-84px),640px)] [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:min-h-[520px] [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:py-0 md:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:h-[min(calc(100svh-96px),780px)] md:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:min-h-[600px] lg:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:h-[min(calc(100svh-96px),820px)] lg:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:min-h-[640px]"
    >
      {/* Subtle Brand-Harmonized Peripheral Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-lime/35 blur-3xl sm:size-[26rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-soft-green/70 blur-3xl sm:size-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] -right-20 hidden size-60 rounded-full bg-lavender/35 blur-3xl md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] -left-16 hidden size-56 rounded-full bg-cyan/40 blur-3xl md:block"
      />

      {/* Concentric Architectural Orbital Guide Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 760"
        fill="none"
        className="orbit-rings-svg pointer-events-none absolute inset-0 hidden h-full w-full [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:block"
        preserveAspectRatio="xMidYMid slice"
      >
        <ellipse
          cx="600"
          cy="380"
          rx="440"
          ry="236"
          stroke="#20221D"
          strokeOpacity="0.075"
          strokeWidth="1"
        />
        <ellipse
          cx="600"
          cy="380"
          rx="545"
          ry="315"
          stroke="#20221D"
          strokeOpacity="0.05"
          strokeWidth="1"
          strokeDasharray="4 7"
        />
        <ellipse
          cx="600"
          cy="380"
          rx="320"
          ry="168"
          stroke="#20221D"
          strokeOpacity="0.045"
          strokeWidth="1"
        />
      </svg>

      {/* Central Readable Editorial Headline */}
      <div className="relative z-20 flex h-full w-full flex-col items-center justify-center text-center">
        <div className="orbit-headline-wrap pointer-events-none relative mx-auto flex max-w-[186px] flex-col items-center gap-2 sm:max-w-[320px] sm:gap-3 lg:max-w-[430px]">
          <span className="type-eyebrow inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1 whitespace-nowrap text-ink-muted backdrop-blur-xs">
            <span className="size-1.5 rounded-full bg-lime ring-1 ring-ink/25" />
            Industries We Serve
          </span>

          <h2 className="font-heading text-[1.22rem] leading-[1.1] font-medium tracking-[-0.03em] text-balance text-ink sm:text-[2rem] lg:text-[2.65rem] xl:text-[2.95rem]">
            Built around the way your{" "}
            <span className="type-serif-accent font-normal">organization</span>{" "}
            teaches.
          </h2>

          <p className="max-w-[28ch] text-[0.72rem] leading-snug text-ink-muted sm:max-w-[42ch] sm:text-[0.88rem] sm:leading-relaxed lg:text-[0.94rem]">
            Every coaching institute, school, and company teaches differently.
            Click any sector below to see the exact tools we build for your
            organization.
          </p>
        </div>

        {/* Converged Layered Stack Micro-Caption (Peaks at Center Convergence) */}
        <div
          aria-hidden="true"
          className="orbit-stack-caption pointer-events-none absolute top-1/2 left-1/2 z-20 hidden -translate-x-1/2 opacity-0 [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:block"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3.5 py-1.5 text-[0.7rem] font-medium whitespace-nowrap text-ink shadow-xs backdrop-blur-xs">
            <span className="size-1.5 rounded-full bg-[#568913]" />
            6 Education Sectors · 1 Custom LMS Architecture
          </span>
        </div>

        {/* Orbiting -> Converging -> Settling Photographic Sector Cards */}
        <div className="orbit-cards-layer mt-8 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:pointer-events-none [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:absolute [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:inset-0 [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:mt-0 [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:block">
          {industries.map((industry) => {
            const media = SECTOR_MEDIA[industry.id];
            const isSelected = activeSectorId === industry.id;
            return (
              <a
                key={industry.id}
                href="#who-we-help-panel"
                onClick={(event) => {
                  if (onSelectSector) {
                    event.preventDefault();
                    onSelectSector(industry.id);
                    const target = document.getElementById("who-we-help-panel");
                    target?.scrollIntoView({
                      behavior: "smooth",
                      block: "nearest",
                    });
                  }
                }}
                aria-label={`View benefits for ${industry.title}`}
                aria-current={isSelected ? "true" : undefined}
                className={cn(
                  "orbit-card-anchor group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                  "[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:pointer-events-auto [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:absolute [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:top-1/2 [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:left-1/2",
                  "[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:h-[76px] [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:w-[66px]",
                  "md:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:h-[124px] md:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:w-[110px]",
                  "lg:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:h-[148px] lg:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:w-[132px]",
                  "xl:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:h-[164px] xl:[@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:w-[146px]"
                )}
              >
                <div
                  className={cn(
                    "relative aspect-[7/8] h-full w-full overflow-hidden rounded-[14px] bg-surface p-1 ring-1 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_44px_-14px_rgba(32,34,29,0.28)] sm:rounded-[20px] sm:p-1.5",
                    "shadow-[0_14px_34px_-12px_rgba(32,34,29,0.22),0_4px_12px_-4px_rgba(32,34,29,0.1)]",
                    isSelected ? "ring-2 ring-ink" : media.ringAccent
                  )}
                >
                  <div className="absolute inset-1 overflow-hidden rounded-[10px] bg-surface-warm sm:inset-1.5 sm:rounded-[15px]">
                    <Image
                      src={media.image}
                      alt={media.alt}
                      fill
                      priority
                      sizes="(max-width: 767px) 96px, (max-width: 1023px) 140px, 220px"
                      className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                    />

                    {/* Legible Bottom Gradient Scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#181A16]/90 via-[#181A16]/35 to-transparent"
                    />

                    {/* Sector Index & Label */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 p-1.5 sm:p-2">
                      <div className="min-w-0 text-left">
                        <span className="block font-heading text-[0.52rem] leading-none font-semibold text-lime sm:text-[0.6rem]">
                          {industry.index}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block font-heading text-[0.48rem] leading-[1.12] font-medium text-white sm:text-[0.68rem]">
                          {media.shortTitle}
                        </span>
                      </div>

                      <span className="orbit-card-arrow hidden size-4.5 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-lime group-hover:text-ink sm:flex">
                        <ArrowDownRight className="size-2.5" strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Minimal Scroll Progress Indicator (Hidden on Static/Reduced-Motion) */}
        <div
          aria-hidden="true"
          className="orbit-progress-hint pointer-events-none absolute bottom-3.5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2.5 rounded-full border border-border/80 bg-surface/90 px-3.5 py-1.5 whitespace-nowrap backdrop-blur-xs [@media(min-height:580px)_and_(prefers-reduced-motion:no-preference)]:flex"
        >
          <span className="font-sans text-[0.64rem] font-medium tracking-[0.04em] whitespace-nowrap text-ink-muted uppercase">
            Scroll to explore
          </span>
          <span className="relative h-1 w-14 overflow-hidden rounded-full bg-border">
            <span className="orbit-progress-fill absolute inset-0 origin-left scale-x-0 rounded-full bg-ink" />
          </span>
        </div>
      </div>
    </div>
  );
}
