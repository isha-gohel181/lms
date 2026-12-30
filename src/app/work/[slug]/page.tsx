import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Info } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PortfolioImagePlaceholder } from "@/components/mockups/PortfolioImagePlaceholder";
import { OpenInquiryButton } from "@/components/contact/OpenInquiryButton";
import { EditorialArrowLink } from "@/components/shared/EditorialArrowLink";
import { FEATURED_PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = FEATURED_PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject =
    FEATURED_PROJECTS[(currentIdx + 1) % FEATURED_PROJECTS.length];

  return (
    <InnerPageShell>
      <div className="mx-auto flex max-w-[1380px] flex-col gap-8">
        {/* Case Study Header */}
        <section className="shell-surface rounded-[22px] border border-border px-4 py-8 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-14 lg:py-18">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            Back to Featured Showcases
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <Badge variant="soft-green">{project.industry}</Badge>
            <Badge variant="outline">{project.category}</Badge>
            <Badge variant="placeholder">{project.sampleLabel}</Badge>
          </div>

          <h1 className="type-section mt-5 max-w-4xl text-ink">{project.title}</h1>
          <p className="type-body mt-5 max-w-[64ch] text-ink-muted">
            {project.summary}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <span className="type-eyebrow text-ink-subtle">Sector</span>
              <p className="mt-1 font-heading text-sm font-medium text-ink">
                {project.industry}
              </p>
            </div>
            <div>
              <span className="type-eyebrow text-ink-subtle">Practice</span>
              <p className="mt-1 font-heading text-sm font-medium text-ink">
                {project.category}
              </p>
            </div>
            <div>
              <span className="type-eyebrow text-ink-subtle">Technology Stack</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface-warm px-2.5 py-0.5 text-xs text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Showcase Replaceable Screenshot Frame (Matches Homepage Card Color & Layout) */}
          <div
            className={
              project.layout === "desktop-mobile"
                ? "mt-7 rounded-[20px] border border-[#B5E3E9] bg-[#DCF4F7] p-4 sm:mt-9 sm:rounded-[28px] sm:p-8"
                : project.layout === "split"
                  ? "mt-7 rounded-[20px] border border-[#D8BFF7] bg-[#EFE3FD] p-4 sm:mt-9 sm:rounded-[28px] sm:p-8"
                  : "mt-7 rounded-[20px] border border-[#CFE89B] bg-[#E8F7C8] p-4 sm:mt-9 sm:rounded-[28px] sm:p-8"
            }
          >
            <PortfolioImagePlaceholder
              layout={project.layout}
              tone="light"
              accentHex={
                project.layout === "desktop-mobile"
                  ? "#9EE8F0"
                  : project.layout === "split"
                    ? "#E5D2FA"
                    : "#D7FF69"
              }
              projectNumber={project.number}
              placeholderTitle={project.placeholderTitle}
              placeholderHint={project.placeholderHint}
              previewImage={project.previewImage}
              mobilePreviewImage={project.mobilePreviewImage}
              alt={project.title}
            />
          </div>
        </section>

        {/* Architecture Breakdown */}
        <section className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-7 rounded-[22px] border border-border bg-surface p-5 sm:gap-8 sm:rounded-[28px] sm:p-10 lg:col-span-8">
            <div>
              <span className="type-eyebrow text-ink-muted">Challenge &amp; Context</span>
              <p className="type-body mt-3 text-ink">{project.challenge}</p>
            </div>

            <div>
              <span className="type-eyebrow text-ink-muted">Architecture Approach</span>
              <p className="type-body mt-3 text-ink-muted">
                {project.architectureApproach}
              </p>
            </div>

            {project.sections.map((sec) => (
              <div key={sec.heading} className="border-t border-border pt-6">
                <h2 className="type-service text-ink">{sec.heading}</h2>
                <p className="type-body mt-3 text-ink-muted">{sec.body}</p>
                {sec.bullets && (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-[#568913]"
                          strokeWidth={1.8}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-[26px] border border-border bg-surface p-6">
              <span className="type-eyebrow text-ink-muted">Key Capabilities Demonstrated</span>
              <ul className="mt-4 flex flex-col gap-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-warm px-3.5 py-2.5 text-xs font-medium text-ink"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-[#568913]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <OpenInquiryButton
                  label="Build a Similar Platform"
                  topic={project.title}
                  className="w-full"
                />
              </div>
            </div>

            {/* Honest Replaceable Outcome Note */}
            <div className="rounded-[26px] border border-dashed border-border-strong bg-surface-warm p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                <Info className="size-4 text-ink-muted" />
                Verified Outcomes Slot
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                {project.replaceableOutcomeNote}
              </p>
            </div>

            <div className="rounded-[26px] border border-border bg-surface p-6">
              <span className="type-eyebrow text-ink-subtle">Next Showcase</span>
              <h3 className="mt-2 font-heading text-lg font-medium text-ink">
                {nextProject.title}
              </h3>
              <p className="mt-1 text-xs text-ink-muted">{nextProject.industry}</p>
              <div className="mt-4">
                <EditorialArrowLink href={`/work/${nextProject.slug}`}>
                  Explore Case Study
                </EditorialArrowLink>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </InnerPageShell>
  );
}
