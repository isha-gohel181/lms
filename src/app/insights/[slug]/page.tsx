import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { InsightThumbnail } from "@/components/mockups/InsightThumbnail";
import { EditorialArrowLink } from "@/components/shared/EditorialArrowLink";
import { getInsightBySlug, INSIGHTS_DATA } from "@/data/insights";

export function generateStaticParams() {
  return INSIGHTS_DATA.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = INSIGHTS_DATA.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <InnerPageShell>
      <div className="mx-auto flex max-w-[1140px] flex-col gap-8">
        <article className="shell-surface rounded-[22px] border border-border px-4 py-8 sm:rounded-[36px] sm:px-12 sm:py-14 lg:px-16 lg:py-18">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" />
            Back to All Insights &amp; Guides
          </Link>

          <header className="mt-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="soft-green">{article.category}</Badge>
              <span className="type-meta text-ink-muted">
                {article.publishedAt} · {article.readTime}
              </span>
            </div>

            <h1 className="type-section max-w-4xl text-ink">{article.title}</h1>
            <p className="type-body max-w-[62ch] text-ink-muted">{article.excerpt}</p>
          </header>

          <div className="mt-7 overflow-hidden rounded-[18px] border border-border sm:mt-8 sm:rounded-[24px]">
            <InsightThumbnail
              variant={article.visualVariant}
              className="h-52 w-full sm:h-80"
            />
          </div>

          {/* Key Takeaways */}
          <div className="mt-8 rounded-[18px] border border-border bg-canvas/75 p-5 sm:mt-10 sm:rounded-[22px] sm:p-8">
            <span className="type-eyebrow text-ink-muted">Key Takeaways</span>
            <ul className="mt-4 flex flex-col gap-3">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-ink">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                    <Check className="size-3" strokeWidth={2.2} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Essay Body */}
          <div className="mx-auto mt-10 flex max-w-[66ch] flex-col gap-9">
            {article.body.map((section) => (
              <section key={section.heading} className="flex flex-col gap-4">
                <h2 className="type-service text-ink">{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="type-body text-ink-muted">
                    {p}
                  </p>
                ))}
                {section.callout && (
                  <blockquote className="my-2 rounded-2xl border-l-4 border-ink bg-surface-warm p-5 font-heading text-base font-medium leading-relaxed text-ink">
                    {section.callout}
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          <Separator className="my-12" />

          {/* Related Reading */}
          <div>
            <span className="type-eyebrow text-ink-muted">Continue Reading</span>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {related.map((item) => (
                <div
                  key={item.slug}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-warm p-6"
                >
                  <div className="flex flex-col gap-2">
                    <Badge variant="outline">{item.category}</Badge>
                    <h3 className="font-heading text-lg font-medium text-ink">
                      {item.title}
                    </h3>
                    <p className="type-supporting text-ink-muted">{item.excerpt}</p>
                  </div>
                  <EditorialArrowLink
                    href={`/insights/${item.slug}`}
                    variant="diagonal"
                  >
                    Read Article
                  </EditorialArrowLink>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </InnerPageShell>
  );
}
