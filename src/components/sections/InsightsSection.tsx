import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { InsightThumbnail } from "@/components/mockups/InsightThumbnail";
import { INSIGHTS_DATA } from "@/data/insights";

export function InsightsSection() {
  const previewArticles = INSIGHTS_DATA.slice(0, 3);

  return (
    <section
      id="insights"
      className="px-2.5 py-8 sm:px-5 sm:py-16 lg:px-7 lg:py-22"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 flex flex-col gap-5 px-1.5 sm:mb-12 sm:px-2 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Insights & Guides"
            heading={
              <>
                Helpful guides for{" "}
                <span className="type-serif-accent font-normal">education</span>{" "}
                leaders.
              </>
            }
            description="Clear, practical articles on building custom learning platforms, improving course completion, and running reliable online exams."
          />

          <Button variant="outline" size="default" className="w-fit shrink-0" asChild>
            <Link href="/insights">
              View All {INSIGHTS_DATA.length} Articles
              <ArrowRight data-icon="inline-end" strokeWidth={1.75} />
            </Link>
          </Button>
        </div>

        {/* Compact 3-Card Horizontal Grid — Keeps Homepage Focused & Scannable */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
          {previewArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-border bg-surface transition-colors hover:border-border-strong sm:rounded-[26px]"
            >
              <Link
                href={`/insights/${article.slug}`}
                className="block overflow-hidden"
              >
                <InsightThumbnail
                  variant={article.visualVariant}
                  className="h-44 w-full transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025] sm:h-48"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="soft-green">{article.category}</Badge>
                    <span className="type-meta text-ink-subtle">
                      {article.readTime}
                    </span>
                  </div>

                  <Link href={`/insights/${article.slug}`}>
                    <h3 className="font-heading text-lg leading-snug font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-ink/75 sm:text-[1.2rem]">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="type-supporting line-clamp-3 text-ink-muted">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex min-h-10 w-fit items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-ink/70"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
