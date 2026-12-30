"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
import { EditorialArrowLink } from "@/components/shared/EditorialArrowLink";
import { InsightThumbnail } from "@/components/mockups/InsightThumbnail";
import type { InsightArticle } from "@/data/insights";

interface InsightsArchiveGridProps {
  articles: InsightArticle[];
}

export function InsightsArchiveGrid({ articles }: InsightsArchiveGridProps) {
  const categories = React.useMemo(
    () => ["All Articles", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const [selectedCategory, setSelectedCategory] =
    React.useState<string>("All Articles");

  const filtered = React.useMemo(() => {
    if (selectedCategory === "All Articles") return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const [featuredArticle, ...restArticles] = filtered;

  return (
    <div className="flex flex-col gap-8">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter articles by topic"
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((cat) => {
          const isActive = cat === selectedCategory;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                isActive
                  ? "border-ink bg-ink text-white"
                  : "border-border bg-surface text-ink-muted hover:border-border-strong hover:bg-surface-warm hover:text-ink"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured Lead Article */}
      {featuredArticle && (
        <article className="group grid grid-cols-1 overflow-hidden rounded-[24px] border border-border bg-surface transition-colors hover:border-border-strong sm:rounded-[30px] lg:grid-cols-12">
          <Link
            href={`/insights/${featuredArticle.slug}`}
            className="block overflow-hidden lg:col-span-6"
          >
            <InsightThumbnail
              variant={featuredArticle.visualVariant}
              className="h-56 w-full transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02] sm:h-80 lg:h-full"
            />
          </Link>

          <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:col-span-6 lg:p-12">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="soft-green">{featuredArticle.category}</Badge>
                <span className="type-meta text-ink-muted">
                  {featuredArticle.publishedAt} · {featuredArticle.readTime}
                </span>
              </div>

              <Link href={`/insights/${featuredArticle.slug}`}>
                <h2 className="type-project text-ink transition-colors group-hover:text-ink/75">
                  {featuredArticle.title}
                </h2>
              </Link>

              <p className="type-body text-ink-muted">
                {featuredArticle.excerpt}
              </p>
            </div>

            <div className="border-t border-border pt-5">
              <EditorialArrowLink
                href={`/insights/${featuredArticle.slug}`}
                variant="diagonal"
              >
                Read Full Guide
              </EditorialArrowLink>
            </div>
          </div>
        </article>
      )}

      {/* Remaining Articles Grid */}
      {restArticles.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {restArticles.map((article) => (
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
                  className="h-48 w-full transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025] sm:h-52"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="secondary">{article.category}</Badge>
                    <span className="type-meta text-ink-subtle">
                      {article.publishedAt} · {article.readTime}
                    </span>
                  </div>

                  <Link href={`/insights/${article.slug}`}>
                    <h3 className="font-heading text-xl leading-snug font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-ink/75">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="type-supporting text-ink-muted">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex min-h-10 w-fit items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-ink/70"
                >
                  <span>Read Full Guide</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
