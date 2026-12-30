import {
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Globe,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { IndustryItem } from "@/data/industries";

interface IndustryVisualProps {
  type: IndustryItem["visualType"];
}

export function IndustryVisual({ type }: IndustryVisualProps) {
  if (type === "coaching") {
    return (
      <div className="product-frame-shadow overflow-hidden rounded-2xl border border-border bg-surface p-3.5 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-3">
          <div className="min-w-0">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
              Batch Operations · Live Prep
            </p>
            <h4 className="font-heading text-sm font-medium text-ink">
              Quantitative Aptitude — Target Batch 2026
            </h4>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
            <Radio className="size-3" /> Live 7:00 PM
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-warm p-3.5">
            <p className="text-[0.7rem] font-medium text-ink-muted">Timed Mock Test Series</p>
            <p className="mt-1 font-heading text-base font-medium text-ink">
              Full-Length Mock #12
            </p>
            <div className="mt-2.5 flex items-center justify-between text-[0.7rem] text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3" /> 120 mins
              </span>
              <span className="font-semibold text-ink">Sectional Rank</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-warm p-3.5">
            <p className="text-[0.7rem] font-medium text-ink-muted">Doubt Resolution Queue</p>
            <p className="mt-1 font-heading text-base font-medium text-ink">
              Mentor Audio &amp; Board Replies
            </p>
            <div className="mt-2.5 flex items-center justify-between text-[0.7rem] text-ink-muted">
              <span>Tagged by chapter</span>
              <span className="rounded-full bg-soft-green px-2 py-0.5 font-semibold text-ink">
                Synced
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "universities") {
    return (
      <div className="product-frame-shadow overflow-hidden rounded-2xl border border-border bg-surface p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <Calendar className="size-4 shrink-0 text-ink" strokeWidth={1.75} />
            <span className="font-heading text-sm font-medium text-ink">
              Term Workspace · Computer Science
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-lavender/75 px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
            LTI 1.3 · SSO
          </span>
        </div>
        <div className="mt-3.5 flex flex-col gap-2.5">
          {[
            { code: "CS-401", course: "Operating Systems", credits: "4 Credits", grade: "Rubric Synced" },
            { code: "CS-418", course: "Human-Computer Interaction", credits: "3 Credits", grade: "Attendance 92%" },
            { code: "MA-209", course: "Linear Optimization", credits: "3 Credits", grade: "Moodle Bridge" },
          ].map((row) => (
            <div
              key={row.code}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-warm px-3 py-2.5 text-xs sm:px-3.5"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-ink">
                  {row.code}
                </span>
                <span className="truncate font-medium text-ink">{row.course}</span>
              </div>
              <span className="shrink-0 text-[0.7rem] text-ink-muted">{row.grade}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "academies") {
    return (
      <div className="product-frame-shadow overflow-hidden rounded-2xl border border-border bg-surface p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <Sparkles className="size-4 shrink-0 text-ink" strokeWidth={1.75} />
            <span className="font-heading text-sm font-medium text-ink">
              Branded Academy Storefront &amp; Cohort Flow
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-cyan px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
            Custom Domain
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { step: "01", title: "Checkout", detail: "Multi-currency + coupons" },
            { step: "02", title: "Cohort Drip", detail: "Weekly lesson unlocks" },
            { step: "03", title: "Graduation", detail: "Shareable verified badge" },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-border bg-surface-warm p-3"
            >
              <span className="text-[0.65rem] font-semibold text-ink-subtle">{item.step}</span>
              <p className="mt-1 font-heading text-xs font-medium text-ink">{item.title}</p>
              <p className="mt-0.5 text-[0.68rem] text-ink-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "corporate") {
    return (
      <div className="product-frame-shadow overflow-hidden rounded-2xl border border-border bg-surface p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <Building2 className="size-4 shrink-0 text-ink" strokeWidth={1.75} />
            <span className="font-heading text-sm font-medium text-ink">
              Role-Based Workforce Enablement
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-soft-green px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
            HRIS + SCIM
          </span>
        </div>
        <div className="mt-3.5 flex flex-col gap-2.5">
          {[
            { role: "New Hires · Day 1–30", track: "Security & Core Playbook", status: "Auto-enrolled" },
            { role: "Regional Managers", track: "Quarterly Compliance Recert", status: "Audit Report Ready" },
            { role: "Partner Network", track: "External Product Academy", status: "Branded Portal" },
          ].map((item) => (
            <div
              key={item.role}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-warm px-3 py-2.5 text-xs sm:px-3.5"
            >
              <div>
                <p className="font-semibold text-ink">{item.role}</p>
                <p className="text-[0.7rem] text-ink-muted">{item.track}</p>
              </div>
              <span className="shrink-0 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "startups") {
    return (
      <div className="product-frame-shadow overflow-hidden rounded-2xl border border-border bg-surface p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <Globe className="size-4 shrink-0 text-ink" strokeWidth={1.75} />
            <span className="font-heading text-sm font-medium text-ink">
              Multi-Tenant SaaS Control Plane
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-lime px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
            API-First
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-warm p-3">
            <p className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold text-ink">
              <ShieldCheck className="size-3.5" /> Tenant Isolation
            </p>
            <p className="mt-1 text-[0.7rem] text-ink-muted">
              Scoped schemas, custom domains, and per-tenant theme tokens.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface-warm p-3">
            <p className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold text-ink">
              <CreditCard className="size-3.5" /> Usage &amp; Seat Billing
            </p>
            <p className="mt-1 text-[0.7rem] text-ink-muted">
              Tiered SaaS plans, self-serve trials, and institutional invoicing.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // professional
  return (
    <div className="product-frame-shadow overflow-hidden rounded-2xl border border-border bg-surface p-3.5 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <Award className="size-4 shrink-0 text-ink" strokeWidth={1.75} />
          <span className="font-heading text-sm font-medium text-ink">
            Accredited Continuing Education &amp; CEU Registry
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-cyan px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
          Verifiable ID
        </span>
      </div>
      <div className="mt-4 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-warm p-3 text-xs">
          <div className="flex min-w-0 items-center gap-2.5">
            <BookOpen className="size-4 shrink-0 text-ink-muted" />
            <div className="min-w-0">
              <p className="font-semibold text-ink">Accredited Ethics &amp; Standards</p>
              <p className="text-[0.7rem] text-ink-muted">4.5 CEU Credits · Proctored Exam</p>
            </div>
          </div>
          <CheckCircle2 className="size-4 shrink-0 text-[#568913]" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-canvas px-3 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink">
            <Users className="size-3.5 shrink-0" /> Employer Vouchers &amp; Public Verification
          </span>
          <span className="shrink-0 font-mono text-[0.66rem] text-ink-muted">CERT-8824</span>
        </div>
      </div>
    </div>
  );
}
