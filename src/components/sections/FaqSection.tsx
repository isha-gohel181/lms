"use client";

import * as React from "react";
import { ArrowRight, HelpCircle } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import { HOME_FAQS } from "@/data/company";

export function FaqSection() {
  const { openModal } = useInquiryModal();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="px-2.5 py-8 sm:px-5 sm:py-14 lg:px-7 lg:py-18"
    >
      <div className="mx-auto max-w-[1380px] rounded-[22px] border border-border bg-surface px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-14 lg:py-18">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Calm Intro Column */}
          <div className="flex flex-col justify-between gap-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SectionHeader
              eyebrow="Common Questions"
              heading={
                <>
                  Clear answers{" "}
                  <span className="type-serif-accent font-normal">before</span>{" "}
                  we start.
                </>
              }
              description="Straightforward answers in plain language — covering timelines, full ownership, ease of use, course migration, and ongoing support."
            />

            <div className="rounded-[20px] border border-border bg-surface-warm p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-soft-green text-ink">
                  <HelpCircle className="size-4.5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="font-heading text-base font-medium text-ink">
                    Still have a specific question?
                  </p>
                  <p className="type-supporting mt-1 text-ink-muted">
                    Tell us how your institute or team teaches — we&apos;ll give
                    you an honest, no-pressure answer within one business day.
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <Button
                  variant="outline"
                  size="default"
                  className="w-full sm:w-auto"
                  onClick={() => openModal({ intent: "consultation" })}
                >
                  Ask Us Directly
                  <ArrowRight data-icon="inline-end" strokeWidth={1.8} />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Plain-English Accordion List */}
          <div className="lg:col-span-7">
            <Accordion
              type="single"
              collapsible
              defaultValue={HOME_FAQS[0]?.id}
              className="gap-3"
            >
              {HOME_FAQS.map((item, idx) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="overflow-hidden rounded-[18px] border border-border bg-surface-warm/70 px-4 transition-colors data-[state=open]:border-border-strong data-[state=open]:bg-surface sm:rounded-[22px] sm:px-6"
                >
                  <AccordionTrigger className="min-h-14 items-center gap-4 py-4 text-left font-heading text-base leading-snug font-medium text-ink hover:no-underline sm:py-5 sm:text-[1.0625rem] [&>svg]:size-5 [&>svg]:text-ink">
                    <span className="flex items-start gap-3.5 pr-2">
                      <span className="mt-0.5 font-heading text-xs font-semibold tabular-nums text-ink-subtle">
                        0{idx + 1}
                      </span>
                      <span>{item.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-7 text-[0.96875rem] leading-[1.65] text-ink-muted sm:pl-8">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
