"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check } from "lucide-react";

import { SectionHeader } from "@/components/shared/SectionHeader";
import { EditorialArrowLink } from "@/components/shared/EditorialArrowLink";
import { ServiceVisual } from "@/components/mockups/ServiceVisuals";
import { SERVICES_DATA } from "@/data/services";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ServicesSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const blocks = gsap.utils.toArray<HTMLElement>(".service-editorial-block");
        blocks.forEach((block) => {
          const visual = block.querySelector(".service-visual-reveal");
          const copy = block.querySelector(".service-copy-reveal");

          if (visual) {
            gsap.from(visual, {
              autoAlpha: 0,
              y: 20,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: block,
                start: "top 88%",
                once: true,
              },
            });
          }

          if (copy) {
            gsap.from(copy, {
              autoAlpha: 0,
              y: 22,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: block,
                start: "top 88%",
                once: true,
              },
            });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const [service01, service02, service03, service04] = SERVICES_DATA;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 flex flex-col gap-4 px-1.5 sm:mb-16 sm:gap-6 sm:px-2 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="What We Build"
            heading={
              <>
                Turning learning ideas into{" "}
                <span className="type-serif-accent font-normal">powerful</span> digital
                products.
              </>
            }
            description="Four specialized engineering practices designed around how modern institutions, academies, and EdTech companies deliver education."
          />
          <p className="type-meta max-w-xs text-ink-muted lg:text-right">
            Every engagement includes custom UX architecture, clean TypeScript engineering, and full IP handover.
          </p>
        </div>

        {/* Asymmetric Editorial Composition — Zero Repetitive Identical Cards */}
        <div className="flex flex-col gap-6 lg:gap-8">
          {/* 01 — Full-Width Hero Service Split */}
          <article className="service-editorial-block grid grid-cols-1 items-center gap-6 rounded-[22px] border border-border bg-surface p-4 sm:gap-8 sm:rounded-[30px] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="service-copy-reveal flex flex-col gap-5 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-heading text-sm font-semibold text-ink-subtle">
                  {service01.number}
                </span>
                <span className="h-px flex-1 bg-border" />
                <span className="rounded-full bg-soft-green px-3 py-1 text-[0.7rem] font-medium text-ink">
                  Flagship Practice
                </span>
              </div>

              <h3 className="type-subheading text-ink">{service01.title}</h3>
              <p className="type-body text-ink-muted">{service01.tagline}</p>
              <p className="type-supporting text-ink-muted">{service01.description}</p>

              <ul className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2 lg:grid-cols-1">
                {service01.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2.5 text-sm text-ink">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-canvas text-ink">
                      <Check className="size-3" strokeWidth={2.2} />
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <EditorialArrowLink href={`/services/${service01.slug}`}>
                  Explore Custom LMS Development
                </EditorialArrowLink>
              </div>
            </div>

            <div className="service-visual-reveal lg:col-span-7">
              <ServiceVisual type={service01.visualType} />
            </div>
          </article>

          {/* 02 & 03 — Staggered Asymmetric Two-Column Pairing */}
          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-8">
            <article className="service-editorial-block flex flex-col justify-between gap-6 rounded-[22px] border border-border bg-surface p-4 sm:gap-7 sm:rounded-[30px] sm:p-9 lg:col-span-7">
              <div className="service-copy-reveal flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-heading text-sm font-semibold text-ink-subtle">
                    {service02.number}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                  <span className="rounded-full bg-lavender/70 px-3 py-1 text-[0.7rem] font-medium text-ink">
                    Campuses &amp; Schools
                  </span>
                </div>
                <h3 className="type-service text-ink">{service02.title}</h3>
                <p className="type-body max-w-[52ch] text-ink-muted">
                  {service02.tagline} {service02.description}
                </p>
              </div>

              <div className="service-visual-reveal">
                <ServiceVisual type={service02.visualType} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <div className="flex flex-wrap gap-2">
                  {service02.capabilities.slice(0, 2).map((cap) => (
                    <span
                      key={cap}
                      className="rounded-full border border-border bg-surface-warm px-3 py-1 text-xs text-ink-muted"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <EditorialArrowLink href={`/services/${service02.slug}`}>
                  Explore Education Portals
                </EditorialArrowLink>
              </div>
            </article>

            <article className="service-editorial-block flex flex-col justify-between gap-6 rounded-[22px] border border-border bg-surface p-4 sm:gap-7 sm:rounded-[30px] sm:p-9 lg:col-span-5">
              <div className="service-copy-reveal flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-heading text-sm font-semibold text-ink-subtle">
                    {service03.number}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                  <span className="rounded-full bg-cyan px-3 py-1 text-[0.7rem] font-medium text-ink">
                    Enterprise L&amp;D
                  </span>
                </div>
                <h3 className="type-service text-ink">{service03.title}</h3>
                <p className="type-supporting text-ink-muted">{service03.tagline}</p>
              </div>

              <div className="service-visual-reveal">
                <ServiceVisual type={service03.visualType} />
              </div>

              <div className="flex flex-col gap-4 border-t border-border pt-5">
                <p className="type-supporting text-ink-muted">{service03.description}</p>
                <EditorialArrowLink href={`/services/${service03.slug}`}>
                  Explore Corporate Training LMS
                </EditorialArrowLink>
              </div>
            </article>
          </div>

          {/* 04 — Full-Width Reversed Editorial Split */}
          <article className="service-editorial-block grid grid-cols-1 items-center gap-6 rounded-[22px] border border-border bg-surface p-4 sm:gap-8 sm:rounded-[30px] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="service-visual-reveal order-2 lg:order-1 lg:col-span-7">
              <ServiceVisual type={service04.visualType} />
            </div>

            <div className="service-copy-reveal order-1 flex flex-col gap-5 lg:order-2 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-heading text-sm font-semibold text-ink-subtle">
                  {service04.number}
                </span>
                <span className="h-px flex-1 bg-border" />
                <span className="rounded-full bg-lime px-3 py-1 text-[0.7rem] font-semibold text-ink">
                  Multi-Tenant SaaS
                </span>
              </div>

              <h3 className="type-subheading text-ink">{service04.title}</h3>
              <p className="type-body text-ink-muted">{service04.tagline}</p>
              <p className="type-supporting text-ink-muted">{service04.description}</p>

              <ul className="flex flex-col gap-2.5 pt-1">
                {service04.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2.5 text-sm text-ink">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-canvas text-ink">
                      <Check className="size-3" strokeWidth={2.2} />
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <EditorialArrowLink href={`/services/${service04.slug}`}>
                  Explore EdTech SaaS Development
                </EditorialArrowLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
