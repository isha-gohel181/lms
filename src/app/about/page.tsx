import type { Metadata } from "next";
import { Check, Code2, Compass, Layers, ShieldCheck } from "lucide-react";

import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { OpenInquiryButton } from "@/components/contact/OpenInquiryButton";
import { EditorialArrowLink } from "@/components/shared/EditorialArrowLink";
import { WHY_CHOOSE_US } from "@/data/company";
import { SERVICES_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our engineering and product design studio dedicated exclusively to custom LMS platforms, education portals, and EdTech software.",
};

const PRINCIPLES = [
  {
    icon: Compass,
    title: "Pedagogy precedes architecture",
    body: "We map how instructors teach and how learners progress before selecting frameworks or database patterns.",
  },
  {
    icon: Layers,
    title: "Calm interfaces earn attention",
    body: "Education software competes directly with cognitive fatigue. Clear hierarchy and fast interactions help learners finish.",
  },
  {
    icon: Code2,
    title: "Ownership without vendor lock-in",
    body: "Clean TypeScript repositories, open standards (LTI 1.3, SCORM, SAML), and full IP transfer keep your roadmap independent.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability during peak moments",
    body: "Timed exam windows, cohort launches, and compliance audits require predictable performance and disciplined QA.",
  },
];

export default function AboutPage() {
  return (
    <InnerPageShell>
      <div className="mx-auto flex max-w-[1380px] flex-col gap-8">
        {/* Studio Intro */}
        <section className="shell-surface rounded-[22px] border border-border px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <SectionHeader
            eyebrow="About Us"
            heading={
              <>
                Learning deserves{" "}
                <span className="type-serif-accent font-normal">better</span>{" "}
                technology.
              </>
            }
            description="Your Brand is a specialized product engineering studio focused on custom Learning Management Systems, education portals, corporate training suites, and multi-tenant EdTech SaaS products."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="type-service text-ink">
                Why we focus exclusively on education and learning software.
              </h2>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-6">
              <p className="type-body text-ink-muted">
                Generalist agencies often treat an LMS like a standard content website with
                a login wall. In reality, durable learning platforms sit at the intersection
                of real-time media delivery, multi-role governance, assessment integrity,
                tuition commerce, and calm learner UX.
              </p>
              <p className="type-body text-ink-muted">
                By dedicating our engineering and design craft exclusively to the learning
                domain, we help coaching institutes, universities, corporate L&amp;D teams,
                and EdTech founders launch custom software that reflects how they actually
                teach.
              </p>
              <div className="pt-2">
                <OpenInquiryButton
                  label="Discuss Your Platform Goals"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Operating Principles */}
        <section className="rounded-[22px] border border-border bg-surface px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14">
          <span className="type-eyebrow text-ink-muted">How We Think</span>
          <h2 className="type-subheading mt-3 text-ink">
            Four engineering convictions behind every platform we ship.
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col gap-3.5 rounded-2xl border border-border bg-surface-warm p-6"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-soft-green text-ink">
                    <Icon className="size-4.5" strokeWidth={1.7} />
                  </span>
                  <h3 className="font-heading text-base font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="type-supporting text-ink-muted">{item.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Dark Differentiators Band */}
        <section className="bg-dark-grid rounded-[22px] border border-white/10 bg-charcoal px-4 py-9 text-white sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14">
          <span className="type-eyebrow text-lime">Partnership Model</span>
          <h2 className="type-subheading mt-3 max-w-2xl text-white">
            Structured for long-term technical stewardship.
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <span className="font-heading text-xs font-semibold text-lime">
                  {item.number}
                </span>
                <h3 className="font-heading text-xl font-medium text-white">
                  {item.title}
                </h3>
                <p className="type-supporting text-white/70">{item.description}</p>
                <p className="mt-1 inline-flex items-center gap-2 text-xs font-medium text-lime">
                  <Check className="size-3.5" />
                  {item.commitment}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Services Links */}
        <section className="rounded-[22px] border border-border bg-surface-warm px-4 py-8 sm:rounded-[28px] sm:px-10 sm:py-10">
          <span className="type-eyebrow text-ink-muted">Explore Our Capabilities</span>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.slug}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5"
              >
                <div>
                  <span className="text-xs font-semibold text-ink-subtle">
                    {service.number}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-medium text-ink">
                    {service.title}
                  </h3>
                </div>
                <EditorialArrowLink href={`/services/${service.slug}`}>
                  Learn more
                </EditorialArrowLink>
              </div>
            ))}
          </div>
        </section>
      </div>
    </InnerPageShell>
  );
}
