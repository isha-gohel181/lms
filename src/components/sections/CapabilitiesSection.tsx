"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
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
import { CapabilityMicroVisual } from "@/components/mockups/CapabilityMicroVisuals";
import {
  CAPABILITY_CHAPTERS,
  type CapabilityIconName,
} from "@/data/capabilities";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

export function CapabilitiesSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chapters = gsap.utils.toArray<HTMLElement>(".capability-chapter");
        chapters.forEach((chapter) => {
          gsap.from(chapter, {
            autoAlpha: 0,
            y: 26,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: chapter,
              start: "top 88%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px] rounded-[22px] border border-border bg-surface px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <SectionHeader
          eyebrow="Core LMS Capabilities"
          heading={
            <>
              Everything needed to run a{" "}
              <span className="type-serif-accent font-normal">modern</span> learning
              business.
            </>
          }
          description="Twelve foundational capabilities engineered as cohesive modules — tailored cleanly to your teaching workflow rather than bolted together from fragile third-party plugins."
        />

        {/* Alternating Thematic Editorial Bands */}
        <div className="mt-9 flex flex-col gap-6 sm:mt-14 sm:gap-10 lg:gap-14">
          {CAPABILITY_CHAPTERS.map((chapter, index) => {
            const visualOnLeft = index % 2 === 1;
            return (
              <div
                key={chapter.id}
                className={cn(
                  "capability-chapter grid grid-cols-1 items-center gap-6 rounded-[20px] border border-border p-4 sm:gap-8 sm:rounded-[28px] sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-11",
                  chapter.accentBg
                )}
              >
                {/* Micro-UI Visual + Chapter Intro */}
                <div
                  className={cn(
                    "flex flex-col gap-6 lg:col-span-5",
                    visualOnLeft ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <div className="flex flex-col gap-2.5">
                    <span className="type-eyebrow text-ink-muted">{chapter.eyebrow}</span>
                    <h3 className="type-service text-ink">{chapter.heading}</h3>
                    <p className="type-supporting text-ink-muted">{chapter.summary}</p>
                  </div>
                  <CapabilityMicroVisual type={chapter.visualType} />
                </div>

                {/* 4 Structured Capability Rows */}
                <div
                  className={cn(
                    "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7",
                    visualOnLeft ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  {chapter.items.map((cap) => {
                    const Icon = ICON_MAP[cap.icon];
                    return (
                      <div
                        key={cap.title}
                        className="flex flex-col gap-2.5 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-border-strong sm:gap-3 sm:p-5"
                      >
                        <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface-warm text-ink">
                          <Icon className="size-4.5" strokeWidth={1.65} />
                        </span>
                        <h4 className="font-heading text-base font-medium tracking-[-0.015em] text-ink">
                          {cap.title}
                        </h4>
                        <p className="type-supporting text-ink-muted">
                          {cap.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
