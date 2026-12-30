"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { cn } from "cn";

import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  TESTIMONIAL_PLACEHOLDERS,
  type TestimonialPlaceholder,
} from "@/data/company";
import coachingImg from "../../../public/images/industries-orbit/coaching-institutes.webp";
import schoolsImg from "../../../public/images/industries-orbit/schools-universities.webp";
import corporateImg from "../../../public/images/industries-orbit/corporate-training.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SlotVisualMeta {
  number: string;
  image: StaticImageData;
  alt: string;
  sectorTag: string;
  frameRing: string;
  pillTint: string;
}

const SLOT_VISUALS: Record<string, SlotVisualMeta> = {
  "cohort-coaching-lms": {
    number: "01",
    image: coachingImg,
    alt: "Editorial coaching studio placeholder visual for testimonial slot 01",
    sectorTag: "Coaching & Test-Prep",
    frameRing: "ring-[#CFE89B]",
    pillTint: "bg-soft-green text-ink",
  },
  "campus-education-portal": {
    number: "02",
    image: schoolsImg,
    alt: "Editorial university library placeholder visual for testimonial slot 02",
    sectorTag: "Higher Education",
    frameRing: "ring-[#D7C0F4]",
    pillTint: "bg-lavender text-ink",
  },
  "enterprise-training-suite": {
    number: "03",
    image: corporateImg,
    alt: "Editorial corporate workshop placeholder visual for testimonial slot 03",
    sectorTag: "Corporate L&D",
    frameRing: "ring-[#B9E2E8]",
    pillTint: "bg-cyan text-ink",
  },
};

const EDITORIAL_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];
const AUTOPLAY_INTERVAL_MS = 9000;

// Visual depth coordinates for front (0), middle peeking (1), and back peeking (2) cards in the portrait stack.
const PORTRAIT_STACK_POSES = [
  { zIndex: 30, x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 },
  { zIndex: 20, x: 22, y: 14, rotate: 4.5, scale: 0.93, opacity: 0.92 },
  { zIndex: 10, x: -16, y: 24, rotate: -5.2, scale: 0.87, opacity: 0.78 },
] as const;

export function TestimonialsSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const [current, setCurrent] = React.useState(0);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const [isHoverPaused, setIsHoverPaused] = React.useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = React.useState(false);
  const isPaused = isHoverPaused || isManuallyPaused;
  const shouldReduceMotion = useReducedMotion();

  const total = TESTIMONIAL_PLACEHOLDERS.length;
  const activeItem: TestimonialPlaceholder =
    TESTIMONIAL_PLACEHOLDERS[current] ?? TESTIMONIAL_PLACEHOLDERS[0];
  const activeVisual =
    SLOT_VISUALS[activeItem.relatedProjectSlug] ??
    SLOT_VISUALS["cohort-coaching-lms"];

  const selectIndex = React.useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === current) return;
      const forwardDist = (normalized - current + total) % total;
      setDirection(forwardDist <= Math.floor(total / 2) ? 1 : -1);
      setCurrent(normalized);
    },
    [current, total]
  );

  const handlePrev = React.useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = React.useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  // Calm auto-advance every 9s; pauses on manual toggle, hover, keyboard focus, hidden tab, or reduced motion,
  // and resets cleanly after any manual slide selection.
  React.useEffect(() => {
    if (shouldReduceMotion || isPaused) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setDirection(1);
      setCurrent((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, current, total]);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          // Staggered editorial entrance reveal (never animate from scale: 0).
          const revealItems = root.querySelectorAll<HTMLElement>(
            ".testimonial-reveal"
          );
          if (revealItems.length > 0) {
            gsap.from(revealItems, {
              autoAlpha: 0,
              y: 26,
              scale: 0.97,
              duration: 0.72,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: root,
                start: "top 82%",
                once: true,
              },
            });
          }

          if (isDesktop) {
            const deckWrap = root.querySelector<HTMLElement>(
              ".testimonial-parallax-deck"
            );
            const sheetA = root.querySelector<HTMLElement>(
              ".testimonial-back-sheet-a"
            );
            const sheetB = root.querySelector<HTMLElement>(
              ".testimonial-back-sheet-b"
            );

            // Subtle scroll-scrubbed depth separation between portrait deck & layered backing sheets.
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            });

            if (deckWrap) {
              tl.fromTo(
                deckWrap,
                { y: 18 },
                { y: -18, ease: "none", duration: 1 },
                0
              );
            }
            if (sheetA) {
              tl.fromTo(
                sheetA,
                { y: 14, rotation: 0.9 },
                { y: -8, rotation: -0.6, ease: "none", duration: 1 },
                0
              );
            }
            if (sheetB) {
              tl.fromTo(
                sheetB,
                { y: 22, rotation: -1.2 },
                { y: -14, rotation: 0.9, ease: "none", duration: 1 },
                0
              );
            }
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onFocusCapture={(e) => {
          if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
            setIsHoverPaused(true);
          }
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsHoverPaused(false);
          }
        }}
        className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[22px] border border-border bg-surface-warm px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14 lg:py-20"
      >
        <div className="relative z-10">
          {/* Editorial Header Band + Monumental Index Counter & Custom Controls */}
          <div className="testimonial-reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              // eyebrow="Client Perspectives"
              heading={
                <>
                  Built on collaboration.{" "}
                  <span className="type-serif-accent font-normal">
                    Strengthened
                  </span>{" "}
                  by trust.
                </>
              }
              description="Structured testimonial showcase ready for verified client endorsements — strictly keeping placeholder markers until approved client quotes are inserted."
            />

            {/* Refined Unified Navigation Capsule */}
            <div className="inline-flex w-fit items-center gap-3 self-start rounded-full border border-border bg-surface p-1.5 pl-4 shadow-[0_8px_24px_-12px_rgba(32,34,29,0.12)] lg:self-end">
              {/* Vertically Centered Animated Counter */}
              <div className="flex items-center gap-1 font-heading text-sm tabular-nums">
                <span className="relative inline-flex h-5 w-5 items-center justify-center overflow-hidden font-semibold text-ink">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeVisual.number}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: direction * 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: direction * -10 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.14 : 0.2,
                        ease: EDITORIAL_EASE,
                      }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {activeVisual.number}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="text-xs font-medium text-ink-subtle">
                  / 0{total}
                </span>
              </div>

              <span aria-hidden="true" className="h-4 w-px bg-border" />

              {/* Clickable Segmented Progress Indicator */}
              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label="Jump to testimonial"
              >
                {TESTIMONIAL_PLACEHOLDERS.map((slot, idx) => {
                  const isActive = idx === current;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => selectIndex(idx)}
                      aria-label={`View testimonial slot 0${idx + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className="flex h-7 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <span
                        className={cn(
                          "relative block h-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]",
                          isActive
                            ? "w-7 bg-border-strong/70"
                            : "w-2 bg-border-strong [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink-muted"
                        )}
                      >
                        {isActive && (
                          <motion.span
                            key={`progress-${current}-${isPaused ? "paused" : "play"}`}
                            initial={{
                              scaleX: shouldReduceMotion || isPaused ? 1 : 0,
                            }}
                            animate={{ scaleX: 1 }}
                            transition={
                              shouldReduceMotion || isPaused
                                ? { duration: 0 }
                                : {
                                    duration: AUTOPLAY_INTERVAL_MS / 1000,
                                    ease: "linear",
                                  }
                            }
                            className="block h-full w-full origin-left rounded-full bg-ink"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Paired Tactile Arrow + Pause/Play Controls */}
              <div className="flex items-center gap-1.5 pl-1">
                <button
                  type="button"
                  onClick={() => setIsManuallyPaused((prev) => !prev)}
                  aria-label={
                    isManuallyPaused
                      ? "Resume auto-advancing testimonials"
                      : "Pause auto-advancing testimonials"
                  }
                  aria-pressed={isManuallyPaused}
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-surface-warm text-ink transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-border-strong [@media(hover:hover)_and_(pointer:fine)]:hover:bg-canvas"
                >
                  {isManuallyPaused ? (
                    <Play className="ml-0.5 size-3.5" strokeWidth={2} />
                  ) : (
                    <Pause className="size-3.5" strokeWidth={2} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial slot"
                  className="group flex size-9 items-center justify-center rounded-full border border-border bg-surface-warm text-ink transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-border-strong [@media(hover:hover)_and_(pointer:fine)]:hover:bg-canvas"
                >
                  <ArrowLeft
                    className="size-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial slot"
                  className="group flex size-9 items-center justify-center rounded-full bg-ink text-white transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-lime [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink"
                >
                  <ArrowRight
                    className="size-4 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Asymmetric 12-Column Editorial Stage */}
          <div className="mt-8 grid grid-cols-1 items-center gap-6 sm:mt-11 sm:gap-9 lg:mt-14 lg:grid-cols-12 lg:gap-0">
            {/* LEFT COLUMN — Layered Interactive Portrait Deck (Desktop & Tablet) + Compact Portrait Header (Mobile) */}
            <div className="testimonial-reveal lg:col-span-5">
              {/* Mobile Compact Stacked Portrait + Author Header */}
              <div className="relative sm:hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 -bottom-2 h-8 rounded-[18px] border border-border bg-soft-green/75"
                />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`mobile-author-${activeItem.id}`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0.14 : 0.24,
                      ease: EDITORIAL_EASE,
                    }}
                    className="relative z-10 flex items-center gap-3.5 rounded-[20px] border border-border bg-surface p-3 shadow-[0_12px_28px_-14px_rgba(32,34,29,0.16)]"
                  >
                    <div
                      className={cn(
                        "relative h-[86px] w-[74px] shrink-0 overflow-hidden rounded-[14px] bg-surface-warm ring-1",
                        activeVisual.frameRing
                      )}
                    >
                      <Image
                        src={activeVisual.image}
                        alt={activeVisual.alt}
                        fill
                        priority
                        sizes="96px"
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[0.62rem] font-semibold",
                            activeVisual.pillTint
                          )}
                        >
                          {activeVisual.sectorTag}
                        </span>
                        <span className="rounded-full border border-dashed border-border-strong px-2 py-0.5 text-[0.6rem] font-medium text-ink-muted">
                          Portrait Slot
                        </span>
                      </div>
                      <span className="font-heading text-sm font-medium text-ink">
                        {activeItem.clientName}
                      </span>
                      <span className="text-xs leading-snug text-ink-muted">
                        {activeItem.designation} · {activeItem.companyName}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Tablet & Desktop Physical 3-Card Stacked Portrait Deck */}
              <div className="testimonial-parallax-deck relative hidden sm:block">
                <div className="relative mx-auto h-[380px] w-full max-w-[390px] lg:mx-0 lg:h-[476px] lg:max-w-[460px] lg:pr-8">
                  {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => {
                    const offset = (idx - current + total) % total;
                    const pose =
                      PORTRAIT_STACK_POSES[offset] ?? PORTRAIT_STACK_POSES[2];
                    const visual =
                      SLOT_VISUALS[item.relatedProjectSlug] ??
                      SLOT_VISUALS["cohort-coaching-lms"];
                    const isFront = offset === 0;

                    return (
                      <motion.div
                        key={item.id}
                        role={isFront ? undefined : "button"}
                        tabIndex={isFront ? -1 : 0}
                        aria-label={
                          isFront
                            ? undefined
                            : `Bring testimonial slot ${visual.number} to front`
                        }
                        onClick={isFront ? undefined : () => selectIndex(idx)}
                        onKeyDown={
                          isFront
                            ? undefined
                            : (e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  selectIndex(idx);
                                }
                              }
                        }
                        animate={{
                          x: shouldReduceMotion ? 0 : pose.x,
                          y: shouldReduceMotion ? 0 : pose.y,
                          rotate: shouldReduceMotion ? 0 : pose.rotate,
                          scale: shouldReduceMotion ? (isFront ? 1 : 0.96) : pose.scale,
                          opacity: shouldReduceMotion
                            ? isFront
                              ? 1
                              : 0
                            : pose.opacity,
                          zIndex: pose.zIndex,
                        }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.16 }
                            : {
                                type: "spring",
                                duration: 0.48,
                                bounce: 0.14,
                              }
                        }
                        className={cn(
                          "absolute inset-x-4 top-2 bottom-10 rounded-[26px] bg-surface p-2 ring-1 shadow-[0_24px_54px_-20px_rgba(32,34,29,0.28)] lg:inset-x-3 lg:top-2 lg:bottom-11 lg:p-2.5",
                          visual.frameRing,
                          !isFront &&
                            "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                        )}
                      >
                        <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-surface-warm">
                          <Image
                            src={visual.image}
                            alt={visual.alt}
                            fill
                            priority={isFront}
                            sizes="(max-width: 1023px) 360px, 440px"
                            className={cn(
                              "object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]",
                              isFront ? "scale-100" : "scale-[1.03]"
                            )}
                          />

                          {/* Subtle editorial vignette to ground corner badges */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#181A16]/25 via-transparent to-[#181A16]/45"
                          />

                          {/* Top Corner Honest Placeholder & Sector Badges */}
                          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                            <span className="rounded-full border border-white/25 bg-[#181A16]/70 px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.02em] text-white/95 backdrop-blur-xs">
                              Portrait Slot · Replaceable
                            </span>
                            <span className="flex size-7 items-center justify-center rounded-full bg-lime font-heading text-[0.68rem] font-semibold text-ink shadow-xs">
                              {visual.number}
                            </span>
                          </div>

                          {/* Subtle Dimming Overlay on Background Peeking Cards */}
                          {!isFront && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[#181A16]/20 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#181A16]/10"
                            />
                          )}
                        </div>
                      </motion.div>
                    );
                  })}

                  {/* Overlapping Floating Author Identity Plate */}
                  <div className="absolute right-10 bottom-0 left-0 z-40 lg:right-14 lg:left-0">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`author-plate-${activeItem.id}`}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 10, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -8, scale: 0.98 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0.14 : 0.24,
                          ease: EDITORIAL_EASE,
                        }}
                        className="rounded-2xl border border-border bg-surface px-4 py-3.5 shadow-[0_20px_44px_-16px_rgba(32,34,29,0.22)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-heading text-sm font-medium text-ink sm:text-[0.95rem]">
                            {activeItem.clientName}
                          </span>
                          <span
                            className={cn(
                              "shrink-0 rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold",
                              activeVisual.pillTint
                            )}
                          >
                            {activeVisual.sectorTag}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-snug text-ink-muted">
                          {activeItem.designation} · {activeItem.companyName}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN — Monumental Dark Charcoal Quote Folio with Layered Backing Sheets */}
            <div className="testimonial-reveal relative z-30 sm:pr-4 sm:pb-4 lg:col-span-7 lg:-ml-7 lg:pr-5 lg:pb-5">
              {/* Layered Architectural Backing Sheet B (Back-most) */}
              <div
                aria-hidden="true"
                className="testimonial-back-sheet-b pointer-events-none absolute top-4 right-0 bottom-0 left-5 hidden rounded-[30px] border border-[#D7C0F4]/80 bg-lavender/65 sm:block"
              />
              {/* Layered Architectural Backing Sheet A (Mid) */}
              <div
                aria-hidden="true"
                className="testimonial-back-sheet-a pointer-events-none absolute top-2 right-2 bottom-2 left-2.5 hidden rounded-[30px] border border-[#CFE89B] bg-soft-green sm:block"
              />

              {/* Primary Dark Charcoal Editorial Quote Folio */}
              <article
                aria-live="polite"
                className="relative z-10 flex min-h-[340px] flex-col justify-between gap-7 overflow-hidden rounded-[22px] border border-white/12 bg-charcoal p-5 text-white shadow-[0_28px_64px_-22px_rgba(24,26,22,0.45)] sm:min-h-[400px] sm:rounded-[30px] sm:p-10 lg:min-h-[456px] lg:p-12"
              >
                {/* Top Sculptural Quote Glyph */}
                <div className="flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="font-serif text-[4.5rem] leading-[0.65] font-normal italic select-none text-lime sm:text-[5.5rem] lg:text-[6.25rem]"
                  >
                    &ldquo;
                  </span>
                </div>

                {/* Oversized Editorial Blockquote with Masked Crossfade */}
                <div className="relative flex-1 flex items-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.blockquote
                      key={`quote-${activeItem.id}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              y: direction * 14,
                              filter: "blur(2px)",
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                      }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              y: direction * -10,
                              filter: "blur(2px)",
                            }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.14 : 0.25,
                        ease: EDITORIAL_EASE,
                      }}
                      className="font-heading text-[1.125rem] leading-[1.42] font-normal tracking-[-0.02em] text-white/95 sm:text-[1.45rem] sm:leading-[1.36] lg:text-[1.68rem] lg:leading-[1.34]"
                    >
                      {activeItem.quote}
                    </motion.blockquote>
                  </AnimatePresence>
                </div>

                {/* Bottom Attribution Context & Direct Case Study Link */}
                <div className="flex flex-col gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-end sm:justify-between sm:pt-6">
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="type-eyebrow text-lime/85">
                      Related Platform Build
                    </span>
                    <span className="font-heading text-sm font-medium text-white sm:text-base">
                      {activeItem.relatedProject}
                    </span>
                  </div>

                  <Link
                    href={`/work/${activeItem.relatedProjectSlug}`}
                    className="group/link inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border border-lime/40 bg-lime px-4 py-2.5 text-xs font-semibold text-ink transition-[transform,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] sm:w-auto sm:py-2 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-lime-hover [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_10px_24px_-10px_rgba(215,255,105,0.45)]"
                  >
                    <span>Explore Case Study</span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover/link:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover/link:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
