"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Calendar } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";

gsap.registerPlugin(useGSAP);

export function FinalCtaSection() {
  const { openModal } = useInquiryModal();
  const containerRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".cta-orb-a", {
          y: -12,
          rotation: 8,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".cta-orb-b", {
          y: 14,
          rotation: -10,
          duration: 6.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="px-2.5 pt-8 pb-5 sm:px-5 sm:pt-14 sm:pb-6 lg:px-7 lg:pt-16"
    >
      <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[24px] border border-[#CFE89B] bg-soft-green px-5 py-12 text-center sm:rounded-[40px] sm:px-12 sm:py-22 lg:px-20 lg:py-26">
        {/* Subtle Architectural Decorative Elements */}
        <div
          aria-hidden="true"
          className="cta-orb-a pointer-events-none absolute -top-10 -left-10 size-28 rounded-[28px] border border-ink/8 bg-lime/65 sm:size-60 sm:rounded-[36px]"
        />
        <div
          aria-hidden="true"
          className="cta-orb-b pointer-events-none absolute -right-10 -bottom-10 size-32 rounded-full border border-ink/8 bg-surface/65 sm:-right-12 sm:-bottom-12 sm:size-64"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-[18%] hidden size-4 rounded-full bg-lavender lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-14 left-[18%] hidden h-3 w-8 rotate-[-14deg] rounded-full bg-cyan lg:block"
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface/85 px-3.5 py-1.5">
            <span className="size-2 rounded-full bg-ink" />
            <span className="type-eyebrow text-ink">Start Building With Us</span>
          </div>

          <h2 className="type-section mt-5 text-ink sm:mt-6">
            Your next learning platform{" "}
            <span className="type-serif-accent font-normal">starts</span> here.
          </h2>

          <p className="type-body mt-4 max-w-[50ch] text-ink/75 sm:mt-5">
            Tell us what you&apos;re planning to build. Let&apos;s turn your learning vision into
            a powerful digital experience.
          </p>

          <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => openModal({ intent: "project" })}
            >
              Start Your Project
              <ArrowRight data-icon="inline-end" strokeWidth={1.8} />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => openModal({ intent: "consultation" })}
            >
              <Calendar data-icon="inline-start" strokeWidth={1.75} />
              Schedule a Consultation
            </Button>
          </div>

          <p className="mt-5 text-xs text-ink/65">
            Prefer a detailed brief?{" "}
            <Link
              href="/contact"
              className="font-medium text-ink underline underline-offset-4 hover:text-ink/75"
            >
              Visit our dedicated project inquiry page
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
