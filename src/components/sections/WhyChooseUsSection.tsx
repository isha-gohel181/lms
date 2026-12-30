"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import { WHY_CHOOSE_US } from "@/data/company";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function WhyChooseUsSection() {
  const { openModal } = useInquiryModal();
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".why-pillar", {
          autoAlpha: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-grid",
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div className="bg-dark-grid mx-auto max-w-[1380px] rounded-[24px] border border-white/10 bg-charcoal px-4 py-10 text-white sm:rounded-[38px] sm:px-10 sm:py-18 lg:px-14 lg:py-22">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            tone="dark"
            eyebrow="Why Choose Us"
            heading={
              <>
                Not just software. A{" "}
                <span className="type-serif-accent font-normal text-lime">
                  long-term
                </span>{" "}
                technology partner.
              </>
            }
            description="Learning platforms evolve alongside every cohort, regulation, and business model shift. We engineer durable foundations and remain invested well past launch day."
          />

          <Button
            variant="lime"
            size="lg"
            onClick={() => openModal({ intent: "consultation" })}
            className="w-full shrink-0 sm:w-fit"
          >
            Talk to an LMS Architect
            <ArrowRight data-icon="inline-end" strokeWidth={1.8} />
          </Button>
        </div>

        {/* 4 Editorial Architectural Pillars */}
        <div className="why-grid mt-9 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-white/10 bg-white/10 sm:mt-14 sm:rounded-[26px] md:grid-cols-2">
          {WHY_CHOOSE_US.map((pillar) => (
            <div
              key={pillar.number}
              className="why-pillar flex flex-col justify-between gap-5 bg-charcoal p-5 transition-colors hover:bg-charcoal-elevated sm:gap-7 sm:p-10"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-semibold text-lime">
                    {pillar.number}
                  </span>
                  <span className="size-2 rounded-full bg-white/15" />
                </div>
                <h3 className="font-heading text-2xl font-medium tracking-[-0.025em] text-white sm:text-[1.75rem]">
                  {pillar.title}
                </h3>
                <p className="type-body max-w-[46ch] text-white/70">
                  {pillar.description}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="type-meta text-lime/90">{pillar.commitment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
