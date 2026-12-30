"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroFloatingObjectsProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

const FLOATING_OBJECTS = [
  {
    id: "grad-cap",
    src: "/images/hero-3d/graduation-cap.webp",
    alt: "Minimalist 3D graduation cap sculpture",
    width: 768,
    height: 570,
    positionClass:
      "top-3 left-2.5 w-[48px] sm:top-6 sm:left-6 sm:w-[88px] md:w-[102px] lg:top-8 lg:left-8 lg:w-[122px] xl:left-16 xl:w-[138px]",
    baseRotate: -3,
    floatY: -9,
    floatRot: -3.2,
    floatDuration: 4.8,
    scrollParallaxY: -22,
    pointerDepth: 14,
  },
  {
    id: "video-player",
    src: "/images/hero-3d/video-player.webp",
    alt: "Minimalist 3D learning video player tile",
    width: 621,
    height: 613,
    positionClass:
      "top-2.5 right-2.5 w-[42px] sm:top-7 sm:right-6 sm:w-[74px] md:w-[88px] lg:top-10 lg:right-9 lg:w-[104px] xl:right-18 xl:w-[116px]",
    baseRotate: 4,
    floatY: 10,
    floatRot: 3.6,
    floatDuration: 5.2,
    scrollParallaxY: -30,
    pointerDepth: -16,
  },
  {
    id: "open-book",
    src: "/images/hero-3d/open-book.webp",
    alt: "Minimalist 3D open textbook sculpture",
    width: 768,
    height: 570,
    positionClass:
      "bottom-5 left-4 hidden w-[88px] md:block lg:bottom-7 lg:left-10 lg:w-[124px] xl:left-18 xl:w-[140px]",
    baseRotate: -2.5,
    floatY: 9,
    floatRot: 2.8,
    floatDuration: 5.6,
    scrollParallaxY: 24,
    pointerDepth: 18,
  },
  {
    id: "certificate",
    src: "/images/hero-3d/certificate.webp",
    alt: "Minimalist 3D rolled academic certificate sculpture",
    width: 761,
    height: 664,
    positionClass:
      "right-4 bottom-5 hidden w-[82px] md:block lg:right-10 lg:bottom-7 lg:w-[114px] xl:right-18 xl:w-[128px]",
    baseRotate: 3.5,
    floatY: -8,
    floatRot: -3.0,
    floatDuration: 5.0,
    scrollParallaxY: 18,
    pointerDepth: -13,
  },
] as const;

export function HeroFloatingObjects({ containerRef }: HeroFloatingObjectsProps) {
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          finePointer: "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
          isDesktopOrTablet: "(min-width: 768px)",
        },
        (context) => {
          const { reduceMotion, finePointer, isDesktopOrTablet } =
            context.conditions ?? {};
          const anchors = gsap.utils.toArray<HTMLElement>(".hero-3d-anchor");

          if (reduceMotion) {
            anchors.forEach((el, idx) => {
              const cfg = FLOATING_OBJECTS[idx];
              const floatEl = el.querySelector(".hero-3d-float");
              if (floatEl && cfg) {
                gsap.set(floatEl, {
                  autoAlpha: 1,
                  scale: 1,
                  y: 0,
                  rotation: cfg.baseRotate,
                });
              }
            });
            return;
          }

          // Sequential staggered entrance -> calm organic floating loop
          anchors.forEach((el, idx) => {
            const cfg = FLOATING_OBJECTS[idx];
            const floatEl = el.querySelector<HTMLElement>(".hero-3d-float");
            if (!cfg || !floatEl) return;

            gsap.fromTo(
              floatEl,
              {
                autoAlpha: 0,
                scale: 0.92,
                y: 20,
                rotation: cfg.baseRotate + (idx % 2 === 0 ? -5 : 5),
              },
              {
                autoAlpha: 1,
                scale: 1,
                y: 0,
                rotation: cfg.baseRotate,
                duration: 0.85,
                delay: 0.14 + idx * 0.12,
                ease: "power3.out",
                onComplete: () => {
                  gsap.to(floatEl, {
                    y: cfg.floatY,
                    rotation: cfg.baseRotate + cfg.floatRot,
                    duration: cfg.floatDuration,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                  });
                },
              }
            );
          });

          // Layered ScrollTrigger depth parallax
          if (isDesktopOrTablet && containerRef.current) {
            anchors.forEach((el, idx) => {
              const cfg = FLOATING_OBJECTS[idx];
              const parallaxEl = el.querySelector(".hero-3d-parallax");
              if (!cfg || !parallaxEl) return;

              gsap.to(parallaxEl, {
                y: cfg.scrollParallaxY,
                ease: "none",
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.8,
                },
              });
            });
          }

          // Desktop fine-pointer subtle parallax via gsap.quickTo
          if (finePointer && containerRef.current) {
            const target = containerRef.current;
            const movers = anchors
              .map((el, idx) => {
                const pointerEl = el.querySelector(".hero-3d-pointer");
                if (!pointerEl) return null;
                return {
                  depth: FLOATING_OBJECTS[idx]?.pointerDepth ?? 12,
                  xTo: gsap.quickTo(pointerEl, "x", {
                    duration: 0.72,
                    ease: "power3.out",
                  }),
                  yTo: gsap.quickTo(pointerEl, "y", {
                    duration: 0.72,
                    ease: "power3.out",
                  }),
                };
              })
              .filter((m): m is NonNullable<typeof m> => m !== null);

            const onMove = (e: MouseEvent) => {
              const rect = target.getBoundingClientRect();
              const normX = (e.clientX - rect.left) / rect.width - 0.5;
              const normY = (e.clientY - rect.top) / rect.height - 0.5;
              movers.forEach((m) => {
                m.xTo(normX * m.depth);
                m.yTo(normY * m.depth);
              });
            };

            const onLeave = () => {
              movers.forEach((m) => {
                m.xTo(0);
                m.yTo(0);
              });
            };

            target.addEventListener("mousemove", onMove, { passive: true });
            target.addEventListener("mouseleave", onLeave, { passive: true });

            return () => {
              target.removeEventListener("mousemove", onMove);
              target.removeEventListener("mouseleave", onLeave);
            };
          }
        }
      );

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {FLOATING_OBJECTS.map((obj) => (
        <div
          key={obj.id}
          className={`hero-3d-anchor absolute ${obj.positionClass}`}
        >
          <div className="hero-3d-parallax" style={{ willChange: "transform" }}>
            <div className="hero-3d-pointer" style={{ willChange: "transform" }}>
              <div className="hero-3d-float" style={{ willChange: "transform" }}>
                <Image
                  src={obj.src}
                  alt={obj.alt}
                  width={obj.width}
                  height={obj.height}
                  priority
                  className="h-auto w-full object-contain drop-shadow-[0_16px_20px_rgba(32,34,29,0.10)] drop-shadow-[0_4px_7px_rgba(32,34,29,0.05)]"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
