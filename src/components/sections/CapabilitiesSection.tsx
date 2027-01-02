"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BarChart3,
  BellRing,
  BookOpen,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Video,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  CAPABILITY_CHAPTERS,
  type CapabilityChapter,
  type CapabilityIconName,
} from "@/data/capabilities";

import teachingImg from "../../../public/images/capabilities/teaching-delivery.webp";
import examsImg from "../../../public/images/capabilities/exams-certificates.webp";
import feesImg from "../../../public/images/capabilities/fees-management.webp";

const ICON_MAP: Record<CapabilityIconName, LucideIcon> = {
  BookOpen,
  Video,
  PlayCircle,
  Smartphone,
  ClipboardCheck,
  FileCheck2,
  TrendingUp,
  Award,
  CreditCard,
  ShieldCheck,
  BarChart3,
  BellRing,
};

const PHOTO_MAP: Record<CapabilityChapter["visualType"], StaticImageData> = {
  delivery: teachingImg,
  assessment: examsImg,
  operations: feesImg,
};

const EDITORIAL_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function CapabilitiesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeChapterIdx, setActiveChapterIdx] = React.useState(0);
  const [activeTileIdx, setActiveTileIdx] = React.useState(0);

  const activeChapter =
    CAPABILITY_CHAPTERS[activeChapterIdx] ?? CAPABILITY_CHAPTERS[0];
  const activePhoto = PHOTO_MAP[activeChapter.visualType];
  const activeItem =
    activeChapter.items[activeTileIdx] ?? activeChapter.items[0];
  const ActiveTipIcon = ICON_MAP[activeItem.icon];

  const handleSelectChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    setActiveTileIdx(0);
  };

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 px-2.5 py-8 sm:scroll-mt-24 sm:px-5 sm:py-16 lg:px-7 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] rounded-[22px] border border-border bg-surface px-4 py-8 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        {/* Clean, Instant-Read Header */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Core LMS Capabilities"
            heading={
              <>
                Everything your platform can do —{" "}
                <span className="type-serif-accent font-normal">
                  at a glance
                </span>
                .
              </>
            }
            description="Tap any photo tab below to see how teaching, exams, and daily management work in simple terms."
          />

          <p className="type-meta shrink-0 text-ink-muted lg:pb-1">
            3 Simple Views · 12 Built-In Features
          </p>
        </div>

        {/* 3 Real Photo Thumbnail Tabs (All 3 Photos Visible Immediately!) */}
        <div
          role="tablist"
          aria-label="Core LMS capability areas"
          className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4"
        >
          {CAPABILITY_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeChapterIdx;
            const thumb = PHOTO_MAP[chapter.visualType];
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                id={`cap-tab-${chapter.id}`}
                aria-selected={isActive}
                aria-controls={`cap-panel-${chapter.id}`}
                onClick={() => handleSelectChapter(idx)}
                className={cn(
                  "group relative flex min-h-18 flex-row items-center gap-3.5 overflow-hidden rounded-[18px] border p-2.5 text-left transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:flex-col sm:items-start sm:gap-2.5 sm:rounded-[20px] sm:p-3 lg:flex-row lg:items-center lg:gap-3.5",
                  isActive
                    ? "border-ink bg-ink text-white shadow-[0_14px_30px_-16px_rgba(32,34,29,0.42)]"
                    : "border-border bg-surface-warm text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-border-strong [@media(hover:hover)_and_(pointer:fine)]:hover:bg-canvas"
                )}
              >
                {/* Real Mini Editorial Photo Thumbnail */}
                <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-[11px] bg-surface sm:h-20 sm:w-full lg:h-13 lg:w-18">
                  <Image
                    src={thumb}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 96px, (max-width: 1023px) 240px, 96px"
                    className={cn(
                      "object-cover object-top transition-transform duration-300",
                      isActive ? "scale-105" : "scale-100"
                    )}
                  />
                </span>

                <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:w-full">
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-heading text-xs font-bold tabular-nums",
                        isActive ? "text-lime" : "text-ink-subtle"
                      )}
                    >
                      {chapter.shortNumber}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden size-2.5 shrink-0 rounded-full ring-1 ring-ink/10 sm:inline-block lg:hidden"
                      style={{
                        backgroundColor: chapter.accentHex,
                        opacity: isActive ? 1 : 0.85,
                      }}
                    />
                  </span>
                  <span className="font-heading text-[0.95rem] leading-snug font-medium tracking-[-0.015em] sm:text-[0.92rem] lg:truncate lg:text-base">
                    {chapter.shortTab}
                  </span>
                </span>

                {/* Active Color Dot (Mobile & Desktop) */}
                <span
                  aria-hidden="true"
                  className="mr-1.5 size-2.5 shrink-0 rounded-full ring-1 ring-ink/10 transition-transform duration-200 sm:hidden lg:inline-block"
                  style={{
                    backgroundColor: chapter.accentHex,
                    transform: isActive ? "scale(1)" : "scale(0.8)",
                    opacity: isActive ? 1 : 0.85,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Single-Screen Unified Photo Spotlight Stage */}
        <div className="mt-5 sm:mt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeChapter.id}
              role="tabpanel"
              id={`cap-panel-${activeChapter.id}`}
              aria-labelledby={`cap-tab-${activeChapter.id}`}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
              }
              transition={{
                duration: shouldReduceMotion ? 0.14 : 0.24,
                ease: EDITORIAL_EASE,
              }}
              className="grid grid-cols-1 items-center gap-6 rounded-[22px] border p-4 sm:gap-8 sm:rounded-[30px] sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9"
              style={{
                backgroundColor: activeChapter.surfaceHex,
                borderColor: activeChapter.borderHex,
              }}
            >
              {/* LEFT — Large Authentic Daylight Editorial Photograph */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-ink/10 bg-surface shadow-[0_18px_42px_-24px_rgba(32,34,29,0.28)] sm:rounded-[24px]">
                  <Image
                    src={activePhoto}
                    alt={activeChapter.photoAlt}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 620px"
                    className="object-cover object-top"
                  />

                  {/* Subtle Bottom Legibility Scrim for Caption Pill */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#181A16]/55 to-transparent"
                  />

                  {/* Minimal Pure-White Floating Caption Pill */}
                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-2 sm:right-5 sm:bottom-5 sm:left-5">
                    <div className="inline-flex max-w-full items-center gap-2.5 rounded-full bg-surface/96 px-3.5 py-2 shadow-sm backdrop-blur-xs sm:px-4">
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: activeChapter.accentHex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-heading text-xs font-semibold text-ink sm:text-[0.84rem]">
                          {activeChapter.photoCaption}
                        </p>
                        <p className="hidden truncate text-[0.72rem] text-ink-muted sm:block">
                          {activeChapter.photoCaptionSub}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT — Short Heading + 4 Big Icon Tiles + Calm 1-Line Detail Strip */}
              <div className="flex flex-col gap-5 lg:col-span-6">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-surface/85 px-3 py-1 font-heading text-xs font-semibold text-ink">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: activeChapter.accentHex }}
                      aria-hidden="true"
                    />
                    {activeChapter.eyebrow}
                  </span>

                  <h3 className="mt-3 font-heading text-xl leading-[1.2] font-medium tracking-[-0.025em] text-ink sm:text-[1.75rem]">
                    {activeChapter.heading}
                  </h3>
                  <p className="type-supporting mt-2 max-w-[48ch] text-ink/78">
                    {activeChapter.summary}
                  </p>
                </div>

                {/* 4 Large, Instant-Read Icon Tiles (No Paragraph Walls!) */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeChapter.items.map((cap, idx) => {
                    const Icon = ICON_MAP[cap.icon];
                    const isSelected = idx === activeTileIdx;
                    return (
                      <button
                        key={cap.title}
                        type="button"
                        onClick={() => setActiveTileIdx(idx)}
                        onMouseEnter={() => setActiveTileIdx(idx)}
                        onFocus={() => setActiveTileIdx(idx)}
                        aria-pressed={isSelected}
                        className={cn(
                          "flex min-h-[84px] items-start gap-3.5 rounded-[18px] border bg-surface p-4 text-left transition-[border-color,box-shadow,transform] duration-180 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                          isSelected
                            ? "border-ink shadow-[0_12px_26px_-16px_rgba(32,34,29,0.28)]"
                            : "border-ink/10 hover:border-ink/30"
                        )}
                      >
                        <span
                          className="flex size-11 shrink-0 items-center justify-center rounded-2xl text-ink"
                          style={{
                            backgroundColor: isSelected
                              ? activeChapter.accentHex
                              : activeChapter.surfaceHex,
                          }}
                        >
                          <Icon className="size-5" strokeWidth={1.9} />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-heading text-[0.98rem] leading-snug font-semibold tracking-[-0.015em] text-ink">
                            {cap.shortTitle}
                          </span>
                          <span className="mt-0.5 block text-[0.84rem] leading-snug text-ink-muted">
                            {cap.shortHint}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Single Calm 1-Line Detail Strip (Updates Instantly on Tap/Hover) */}
                <div className="min-h-[72px] rounded-[18px] border border-ink/10 bg-surface/92 px-4 py-3.5 sm:px-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${activeChapter.id}-${activeItem.title}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: 0.16 }}
                      className="flex items-start gap-3"
                    >
                      <span
                        className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-ink"
                        style={{ backgroundColor: activeChapter.accentHex }}
                        aria-hidden="true"
                      >
                        <ActiveTipIcon className="size-3.5" strokeWidth={2.2} />
                      </span>
                      <p className="text-[0.9375rem] leading-relaxed text-ink">
                        <span className="font-heading font-semibold">
                          {activeItem.shortTitle}:
                        </span>{" "}
                        <span className="text-ink-muted">
                          {activeItem.plainDetail}
                        </span>
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
