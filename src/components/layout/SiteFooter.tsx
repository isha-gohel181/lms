import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { FooterConnectCta } from "@/components/layout/FooterConnectCta";
import { FOOTER_COLUMNS, SITE_BRAND, SOCIAL_LINKS } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="px-2.5 pt-3 pb-5 sm:px-5 sm:pt-4 sm:pb-6 lg:px-7">
      <div className="mx-auto max-w-[1380px] rounded-[22px] border border-border bg-surface px-5 py-10 sm:rounded-[34px] sm:px-10 sm:py-12 lg:px-14 lg:py-16">
        {/* Integrated Contact / CTA Area with Animated Webinar Illustration */}
        <FooterConnectCta />

        <Separator className="my-10 sm:my-12 lg:my-14" />

        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="w-fit">
              <BrandLogo showDescriptor />
            </Link>
            <p className="type-supporting max-w-[38ch] text-ink-muted">
              {SITE_BRAND.shortIntro}
            </p>

            <div className="flex flex-col gap-2 pt-1 text-sm text-ink-muted">
              <a
                href={SITE_BRAND.contactPhoneHref}
                className="inline-flex w-fit items-center gap-2 font-medium text-ink transition-colors hover:text-ink/70"
              >
                <Phone className="size-4 text-ink-muted" strokeWidth={1.75} />
                {SITE_BRAND.contactPhone}
              </a>
              <a
                href={`mailto:${SITE_BRAND.contactEmail}`}
                className="inline-flex w-fit items-center gap-2 font-medium text-ink transition-colors hover:text-ink/70"
              >
                <Mail className="size-4 text-ink-muted" strokeWidth={1.75} />
                {SITE_BRAND.contactEmail}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-ink-muted" strokeWidth={1.75} />
                {SITE_BRAND.location}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 rounded-full border border-border bg-surface-warm px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-ink hover:bg-canvas hover:text-ink"
                >
                  {social.label}
                  <ArrowUpRight className="size-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns — Clean 2-Column Mobile Grid -> 3 Columns sm+ */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3.5">
                <h3 className="type-eyebrow text-ink">{col.title}</h3>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-block py-0.5 text-sm text-ink-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8 sm:my-9" />

        <div className="flex flex-col gap-3 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE_BRAND.legalName}. Built for modern education technology teams.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ink">
              Terms and Conditions
            </Link>
            <Link href="/contact" className="font-medium text-ink transition-colors hover:underline">
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
