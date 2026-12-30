import {
  Award,
  BarChart3,
  Bell,
  CheckCircle2,
  CreditCard,
  Lock,
  Play,
  Radio,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

interface CapabilityMicroVisualProps {
  type: "delivery" | "assessment" | "operations";
}

export function CapabilityMicroVisual({ type }: CapabilityMicroVisualProps) {
  if (type === "delivery") {
    return (
      <div className="product-frame-shadow flex flex-col gap-3 rounded-[18px] border border-border bg-surface p-3.5 sm:gap-3.5 sm:rounded-[22px] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">Delivery Pipeline</span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-soft-green px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
            <Radio className="size-3" /> Live + VOD
          </span>
        </div>
        <div className="rounded-xl bg-charcoal p-4 text-white">
          <div className="flex items-center justify-between text-[0.68rem] text-white/60">
            <span>Adaptive Bitrate Stream</span>
            <span className="inline-flex items-center gap-1 text-lime">
              <Lock className="size-3" /> Protected
            </span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-lime text-ink">
              <Play className="ml-0.5 size-3.5 fill-current" />
            </span>
            <div className="flex-1">
              <p className="text-xs font-medium">Chapter 02 · Interactive Workshop</p>
              <div className="mt-1.5 h-1.5 rounded-full bg-white/15">
                <div className="h-full w-2/3 rounded-full bg-lime" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border bg-surface-warm px-3.5 py-2.5 text-xs">
          <span className="inline-flex items-center gap-2 font-medium text-ink">
            <Smartphone className="size-3.5 text-ink-muted" />
            Desktop &amp; Mobile Progress Sync
          </span>
          <span className="text-[0.68rem] font-semibold text-[#568913]">Instant</span>
        </div>
      </div>
    );
  }

  if (type === "assessment") {
    return (
      <div className="product-frame-shadow flex flex-col gap-3 rounded-[18px] border border-border bg-surface p-3.5 sm:gap-3.5 sm:rounded-[22px] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">Evaluation &amp; Credentials</span>
          <span className="shrink-0 rounded-full bg-lavender/75 px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
            Auto + Rubric
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { label: "Question Bank", val: "Tagged Pools" },
            { label: "Rubric Grading", val: "Inline Notes" },
          ].map((b) => (
            <div
              key={b.label}
              className="rounded-xl border border-border bg-surface-warm p-3"
            >
              <p className="text-[0.68rem] text-ink-muted">{b.label}</p>
              <p className="mt-0.5 font-heading text-sm font-medium text-ink">{b.val}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border bg-canvas px-3.5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-lime text-ink">
              <Award className="size-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">Verified Completion Certificate</p>
              <p className="text-[0.68rem] text-ink-muted">Auto-issued with public verify URL</p>
            </div>
          </div>
          <CheckCircle2 className="size-4 text-ink" />
        </div>
      </div>
    );
  }

  // operations
  return (
    <div className="product-frame-shadow flex flex-col gap-3 rounded-[18px] border border-border bg-surface p-3.5 sm:gap-3.5 sm:rounded-[22px] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink">Operations &amp; Telemetry</span>
        <span className="shrink-0 rounded-full bg-cyan px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
          Enterprise Ready
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {[
          { icon: CreditCard, label: "Subscriptions, Installments & GST/VAT Invoices", badge: "Paid" },
          { icon: ShieldCheck, label: "Role-Based Access & SSO Audit Trail", badge: "RBAC" },
          { icon: BarChart3, label: "Cohort Retention & Revenue Exports", badge: "CSV / PDF" },
          { icon: Bell, label: "Email, In-App & Webhook Notifications", badge: "Real-time" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-warm px-3 py-2 text-xs"
            >
              <span className="inline-flex min-w-0 items-center gap-2 font-medium text-ink">
                <Icon className="size-3.5 shrink-0 text-ink-muted" />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="shrink-0 rounded-full border border-border bg-surface px-2 py-0.5 text-[0.65rem] font-medium text-ink-muted">
                {item.badge}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
