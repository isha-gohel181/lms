import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Layers } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { ServiceVisual } from "@/components/mockups/ServiceVisuals";
import { OpenInquiryButton } from "@/components/contact/OpenInquiryButton";
import { EditorialArrowLink } from "@/components/shared/EditorialArrowLink";
import { getServiceBySlug, SERVICES_DATA } from "@/data/services";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.tagline,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES_DATA.filter((item) => item.slug !== service.slug);

  return (
    <InnerPageShell>
      <div className="mx-auto flex max-w-[1380px] flex-col gap-8">
        {/* Hero Container */}
        <section className="shell-surface rounded-[22px] border border-border px-4 py-8 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-14 lg:py-18">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            Back to What We Build
          </Link>

          <div className="mt-7 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-5 lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <Badge variant="soft-green">Service {service.number}</Badge>
                <Badge variant="outline">Custom EdTech Engineering</Badge>
              </div>
              <h1 className="type-section text-ink">{service.title}</h1>
              <p className="type-body text-ink">{service.tagline}</p>
              <p className="type-body text-ink-muted">{service.longDescription}</p>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:flex-wrap sm:gap-3">
                <OpenInquiryButton
                  label={`Scope ${service.shortTitle}`}
                  topic={service.title}
                  className="w-full sm:w-auto"
                />
                <OpenInquiryButton
                  label="Schedule Architecture Call"
                  intent="consultation"
                  variant="outline"
                  topic={service.title}
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceVisual type={service.visualType} />
            </div>
          </div>
        </section>

        {/* Architecture & Ideal Organizations */}
        <section className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
          <div className="rounded-[22px] border border-border bg-surface p-5 sm:rounded-[28px] sm:p-10 lg:col-span-7">
            <span className="type-eyebrow text-ink-muted">Engineering Blueprint</span>
            <h2 className="type-subheading mt-3 text-ink">
              What we deliver in every engagement.
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.deliverables.map((del) => (
                <div
                  key={del.title}
                  className="flex flex-col gap-2 rounded-2xl border border-border bg-surface-warm p-5"
                >
                  <span className="flex size-8 items-center justify-center rounded-xl bg-soft-green text-ink">
                    <Layers className="size-4" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-heading text-base font-medium text-ink">
                    {del.title}
                  </h3>
                  <p className="type-supporting text-ink-muted">{del.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-[22px] border border-border bg-charcoal p-5 text-white sm:rounded-[28px] sm:p-10 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <span className="type-eyebrow text-lime">Architectural Focus</span>
              <h2 className="font-heading text-2xl font-medium tracking-[-0.02em] text-white">
                Key systems &amp; ideal fit
              </h2>

              <ul className="flex flex-col gap-3">
                {service.architectureHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-lime" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Separator className="bg-white/12" />

              <div className="flex flex-col gap-2">
                <span className="type-eyebrow text-white/55">Ideal For</span>
                <ul className="flex flex-col gap-2">
                  {service.idealFor.map((org) => (
                    <li key={org} className="text-sm text-white/90">
                      · {org}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="rounded-[22px] border border-border bg-surface p-5 sm:rounded-[28px] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="type-eyebrow text-ink-muted">Common Questions</span>
              <h2 className="type-subheading mt-3 text-ink">
                Clarity before sprint one.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <Accordion
                type="single"
                collapsible
                defaultValue="faq-0"
                className="flex flex-col gap-3"
              >
                {service.faqs.map((faq, idx) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${idx}`}
                    className="rounded-2xl border border-border bg-surface-warm px-5"
                  >
                    <AccordionTrigger className="py-4 text-left font-heading text-base font-medium text-ink hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 type-body text-ink-muted">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Other Services */}
        <section className="rounded-[22px] border border-border bg-surface-warm p-5 sm:rounded-[28px] sm:p-10">
          <span className="type-eyebrow text-ink-muted">Explore Other Practices</span>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherServices.map((item) => (
              <div
                key={item.slug}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5"
              >
                <div>
                  <span className="text-xs font-semibold text-ink-subtle">{item.number}</span>
                  <h3 className="mt-1 font-heading text-lg font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{item.tagline}</p>
                </div>
                <EditorialArrowLink href={`/services/${item.slug}`}>
                  View service
                </EditorialArrowLink>
              </div>
            ))}
          </div>
        </section>
      </div>
    </InnerPageShell>
  );
}
