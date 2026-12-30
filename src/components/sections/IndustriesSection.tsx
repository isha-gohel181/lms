"use client";

import * as React from "react";
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  Rocket,
  type LucideIcon,
} from "lucide-react";

import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  AccordionGallery,
  type AccordionGalleryItem,
} from "@/components/shared/AccordionGallery";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import { INDUSTRIES_DATA, type IndustryItem } from "@/data/industries";

interface SectorTheme {
  icon: LucideIcon;
  surfaceColor: string;
  borderColor: string;
  accentColor: string;
  tone: "light" | "dark";
}

const SECTOR_THEMES: Record<IndustryItem["id"], SectorTheme> = {
  "coaching-institutes": {
    icon: GraduationCap,
    surfaceColor: "#E8F7C8",
    borderColor: "#CFE89B",
    accentColor: "#D7FF69",
    tone: "light",
  },
  "schools-and-universities": {
    icon: Building2,
    surfaceColor: "#EFE3FD",
    borderColor: "#D8BFF7",
    accentColor: "#E5D2FA",
    tone: "light",
  },
  "online-academies": {
    icon: BookOpen,
    surfaceColor: "#DCF4F7",
    borderColor: "#B5E3E9",
    accentColor: "#9EE8F0",
    tone: "light",
  },
  "corporate-training": {
    icon: Briefcase,
    surfaceColor: "#181A16",
    borderColor: "#2D3128",
    accentColor: "#D7FF69",
    tone: "dark",
  },
  "edtech-startups": {
    icon: Rocket,
    surfaceColor: "#FEF1DC",
    borderColor: "#F4D5A3",
    accentColor: "#FFD9A0",
    tone: "light",
  },
  "professional-training": {
    icon: Award,
    surfaceColor: "#DFF6EC",
    borderColor: "#B4E6D0",
    accentColor: "#B8F2DC",
    tone: "light",
  },
};

export function IndustriesSection() {
  const { openModal } = useInquiryModal();

  const galleryItems: AccordionGalleryItem[] = React.useMemo(
    () =>
      INDUSTRIES_DATA.map((sector) => {
        const theme =
          SECTOR_THEMES[sector.id] ?? SECTOR_THEMES["coaching-institutes"];
        const Icon = theme.icon;

        return {
          id: sector.id,
          indexLabel: sector.index,
          shortLabel: sector.shortTitle,
          eyebrow: sector.title,
          label: sector.headline,
          subtitle: sector.description,
          highlights: sector.capabilities,
          surfaceColor: theme.surfaceColor,
          borderColor: theme.borderColor,
          accentColor: theme.accentColor,
          tone: theme.tone,
          icon: <Icon className="size-4" strokeWidth={2} />,
          ctaLabel: sector.ctaLabel,
          onCtaClick: () =>
            openModal({
              intent: "project",
              topic: sector.title,
            }),
        };
      }),
    [openModal]
  );

  return (
    <section
      id="industries"
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div
        id="who-we-help-panel"
        className="mx-auto max-w-[1380px] scroll-mt-24 rounded-[22px] border border-border bg-surface px-4 py-8 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-14 lg:py-16"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Who We Help"
            heading={
              <>
                Built around the way your{" "}
                <span className="type-serif-accent font-normal">
                  organization
                </span>{" "}
                teaches.
              </>
            }
            description="Pick your organization type below — hover or tap any card to see the exact platform features we build for you."
          />

          <p className="type-meta shrink-0 text-ink-muted lg:pb-1">
            6 Education Sectors · Instant Preview
          </p>
        </div>

        {/* Clean, Photo-Free Pure-Color Modern Accordion Gallery */}
        <div className="mt-7 sm:mt-10">
          <AccordionGallery
            items={galleryItems}
            defaultIndex={0}
            height={480}
            gap={12}
            radius={24}
            expandRatio={0.55}
            tilt={6}
            stagger={0.055}
            duration={0.65}
            trigger="hover"
          />
        </div>
      </div>
    </section>
  );
}
