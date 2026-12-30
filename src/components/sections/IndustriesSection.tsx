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

import { IndustriesOrbitStage } from "@/components/sections/IndustriesOrbitStage";
import {
  AccordionGallery,
  type AccordionGalleryItem,
} from "@/components/shared/AccordionGallery";
import { SectorStoryVisual } from "@/components/mockups/SectorStoryVisual";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import { INDUSTRIES_DATA, type IndustryItem } from "@/data/industries";

interface SectorStoryMeta {
  icon: LucideIcon;
  surfaceColor: string;
  borderColor: string;
  accentColor: string;
  tone: "light" | "dark";
  storyShiftTag: string;
  headlineNode: React.ReactNode;
  outcomeLine: string;
}

const SECTOR_STORIES: Record<IndustryItem["id"], SectorStoryMeta> = {
  "coaching-institutes": {
    icon: GraduationCap,
    surfaceColor: "#E8F7C8",
    borderColor: "#CFE89B",
    accentColor: "#D7FF69",
    tone: "light",
    storyShiftTag: "Scattered apps → One calm hub",
    headlineNode: (
      <>
        Every live batch, mock exam, and fee receipt — finally under{" "}
        <span className="type-serif-accent font-normal">one roof</span>.
      </>
    ),
    outcomeLine:
      "No more chasing four separate apps five minutes before a live class.",
  },
  "schools-and-universities": {
    icon: Building2,
    surfaceColor: "#EFE3FD",
    borderColor: "#D8BFF7",
    accentColor: "#E5D2FA",
    tone: "light",
    storyShiftTag: "Disconnected portals → Synced campus",
    headlineNode: (
      <>
        One calm digital campus where teachers teach and parents stay{" "}
        <span className="type-serif-accent font-normal">in sync</span>.
      </>
    ),
    outcomeLine:
      "Students, teachers, and families sign in once and see what matters today.",
  },
  "online-academies": {
    icon: BookOpen,
    surfaceColor: "#DCF4F7",
    borderColor: "#B5E3E9",
    accentColor: "#9EE8F0",
    tone: "light",
    storyShiftTag: "Rented space → Your own destination",
    headlineNode: (
      <>
        Your signature courses on your own website — with{" "}
        <span className="type-serif-accent font-normal">zero</span> monthly
        commissions.
      </>
    ),
    outcomeLine:
      "Own your checkout, your brand, and every student relationship end to end.",
  },
  "corporate-training": {
    icon: Briefcase,
    surfaceColor: "#181A16",
    borderColor: "#2D3128",
    accentColor: "#D7FF69",
    tone: "dark",
    storyShiftTag: "Manual trackers → Automatic readiness",
    headlineNode: (
      <>
        Turn messy onboarding spreadsheets into effortless{" "}
        <span className="type-serif-accent font-normal text-lime">
          team readiness
        </span>
        .
      </>
    ),
    outcomeLine:
      "Every new hire gets their exact track on Day 1, with audit logs ready.",
  },
  "edtech-startups": {
    icon: Rocket,
    surfaceColor: "#FEF1DC",
    borderColor: "#F4D5A3",
    accentColor: "#FFD9A0",
    tone: "light",
    storyShiftTag: "Idea sketch → Multi-brand SaaS",
    headlineNode: (
      <>
        Take your bold teaching idea from vision to a{" "}
        <span className="type-serif-accent font-normal">scalable</span>{" "}
        software product.
      </>
    ),
    outcomeLine:
      "Serve dozens of schools or companies smoothly from one clean codebase.",
  },
  "professional-training": {
    icon: Award,
    surfaceColor: "#DFF6EC",
    borderColor: "#B4E6D0",
    accentColor: "#B8F2DC",
    tone: "light",
    storyShiftTag: "Paper logs → Verifiable authority",
    headlineNode: (
      <>
        Trusted exams and public credentials that carry{" "}
        <span className="type-serif-accent font-normal">lasting</span>{" "}
        authority.
      </>
    ),
    outcomeLine:
      "Credits track automatically and employers verify certificates in one click.",
  },
};

export function IndustriesSection() {
  const { openModal } = useInquiryModal();
  const [activeIndex, setActiveIndex] = React.useState<number>(0);

  const activeIndustry = INDUSTRIES_DATA[activeIndex] ?? INDUSTRIES_DATA[0];

  const handleOrbitSelect = React.useCallback((sectorId: string) => {
    const idx = INDUSTRIES_DATA.findIndex((item) => item.id === sectorId);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  }, []);

  const galleryItems: AccordionGalleryItem[] = React.useMemo(
    () =>
      INDUSTRIES_DATA.map((sector) => {
        const story =
          SECTOR_STORIES[sector.id] ?? SECTOR_STORIES["coaching-institutes"];
        const Icon = story.icon;

        return {
          id: sector.id,
          indexLabel: sector.index,
          shortLabel: sector.shortTitle,
          eyebrow: sector.title,
          label: sector.headline,
          headlineNode: story.headlineNode,
          storyShiftTag: story.storyShiftTag,
          outcomeLine: story.outcomeLine,
          storyVisual: (
            <SectorStoryVisual
              sector={sector.visualType}
              tone={story.tone}
              accentColor={story.accentColor}
            />
          ),
          surfaceColor: story.surfaceColor,
          borderColor: story.borderColor,
          accentColor: story.accentColor,
          tone: story.tone,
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
      <div className="mx-auto flex max-w-[1380px] flex-col gap-5 sm:gap-8">
        {/* Scroll-Driven Cashfree-Style Circular Image Orbit -> Synced Below */}
        <IndustriesOrbitStage
          industries={INDUSTRIES_DATA}
          activeSectorId={activeIndustry.id}
          onSelectSector={handleOrbitSelect}
        />

        {/* Conceptual Transformation Story Chapters (Zero Checklists!) */}
        <div
          id="who-we-help-panel"
          className="scroll-mt-24 rounded-[22px] border border-border bg-surface px-4 py-8 sm:rounded-[36px] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="type-eyebrow text-ink-muted">
                Six Chapters of Transformation
              </span>
              <h3 className="mt-1.5 font-heading text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl lg:text-[1.75rem]">
                See how each organization moves from{" "}
                <span className="type-serif-accent font-normal">friction</span>{" "}
                to clarity.
              </h3>
            </div>

            <p className="type-meta shrink-0 text-ink-muted">
              Hover or tap any chapter spine to open its story.
            </p>
          </div>

          <div className="mt-6 sm:mt-8">
            <AccordionGallery
              items={galleryItems}
              activeIndex={activeIndex}
              onActiveChange={setActiveIndex}
              defaultIndex={0}
              height={480}
              gap={12}
              radius={24}
              expandRatio={0.56}
              tilt={6}
              stagger={0.055}
              duration={0.65}
              trigger="hover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
