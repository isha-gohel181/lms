import type { Metadata } from "next";
import { CheckCircle2, Clock, Mail, MapPin, ShieldCheck } from "lucide-react";

import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectInquiryForm } from "@/components/contact/ProjectInquiryForm";
import { SITE_BRAND } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start your custom LMS development project or schedule an architecture consultation with our engineering team.",
};

export default function ContactPage() {
  return (
    <InnerPageShell showFinalCta={false}>
      <div className="mx-auto max-w-[1380px]">
        <section className="shell-surface rounded-[22px] border border-border px-4 py-9 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Studio Details & Scoping Expectations */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div className="flex flex-col gap-6">
                <SectionHeader
                  eyebrow="Contact Us"
                  heading={
                    <>
                      Let&apos;s architect your{" "}
                      <span className="type-serif-accent font-normal">next</span>{" "}
                      learning platform.
                    </>
                  }
                  description="Share your teaching model, target audience, or existing LMS constraints. You will speak directly with product and engineering leads — never a generic sales script."
                />

                <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-warm p-5">
                  <span className="type-eyebrow text-ink-muted">
                    What Happens Next
                  </span>
                  <ul className="flex flex-col gap-2.5 text-sm text-ink">
                    {[
                      "Direct technical review of your brief and platform goals",
                      "30-minute discovery session covering workflows & integrations",
                      "Clear phased architecture scope, timeline, and budget range",
                    ].map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-[#568913]"
                          strokeWidth={1.8}
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-border-strong bg-canvas/60 p-5 text-sm">
                <div className="flex items-center gap-2.5 font-medium text-ink">
                  <Mail className="size-4 text-ink-muted" />
                  <span>{SITE_BRAND.contactEmail}</span>
                </div>
                <div className="flex items-center gap-2.5 text-ink-muted">
                  <MapPin className="size-4" />
                  <span>{SITE_BRAND.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-ink-muted">
                  <Clock className="size-4" />
                  <span>{SITE_BRAND.availability}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-ink-subtle pt-1">
                  <ShieldCheck className="size-3.5 shrink-0" />
                  <span>{SITE_BRAND.contactNote}</span>
                </div>
              </div>
            </div>

            {/* Right Full Project Inquiry Form */}
            <div className="rounded-[20px] border border-border bg-surface p-4 sm:rounded-[26px] sm:p-9 lg:col-span-7">
              <ProjectInquiryForm />
            </div>
          </div>
        </section>
      </div>
    </InnerPageShell>
  );
}
