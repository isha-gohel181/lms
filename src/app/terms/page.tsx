import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { Badge } from "@/components/ui/badge";
import { SITE_BRAND } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and conditions placeholder for ${SITE_BRAND.legalName}.`,
};

export default function TermsPage() {
  return (
    <InnerPageShell showFinalCta={false}>
      <div className="mx-auto max-w-[920px] rounded-[28px] border border-border bg-surface px-6 py-12 sm:px-12 sm:py-16">
        <Badge variant="placeholder">Legal Template Placeholder</Badge>
        <h1 className="type-section mt-4 text-ink">Terms and Conditions</h1>
        <p className="type-body mt-4 text-ink-muted">
          This placeholder Terms and Conditions page is provided for{" "}
          {SITE_BRAND.legalName}. Update this document with your jurisdiction-specific
          website terms and Master Services Agreement references prior to production launch.
        </p>

        <div className="mt-8 flex flex-col gap-6 border-t border-border pt-8">
          <section className="flex flex-col gap-2">
            <h2 className="font-heading text-lg font-medium text-ink">
              1. Informational Website Content
            </h2>
            <p className="type-supporting text-ink-muted">
              Interactive product previews, architecture blueprints, and sample showcases
              displayed on this site illustrate engineering capabilities and do not
              constitute binding service commitments outside a signed Statement of Work.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-heading text-lg font-medium text-ink">
              2. Intellectual Property
            </h2>
            <p className="type-supporting text-ink-muted">
              Custom software IP ownership terms for commissioned LMS builds are governed
              exclusively by the executed client Master Services Agreement.
            </p>
          </section>
        </div>
      </div>
    </InnerPageShell>
  );
}
