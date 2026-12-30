"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PortfolioMockup } from "@/components/mockups/PortfolioMockups";
import { FEATURED_PROJECTS } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function PortfolioSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".portfolio-showcase-card");
        cards.forEach((card) => {
          gsap.from(card, {
            autoAlpha: 0,
            y: 22,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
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

  const [project01, project02, project03] = FEATURED_PROJECTS;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 flex flex-col gap-4 px-1.5 sm:mb-14 sm:gap-5 sm:px-2 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Our Work · Featured Platforms"
            heading={
              <>
                Real platforms.{" "}
                <span className="type-serif-accent font-normal">Thoughtful</span>{" "}
                engineering.
              </>
            }
            description="See three clear examples of the learning platforms we build — for coaching institutes, schools & colleges, and company training teams. Each card is a clearly labeled sample showcase ready to be replaced with your live client work."
          />

          <Badge variant="placeholder" className="w-fit px-3.5 py-1.5 text-xs">
            Sample Showcases · Ready for Live Client Work
          </Badge>
        </div>

        {/* Clean, Spacious Non-Overlapping Vertical Showcase Stack */}
        <div className="flex flex-col gap-7 sm:gap-9 lg:gap-11">
          {/* PROJECT 01 — Spacious Panoramic Light Showcase */}
          <article className="portfolio-showcase-card editorial-card-shadow overflow-hidden rounded-[22px] border border-border bg-surface p-5 sm:rounded-[32px] sm:p-9 lg:p-11">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading text-xs font-semibold text-ink-subtle">
                  {project01.number}
                </span>
                <Badge variant="soft-green">{project01.industry}</Badge>
                <Badge variant="outline">{project01.category}</Badge>
                <Badge variant="placeholder">{project01.sampleLabel}</Badge>
              </div>
              <Button
                size="default"
                className="w-full sm:w-auto"
                asChild
              >
                <Link href={`/work/${project01.slug}`}>
                  View Case Study
                  <ArrowUpRight data-icon="inline-end" strokeWidth={1.8} />
                </Link>
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h3 className="type-project text-ink">{project01.title}</h3>
                <p className="type-body mt-3 max-w-[60ch] text-ink-muted">
                  {project01.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
                {project01.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface-warm px-3 py-1 text-xs font-medium text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-[20px] border border-border bg-canvas/75 p-2.5 sm:mt-7 sm:rounded-[26px] sm:p-5 lg:p-6">
              <PortfolioMockup layout="full-width" />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project01.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface-warm px-4 py-3 text-sm font-medium text-ink"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-[#49790F]"
                    strokeWidth={1.9}
                  />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </article>

          {/* PROJECT 02 — Spacious Split-Screen Showcase */}
          <article className="portfolio-showcase-card editorial-card-shadow overflow-hidden rounded-[22px] border border-border bg-surface-warm p-5 sm:rounded-[32px] sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading text-xs font-semibold text-ink-subtle">
                {project02.number}
              </span>
              <Badge variant="lavender">{project02.industry}</Badge>
              <Badge variant="outline">{project02.category}</Badge>
              <Badge variant="placeholder">{project02.sampleLabel}</Badge>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-11">
              <div className="rounded-[20px] border border-border bg-lavender/35 p-3 sm:rounded-[26px] sm:p-5 lg:col-span-7">
                <PortfolioMockup layout="split" />
              </div>

              <div className="flex flex-col gap-5 lg:col-span-5">
                <h3 className="type-project text-ink">{project02.title}</h3>
                <p className="type-body text-ink-muted">{project02.summary}</p>

                <ul className="flex flex-col gap-3">
                  {project02.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[0.9375rem] font-medium text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4.5 shrink-0 text-[#49790F]"
                        strokeWidth={1.9}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project02.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Button size="lg" className="w-full sm:w-auto" asChild>
                    <Link href={`/work/${project02.slug}`}>
                      View Case Study
                      <ArrowUpRight data-icon="inline-end" strokeWidth={1.8} />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </article>

          {/* PROJECT 03 — Clean Matte Charcoal Desktop + Mobile Showcase */}
          <article className="portfolio-showcase-card overflow-hidden rounded-[22px] border border-white/12 bg-charcoal p-5 text-white shadow-[0_24px_56px_-22px_rgba(24,26,22,0.38)] sm:rounded-[32px] sm:p-9 lg:p-11">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading text-xs font-semibold text-lime">
                  {project03.number}
                </span>
                <Badge variant="lime">{project03.industry}</Badge>
                <Badge variant="charcoal">{project03.category}</Badge>
                <span className="rounded-full border border-dashed border-white/30 px-3 py-1 text-xs font-medium text-white/80">
                  {project03.sampleLabel}
                </span>
              </div>

              <Button
                variant="lime"
                size="default"
                className="w-full sm:w-auto"
                asChild
              >
                <Link href={`/work/${project03.slug}`}>
                  View Case Study
                  <ArrowUpRight data-icon="inline-end" strokeWidth={1.8} />
                </Link>
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h3 className="type-project text-white">{project03.title}</h3>
                <p className="type-body mt-3 max-w-[58ch] text-white/80">
                  {project03.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
                {project03.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/6 px-3 py-1 text-xs font-medium text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 sm:mt-7">
              <PortfolioMockup layout="desktop-mobile" />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project03.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 text-sm font-medium text-white/95"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-lime"
                    strokeWidth={1.9}
                  />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
