import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { InsightsArchiveGrid } from "@/components/sections/InsightsArchiveGrid";
import { INSIGHTS_DATA } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights & Guides",
  description:
    "Plain-English guides and product insights on custom LMS development, online courses, exam reliability, and digital learning platforms.",
};

export default function InsightsIndexPage() {
  return (
    <InnerPageShell>
      <div className="mx-auto flex max-w-[1380px] flex-col gap-8">
        <div className="shell-surface rounded-[22px] border border-border px-4 py-8 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <div className="mt-6">
            <SectionHeader
              eyebrow="Insights & Resources"
              heading={
                <>
                  Practical guides for{" "}
                  <span className="type-serif-accent font-normal">education</span>{" "}
                  leaders.
                </>
              }
              description="Clear advice from our product and engineering team on owning your learning platform, designing calm student experiences, and scaling online teaching smoothly."
            />
          </div>

          <div className="mt-9 sm:mt-12">
            <InsightsArchiveGrid articles={INSIGHTS_DATA} />
          </div>
        </div>
      </div>
    </InnerPageShell>
  );
}
