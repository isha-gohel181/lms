import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { Badge } from "@/components/ui/badge";
import { SITE_BRAND } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy placeholder for ${SITE_BRAND.legalName}.`,
};

export default function PrivacyPage() {
  return (
    <InnerPageShell showFinalCta={false}>
      <div className="mx-auto max-w-[920px] rounded-[28px] border border-border bg-surface px-6 py-12 sm:px-12 sm:py-16">
        <Badge variant="placeholder">Legal Template Placeholder</Badge>
        <h1 className="type-section mt-4 text-ink">Privacy Policy</h1>
        <p className="type-body mt-4 text-ink-muted">
          This placeholder Privacy Policy outlines the standard structure for{" "}
          {SITE_BRAND.legalName}. Replace this page with counsel-reviewed legal text
          reflecting your active data processing, analytics, and contact-form retention
          practices prior to public launch.
        </p>

        <div className="mt-8 flex flex-col gap-6 border-t border-border pt-8">
          <section className="flex flex-col gap-2">
            <h2 className="font-heading text-lg font-medium text-ink">
              1. Information Submitted Through Enquiries
            </h2>
            <p className="type-supporting text-ink-muted">
              Details voluntarily submitted via project scoping or consultation forms
              (such as name, work email, organization, and project summary) are used
              solely to evaluate and respond to your B2B inquiry.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-heading text-lg font-medium text-ink">
              2. Security &amp; Data Ownership
            </h2>
            <p className="type-supporting text-ink-muted">
              Client project briefs and architectural materials shared during discovery
              are treated confidentially and covered by mutual NDA upon request.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-heading text-lg font-medium text-ink">
              3. Contact for Privacy Requests
            </h2>
            <p className="type-supporting text-ink-muted">
              Direct privacy inquiries to {SITE_BRAND.contactEmail}.
            </p>
          </section>
        </div>
      </div>
    </InnerPageShell>
  );
}
