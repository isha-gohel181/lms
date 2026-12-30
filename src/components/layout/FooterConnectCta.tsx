"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import { SITE_BRAND } from "@/data/navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FooterConnectCta() {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { openModal } = useInquiryModal();

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const textItems = root.querySelectorAll<HTMLElement>(
          ".footer-cta-copy-item"
        );
        const visual = root.querySelector<HTMLElement>(".footer-cta-visual");

        if (textItems.length > 0) {
          gsap.from(textItems, {
            autoAlpha: 0,
            y: 16,
            duration: 0.6,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: root,
              start: "top 88%",
              once: true,
            },
          });
        }

        if (visual) {
          gsap.from(visual, {
            autoAlpha: 0,
            y: 18,
            duration: 0.7,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: root,
              start: "top 88%",
              once: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="rounded-[20px] border border-[#CFE89B] bg-soft-green p-5 sm:rounded-[28px] sm:p-8 lg:p-11"
    >
      <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[1.12fr_0.88fr] md:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-11">
        {/* Left Column — Soft-Green Editorial Copy & Effortless Contact Options */}
        <div className="flex flex-col items-start gap-4 sm:gap-5">
          <div className="footer-cta-copy-item inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface/90 px-3.5 py-1.5 text-ink">
            <span
              className="size-2 rounded-full bg-ink"
              aria-hidden="true"
            />
            <span className="type-eyebrow">Let&apos;s Connect</span>
          </div>

          <h2 className="footer-cta-copy-item font-heading text-[clamp(1.75rem,3.6vw,3.15rem)] leading-[1.09] font-medium tracking-[-0.03em] text-balance text-ink">
            Have a learning idea? Let&apos;s bring it to{" "}
            <span className="type-serif-accent font-normal">life</span>.
          </h2>

          <p className="footer-cta-copy-item type-body max-w-[50ch] text-ink/80">
            Whether you&apos;re launching a coaching platform, upgrading a
            school portal, or building employee training, talk to us in plain
            language and we&apos;ll map the simplest path forward.
          </p>

          {/* Primary & Secondary Call Actions */}
          <div className="footer-cta-copy-item mt-1 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Button
              size="lg"
              className="group/cta min-h-12 w-full sm:w-auto"
              onClick={() => openModal({ intent: "project" })}
            >
              Book a Free Call
              <ArrowRight
                data-icon="inline-end"
                strokeWidth={1.85}
                className="transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover/cta:translate-x-0.5"
              />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="group/consult min-h-12 w-full border-ink/15 bg-surface text-ink hover:border-ink/30 hover:bg-surface-warm sm:w-auto"
              onClick={() => openModal({ intent: "consultation" })}
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight
                data-icon="inline-end"
                className="size-4 shrink-0 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover/consult:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover/consult:-translate-y-0.5"
                strokeWidth={1.85}
              />
            </Button>
          </div>

          {/* Direct Easy-Reach Contact Strip (Call · WhatsApp · Email) */}
          <div className="footer-cta-copy-item mt-2 w-full border-t border-ink/12 pt-5">
            <p className="text-sm font-medium text-ink/80">
              Or reach us directly — whichever is easiest for you:
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_BRAND.contactPhoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/12 bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Phone className="size-4 shrink-0 text-[#49790F]" strokeWidth={1.9} />
                <span>{SITE_BRAND.contactPhone}</span>
              </a>

              <a
                href={SITE_BRAND.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/12 bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <MessageCircle
                  className="size-4 shrink-0 text-[#49790F]"
                  strokeWidth={1.9}
                />
                <span>{SITE_BRAND.whatsappLabel}</span>
              </a>

              <a
                href={`mailto:${SITE_BRAND.contactEmail}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/12 bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Mail className="size-4 shrink-0 text-[#49790F]" strokeWidth={1.9} />
                <span>{SITE_BRAND.contactEmail}</span>
              </a>
            </div>

            <p className="mt-3.5 text-sm text-ink/75">
              Prefer a full project form?{" "}
              <Link
                href="/contact"
                className="font-medium text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink"
              >
                Visit our Contact page
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Right Column — Transparent Animated Webinar Illustration Directly on Soft-Green */}
        <div className="footer-cta-visual flex items-center justify-center md:justify-end">
          <div className="-my-6 flex w-full max-w-[360px] items-center justify-center sm:-my-10 sm:max-w-[430px] md:-my-8 md:max-w-[400px] lg:-my-14 lg:max-w-[500px]">
            <Image
              src="/images/footer/Webinar-transparent.webp"
              alt="Animated illustration of an online learning webinar on a laptop with a conversation bubble and indoor plants"
              width={500}
              height={500}
              unoptimized
              className="h-auto w-full select-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
