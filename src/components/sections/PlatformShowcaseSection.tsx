"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "cn";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PlatformShowcaseVisual } from "@/components/mockups/PlatformShowcaseVisual";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import {
  PLATFORM_SHOWCASE_CATEGORIES,
  type ShowcaseTabId,
} from "@/data/platform-views";

const SURFACE_BG: Record<string, string> = {
  "soft-green": "bg-soft-green/55",
  lavender: "bg-lavender/40",
  cyan: "bg-cyan/50",
  warm: "bg-canvas",
};

export function PlatformShowcaseSection() {
  const [selected, setSelected] = React.useState<ShowcaseTabId>("student");
  const { openModal } = useInquiryModal();

  const current =
    PLATFORM_SHOWCASE_CATEGORIES.find((c) => c.id === selected) ??
    PLATFORM_SHOWCASE_CATEGORIES[0];

  return (
    <section id="platform" className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-20">
      <div className="mx-auto max-w-[1380px] rounded-[22px] border border-border bg-surface px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="flex flex-col gap-5 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Platform Architecture"
            heading={
              <>
                One platform.{" "}
                <span className="type-serif-accent font-normal">Every</span> learning
                experience.
              </>
            }
            description="Explore how we structure dedicated workspaces for students, instructors, administrators, and leadership teams — without fragmenting your data."
          />

          <Button
            variant="outline"
            size="default"
            onClick={() =>
              openModal({
                intent: "consultation",
                topic: `Interactive walkthrough: ${current.label}`,
              })
            }
            className="w-full shrink-0 sm:w-fit"
          >
            Request tailored walkthrough
            <ArrowRight data-icon="inline-end" strokeWidth={1.75} />
          </Button>
        </div>

        {/* Interactive 4-Category Showcase Powered by Customized shadcn Tabs */}
        <Tabs
          value={selected}
          onValueChange={(v) => setSelected(v as ShowcaseTabId)}
          className="mt-7 gap-6 sm:mt-10 sm:gap-8"
        >
          <TabsList
            variant="default"
            className="grid w-full grid-cols-2 gap-1.5 rounded-2xl p-1.5 sm:inline-flex sm:w-fit sm:flex-wrap sm:items-center sm:justify-start sm:gap-1.5 sm:rounded-full"
          >
            {PLATFORM_SHOWCASE_CATEGORIES.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="min-h-10 rounded-xl px-3.5 py-2 text-center font-sans text-xs font-medium whitespace-normal leading-tight sm:min-h-0 sm:rounded-full sm:px-5 sm:py-2.5 sm:whitespace-nowrap sm:text-[0.8125rem]"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Animated Active Category Stage */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.88fr_1.45fr] lg:gap-12">
            {/* Dynamic Copy & Highlights */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${current.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="flex flex-col gap-5"
              >
                <span className="type-eyebrow text-ink-muted">{current.eyebrow}</span>
                <h3 className="type-subheading text-ink">{current.heading}</h3>
                <p className="type-body text-ink-muted">{current.description}</p>

                <ul className="mt-1 flex flex-col gap-3">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-ink"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-soft-green text-ink">
                        <Check className="size-3" strokeWidth={2.2} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Dynamic Conceptual Platform Architecture Canvas */}
            <div
              className={cn(
                "rounded-[20px] border border-border p-2.5 transition-colors duration-300 sm:rounded-[28px] sm:p-4 lg:p-5",
                SURFACE_BG[current.accentSurface]
              )}
            >
              {PLATFORM_SHOWCASE_CATEGORIES.map((category) => (
                <TabsContent
                  key={category.id}
                  value={category.id}
                  className="mt-0 focus-visible:outline-none"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <PlatformShowcaseVisual category={category.id} />
                  </motion.div>
                </TabsContent>
              ))}
            </div>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
