"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroFloatingObjects } from "@/components/hero/HeroFloatingObjects";
import { HeroLmsPreview } from "@/components/mockups/HeroLmsPreview";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import {
  HERO_PREVIEW_TABS,
  type HeroPreviewTabId,
} from "@/data/platform-views";
import { SITE_BRAND } from "@/data/navigation";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const { openModal } = useInquiryModal();
  const [activeTab, setActiveTab] = React.useState<HeroPreviewTabId>("platform");
  const heroStageRef = React.useRef<HTMLDivElement | null>(null);
  const heroScopeRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-eyebrow", {
          autoAlpha: 0,
          y: 12,
          duration: 0.5,
        })
          .from(
            ".hero-word",
            {
              yPercent: 110,
              autoAlpha: 0,
              duration: 0.72,
              stagger: 0.065,
            },
            "-=0.25"
          )
          .from(
            ".hero-copy, .hero-ctas",
            {
              autoAlpha: 0,
              y: 16,
              duration: 0.6,
              stagger: 0.09,
            },
            "-=0.38"
          )
          .from(
            ".hero-showcase-dock",
            {
              autoAlpha: 0,
              y: 28,
              duration: 0.75,
            },
            "-=0.32"
          );
      });

      return () => mm.revert();
    },
    { scope: heroScopeRef }
  );

  const activeTabInfo =
    HERO_PREVIEW_TABS.find((t) => t.id === activeTab) ?? HERO_PREVIEW_TABS[0];

  return (
    <section
      ref={heroScopeRef}
      className="px-2.5 pt-2.5 pb-4 sm:px-5 sm:pt-5 lg:px-7 lg:pt-6"
    >
      {/* Large Rounded White Website Container Inside Soft Lime Canvas */}
      <div className="shell-surface mx-auto max-w-[1380px] overflow-x-clip rounded-[22px] border border-border sm:rounded-[34px] lg:rounded-[40px]">
        {/* Integrated Compact Navigation Bar */}
        <SiteHeader mode="hero-embedded" />

        {/* Centered Editorial Hero Stage with Floating 3D Educational Sculptures */}
        <div
          ref={heroStageRef}
          className="relative px-4 pt-16 pb-8 sm:px-10 sm:pt-22 sm:pb-12 lg:px-16 lg:pt-24 lg:pb-14"
        >
          <HeroFloatingObjects containerRef={heroStageRef} />

          <div className="relative z-10 mx-auto flex max-w-[680px] flex-col items-center text-center xl:max-w-[780px]">
            {/* Credibility Positioning Label */}
            <div className="hero-eyebrow inline-flex max-w-[260px] items-center gap-2 rounded-full border border-border bg-surface-warm px-3 py-1.5 shadow-[0_1px_2px_rgba(32,34,29,0.03)] sm:max-w-none sm:px-3.5">
              <span className="size-2 shrink-0 rounded-full bg-lime ring-2 ring-soft-green" />
              <span className="text-[0.66rem] font-medium leading-snug tracking-[0.03em] text-ink-muted sm:text-xs sm:tracking-[0.04em]">
                {SITE_BRAND.tagline}
              </span>
            </div>

            {/* Word-by-Word Masked Headline */}
            <h1 className="type-hero mt-5 text-ink sm:mt-7">
              <span className="block">
                <span className="inline-block overflow-hidden align-bottom pb-1">
                  <span className="hero-word inline-block">Build</span>
                </span>{" "}
                <span className="inline-block overflow-hidden align-bottom pb-1">
                  <span className="hero-word inline-block">smarter</span>
                </span>{" "}
                <span className="inline-block overflow-hidden align-bottom pb-1">
                  <span className="hero-word type-serif-accent inline-block font-normal">
                    learning
                  </span>
                </span>
              </span>
              <span className="block">
                <span className="inline-block overflow-hidden align-bottom pb-1">
                  <span className="hero-word inline-block">experiences.</span>
                </span>
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="hero-copy type-body mt-4 max-w-[52ch] text-ink-muted sm:mt-6">
              We engineer powerful LMS platforms that help education businesses teach,
              manage and grow without limits.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-ctas mt-6 flex w-full flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
              <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => openModal({ intent: "project" })}
              >
                Discuss Your Project
                <ArrowRight data-icon="inline-end" strokeWidth={1.75} />
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                <Link href="#work">
                  <Compass data-icon="inline-start" strokeWidth={1.7} />
                  Explore Our Work
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Hero Product Showcase Dock */}
        <div className="hero-showcase-dock px-3 pb-4 sm:px-8 sm:pb-8 lg:px-12 lg:pb-12">
          {/* Compact Interactive Capability Switcher Row */}
          <div className="mx-auto mb-4 flex w-full flex-col items-center gap-2.5 sm:mb-5 sm:gap-3">
            <div className="relative w-full max-w-full sm:w-auto">
              <div
                role="tablist"
                aria-label="LMS Platform Perspectives"
                className="no-scrollbar flex w-full snap-x snap-mandatory items-center gap-1 overflow-x-auto rounded-2xl border border-border bg-surface-warm p-1.5 sm:w-fit sm:rounded-full"
              >
                {HERO_PREVIEW_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "relative min-h-9 shrink-0 snap-start rounded-xl px-3.5 py-2 font-sans text-xs font-medium transition-colors sm:min-h-0 sm:rounded-full sm:px-4 sm:py-1.5 sm:text-[0.8125rem]",
                        isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-tab-pill"
                          transition={{ type: "spring", duration: 0.36, bounce: 0.14 }}
                          className="absolute inset-0 rounded-xl bg-lime shadow-[0_1px_2px_rgba(32,34,29,0.08)] sm:rounded-full"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 right-0 bottom-1.5 w-7 rounded-r-2xl bg-gradient-to-l from-surface-warm to-transparent sm:hidden"
              />
            </div>
            <p className="max-w-xl px-2 text-center text-xs text-ink-muted">
              {activeTabInfo.caption}
            </p>
          </div>

          {/* Large Realistic LMS Dashboard Surface */}
          <div className="rounded-[18px] border border-border bg-canvas/65 p-1.5 sm:rounded-[30px] sm:p-4">
            <HeroLmsPreview activeTab={activeTab} />
          </div>
        </div>
      </div>
    </section>
  );
}
