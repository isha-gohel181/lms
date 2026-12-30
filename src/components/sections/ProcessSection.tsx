"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { SectionHeader } from "@/components/shared/SectionHeader";
import { DEVELOPMENT_PROCESS } from "@/data/company";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProcessSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scrubbed GPU-composited progress rail
        gsap.fromTo(
          ".process-rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-timeline",
              start: "top 72%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );

        // Progressive step reveals
        const steps = gsap.utils.toArray<HTMLElement>(".process-step-card");
        steps.forEach((step) => {
          gsap.from(step, {
            autoAlpha: 0,
            y: 26,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: step,
              start: "top 84%",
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
      id="process"
      ref={sectionRef}
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px] rounded-[22px] border border-border bg-surface px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-9 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Lead */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SectionHeader
              eyebrow="Development Process"
              heading={
                <>
                  From the first idea to a platform{" "}
                  <span className="type-serif-accent font-normal">ready</span> to scale.
                </>
              }
              description="Five structured phases that remove ambiguity from custom LMS engineering — giving your academic and business stakeholders full visibility from scoping through post-launch support."
            />

            <div className="mt-8 rounded-2xl border border-border bg-canvas/75 p-5">
              <p className="type-eyebrow text-ink-muted">Transparent Cadence</p>
              <p className="type-supporting mt-2 text-ink">
                Every sprint ships to a live staging environment where your instructors,
                coordinators, and leadership can test real workflows early.
              </p>
            </div>
          </div>

          {/* Right Connected 5-Step Timeline */}
          <div className="process-timeline relative pl-7 sm:pl-12 lg:col-span-7">
            {/* Background Rail */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-2.5 w-0.5 bg-border sm:left-4"
            />
            {/* Animated Progress Rail */}
            <div
              aria-hidden="true"
              className="process-rail-fill absolute top-3 bottom-3 left-2.5 w-0.5 origin-top bg-ink sm:left-4"
              style={{ willChange: "transform" }}
            />

            <ol className="flex flex-col gap-5 sm:gap-8">
              {DEVELOPMENT_PROCESS.map((step) => (
                <li
                  key={step.number}
                  className="process-step-card relative rounded-[20px] border border-border bg-surface-warm p-4 transition-colors hover:border-border-strong hover:bg-surface sm:rounded-[24px] sm:p-7"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-5 -left-[29px] flex size-6 items-center justify-center rounded-full border-2 border-ink bg-lime font-heading text-[0.62rem] font-semibold text-ink sm:top-7 sm:-left-[45px] sm:size-7"
                  >
                    {step.number}
                  </span>

                  <div className="flex flex-col gap-2.5 sm:gap-3">
                    <div className="flex flex-col items-start gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2">
                      <span className="type-eyebrow text-ink-muted">
                        Phase {step.number}
                      </span>
                      <span className="text-xs font-medium text-ink-subtle">
                        {step.summary}
                      </span>
                    </div>

                    <h3 className="type-service text-ink">{step.title}</h3>
                    <p className="type-body text-ink-muted">{step.details}</p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {step.deliverables.map((del) => (
                        <span
                          key={del}
                          className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
