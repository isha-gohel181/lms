import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  Play,
  Radio,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import type { ProjectLayoutType } from "@/data/projects";

interface PortfolioMockupProps {
  layout: ProjectLayoutType;
}

export function PortfolioMockup({ layout }: PortfolioMockupProps) {
  if (layout === "full-width") {
    return (
      <div className="product-frame-shadow overflow-hidden rounded-[18px] border border-border bg-surface sm:rounded-[22px]">
        {/* Top Browser Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-warm px-3.5 py-2.5 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="hidden size-2.5 rounded-full bg-[#DCE0D4] sm:inline-block" />
            <span className="hidden size-2.5 rounded-full bg-[#DCE0D4] sm:inline-block" />
            <span className="hidden size-2.5 rounded-full bg-[#DCE0D4] sm:inline-block" />
            <span className="truncate text-xs font-medium text-ink-muted sm:ml-2">
              Sample Interface · Live Coaching &amp; Test-Prep
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-lime px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
            Live &amp; Exam Engine
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 p-3.5 sm:gap-5 sm:p-7 lg:grid-cols-[1.15fr_1fr]">
          {/* Left: Live Batch & Video Hub */}
          <div className="flex flex-col gap-3.5 sm:gap-4">
            <div className="rounded-2xl bg-charcoal p-4 text-white sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.68rem] font-medium text-lime">
                  <Radio className="size-3" /> Live Batch Classroom
                </span>
                <span className="text-[0.7rem] text-white/60">Watermarked Stream</span>
              </div>
              <h4 className="mt-3 font-heading text-base font-medium sm:text-lg">
                Advanced Quantitative Reasoning — Batch 04
              </h4>
              <p className="mt-1 text-xs text-white/65">
                Auto-recording synced to chapter vault · Interactive poll &amp; doubt panel active
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-xs font-semibold text-ink">
                  <Play className="size-3 fill-current" /> Join Session
                </span>
                <span className="text-xs text-white/65">312 enrolled in batch</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3 sm:gap-3">
              {[
                { label: "Lectures Vault", val: "148 HD Videos" },
                { label: "Mock Tests", val: "32 Timed Sets" },
                { label: "Installments", val: "Auto-Invoiced" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-surface-warm p-3"
                >
                  <p className="text-[0.68rem] text-ink-muted">{stat.label}</p>
                  <p className="mt-0.5 font-heading text-sm font-medium text-ink">
                    {stat.val}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Timed Mock Exam Simulator */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-warm p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                  Sectional Exam Runner
                </p>
                <p className="font-heading text-sm font-medium text-ink">
                  Mock Paper 09 · Analytical Reasoning
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-ink">
                <Clock className="size-3" /> 42:18
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {[
                { opt: "A", text: "Deterministic server-side timer & local autosave", selected: false },
                { opt: "B", text: "Randomized section pool with negative-marking rules", selected: true },
                { opt: "C", text: "Instant topic-level accuracy breakdown post-submit", selected: false },
              ].map((choice) => (
                <div
                  key={choice.opt}
                  className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs ${
                    choice.selected
                      ? "border-ink bg-soft-green/75 font-medium text-ink"
                      : "border-border bg-surface text-ink-muted"
                  }`}
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-current text-[0.65rem] font-semibold">
                    {choice.opt}
                  </span>
                  <span>{choice.text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[0.72rem] text-ink-muted">
              <span>Question 18 of 40 · Autosaved</span>
              <span className="font-semibold text-ink">Flag for Review</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (layout === "split") {
    return (
      <div className="product-frame-shadow overflow-hidden rounded-[18px] border border-border bg-surface sm:rounded-[22px]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-warm px-3.5 py-2.5 sm:px-4 sm:py-3">
          <span className="text-xs font-medium text-ink">
            Sample Interface · Campus &amp; Academic Portal
          </span>
          <span className="shrink-0 rounded-full bg-lavender/75 px-2.5 py-0.5 text-[0.66rem] font-semibold text-ink">
            SAML + LTI 1.3
          </span>
        </div>
        <div className="flex flex-col gap-3.5 p-3.5 sm:gap-4 sm:p-5">
          <div className="rounded-2xl border border-border bg-lavender/35 p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                <Calendar className="size-3.5 shrink-0" /> Spring Academic Term
              </span>
              <span className="text-[0.7rem] font-medium text-ink-muted">
                Registrar Roster Synced
              </span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface p-3">
                <p className="text-[0.68rem] text-ink-muted">Department Courses</p>
                <p className="mt-0.5 font-heading text-sm font-medium text-ink">
                  Syllabus &amp; Readings
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-3">
                <p className="text-[0.68rem] text-ink-muted">Faculty Gradebook</p>
                <p className="mt-0.5 font-heading text-sm font-medium text-ink">
                  Rubric Evaluation
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {[
              { icon: BookOpen, title: "Coursework & Moodle LTI Launch", tag: "Single Click" },
              { icon: FileCheck2, title: "Assignment Submissions & Plagiarism Hook", tag: "Automated" },
              { icon: Users, title: "Student · Faculty · Registrar Permissions", tag: "Scoped RBAC" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-warm px-3 py-2.5 text-xs sm:px-3.5"
                >
                  <span className="inline-flex min-w-0 items-center gap-2 font-medium text-ink">
                    <Icon className="size-3.5 shrink-0 text-ink-muted" />
                    <span className="truncate">{item.title}</span>
                  </span>
                  <span className="shrink-0 rounded-full border border-border bg-surface px-2 py-0.5 text-[0.66rem] text-ink-muted">
                    {item.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // desktop-mobile on dark charcoal stage
  return (
    <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end">
      {/* Desktop Manager Console */}
      <div className="flex-1 overflow-hidden rounded-[18px] border border-white/12 bg-[#21241E] text-white shadow-[0_28px_64px_-24px_rgba(0,0,0,0.6)] sm:rounded-[22px]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5 text-xs sm:px-4 sm:py-3">
          <span className="font-medium text-white/90">
            Enterprise Compliance &amp; L&amp;D Console
          </span>
          <span className="shrink-0 rounded-full bg-lime px-2.5 py-0.5 text-[0.66rem] font-semibold text-ink">
            SCORM · xAPI · SCIM
          </span>
        </div>
        <div className="flex flex-col gap-3.5 p-3.5 sm:p-5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              { label: "Active Tracks", value: "24 Paths" },
              { label: "Recertification", value: "Auto-Alerts" },
              { label: "Audit Exports", value: "ISO / SOC" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <p className="text-[0.66rem] text-white/55">{item.label}</p>
                <p className="mt-1 font-heading text-sm font-medium text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            {[
              { team: "Product & Engineering", status: "96% Complete", pct: 96 },
              { team: "Field Operations", status: "88% Complete", pct: 88 },
              { team: "Customer Success", status: "92% Complete", pct: 92 },
            ].map((row) => (
              <div
                key={row.team}
                className="rounded-xl border border-white/8 bg-white/[0.03] p-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white/90">{row.team}</span>
                  <span className="text-[0.7rem] text-lime">{row.status}</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-lime"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping Mobile Learner App Card */}
      <div className="w-full overflow-hidden rounded-[22px] border border-white/15 bg-surface text-ink shadow-[0_28px_64px_-18px_rgba(0,0,0,0.55)] lg:w-[235px] lg:shrink-0">
        <div className="flex items-center justify-between border-b border-border bg-surface-warm px-3.5 py-2.5">
          <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold text-ink">
            <Smartphone className="size-3.5" /> Mobile Learner
          </span>
          <ShieldCheck className="size-3.5 text-[#568913]" />
        </div>
        <div className="flex flex-col gap-3 p-3.5">
          <div className="rounded-xl bg-soft-green p-3">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-ink-muted">
              5-Min Micro Module
            </span>
            <p className="mt-1 font-heading text-xs font-medium text-ink">
              Data Privacy &amp; Handling Refresher
            </p>
            <div className="mt-2 flex items-center gap-1.5 text-[0.68rem] font-medium text-ink">
              <CheckCircle2 className="size-3.5 text-[#4E7E10]" /> Progress synced
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-border bg-surface-warm px-3 py-2.5 text-[0.7rem]">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink">
              <Award className="size-3.5" /> Certificate
            </span>
            <span className="rounded-full bg-lime px-2 py-0.5 text-[0.64rem] font-semibold text-ink">
              Issued
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
