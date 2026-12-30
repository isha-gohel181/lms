"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { InquiryIntent } from "@/components/contact/InquiryModalContext";

interface ProjectInquiryFormProps {
  defaultIntent?: InquiryIntent;
  defaultTopic?: string;
  compact?: boolean;
  onSuccess?: () => void;
  className?: string;
}

interface FormValues {
  intent: InquiryIntent;
  fullName: string;
  workEmail: string;
  organization: string;
  platformType: string;
  timeline: string;
  brief: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const PLATFORM_OPTIONS = [
  { value: "custom-lms", label: "Custom LMS Development" },
  { value: "education-portal", label: "Education Portal (School / University)" },
  { value: "corporate-lms", label: "Corporate Training LMS" },
  { value: "edtech-saas", label: "EdTech SaaS Product" },
  { value: "lms-redesign", label: "LMS Redesign / Migration & Integrations" },
];

const TIMELINE_OPTIONS = [
  { value: "immediate", label: "Within 30 days" },
  { value: "quarter", label: "1–3 months" },
  { value: "planning", label: "3–6 months (Exploring)" },
];

export function ProjectInquiryForm({
  defaultIntent = "project",
  defaultTopic = "",
  compact = false,
  onSuccess,
  className,
}: ProjectInquiryFormProps) {
  const [values, setValues] = React.useState<FormValues>({
    intent: defaultIntent,
    fullName: "",
    workEmail: "",
    organization: "",
    platformType: "",
    timeline: "quarter",
    brief: defaultTopic ? `Interested in: ${defaultTopic}\n` : "",
  });

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submittedRecord, setSubmittedRecord] = React.useState<FormValues | null>(null);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!draft.fullName.trim()) {
      next.fullName = "Please enter your name.";
    }
    if (!draft.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.workEmail.trim())) {
      next.workEmail = "Please provide a valid work email address.";
    }
    if (!draft.platformType) {
      next.platformType = "Select the type of learning platform you're planning.";
    }
    if (!draft.brief.trim() || draft.brief.trim().length < 12) {
      next.brief = "Share a short summary of your learning goals or requirements.";
    }
    return next;
  };

  const handleFieldChange = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please review the highlighted fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setIsSubmitting(false);
    setSubmittedRecord(values);

    toast.success(
      values.intent === "consultation"
        ? "Consultation request captured."
        : "Project brief received.",
      {
        description:
          "Demo confirmation — connect this form handler to your CRM or email endpoint before production launch.",
      }
    );

    if (onSuccess) {
      setTimeout(() => {
        onSuccess();
      }, 1600);
    }
  };

  if (submittedRecord) {
    return (
      <div
        className={cn(
          "flex flex-col items-start gap-5 rounded-2xl border border-border bg-canvas/70 p-6 sm:p-8",
          className
        )}
      >
        <div className="flex size-11 items-center justify-center rounded-full bg-lime text-ink">
          <CheckCircle2 className="size-5" strokeWidth={1.8} />
        </div>
        <div className="flex flex-col gap-2">
          <p className="type-eyebrow text-ink-muted">Enquiry Captured</p>
          <h3 className="font-heading text-2xl font-medium tracking-[-0.025em] text-ink">
            Thank you, {submittedRecord.fullName.split(" ")[0]}.
          </h3>
          <p className="type-supporting max-w-prose text-ink-muted">
            Your{" "}
            {submittedRecord.intent === "consultation"
              ? "consultation request"
              : "project scoping brief"}{" "}
            has been formatted for{" "}
            <span className="font-medium text-ink">
              {submittedRecord.organization || "your team"}
            </span>{" "}
            ({submittedRecord.workEmail}). In a live deployment, this triggers an instant
            architecture team confirmation and scheduling link.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setSubmittedRecord(null);
            setValues({
              intent: defaultIntent,
              fullName: "",
              workEmail: "",
              organization: "",
              platformType: "",
              timeline: "quarter",
              brief: "",
            });
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("flex flex-col gap-5", className)}>
      <FieldGroup className={compact ? "gap-4" : "gap-5"}>
        <Field>
          <FieldTitle id="inquiry-intent-label" className="text-xs font-medium text-ink-muted">
            How can we help?
          </FieldTitle>
          <ToggleGroup
            type="single"
            value={values.intent}
            onValueChange={(next) => {
              if (next === "project" || next === "consultation") {
                handleFieldChange("intent", next);
              }
            }}
            aria-labelledby="inquiry-intent-label"
            spacing={2}
            className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2"
          >
            <ToggleGroupItem
              value="project"
              variant="outline"
              className="min-h-11 w-full rounded-xl border-border bg-surface-warm px-3 text-xs font-medium text-ink-muted data-[state=on]:border-ink data-[state=on]:bg-ink data-[state=on]:text-white"
            >
              Scope a Custom Project
            </ToggleGroupItem>
            <ToggleGroupItem
              value="consultation"
              variant="outline"
              className="min-h-11 w-full rounded-xl border-border bg-surface-warm px-3 text-xs font-medium text-ink-muted data-[state=on]:border-ink data-[state=on]:bg-ink data-[state=on]:text-white"
            >
              Schedule a Consultation
            </ToggleGroupItem>
          </ToggleGroup>
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field data-invalid={!!errors.fullName || undefined}>
            <FieldLabel htmlFor="inquiry-name" className="text-xs font-medium text-ink">
              Your name
            </FieldLabel>
            <Input
              id="inquiry-name"
              placeholder="Aarav Mehta"
              value={values.fullName}
              aria-invalid={!!errors.fullName || undefined}
              onChange={(e) => handleFieldChange("fullName", e.target.value)}
            />
            {errors.fullName && <FieldError>{errors.fullName}</FieldError>}
          </Field>

          <Field data-invalid={!!errors.workEmail || undefined}>
            <FieldLabel htmlFor="inquiry-email" className="text-xs font-medium text-ink">
              Work email
            </FieldLabel>
            <Input
              id="inquiry-email"
              type="email"
              placeholder="name@organization.edu"
              value={values.workEmail}
              aria-invalid={!!errors.workEmail || undefined}
              onChange={(e) => handleFieldChange("workEmail", e.target.value)}
            />
            {errors.workEmail && <FieldError>{errors.workEmail}</FieldError>}
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="inquiry-org" className="text-xs font-medium text-ink">
              Organization / Academy
            </FieldLabel>
            <Input
              id="inquiry-org"
              placeholder="Institute, University, or Company"
              value={values.organization}
              onChange={(e) => handleFieldChange("organization", e.target.value)}
            />
          </Field>

          <Field data-invalid={!!errors.platformType || undefined}>
            <FieldLabel htmlFor="inquiry-platform" className="text-xs font-medium text-ink">
              Platform focus
            </FieldLabel>
            <Select
              value={values.platformType}
              onValueChange={(val) => handleFieldChange("platformType", val)}
            >
              <SelectTrigger
                id="inquiry-platform"
                aria-invalid={!!errors.platformType || undefined}
              >
                <SelectValue placeholder="Select platform focus" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {PLATFORM_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.platformType && <FieldError>{errors.platformType}</FieldError>}
          </Field>
        </div>

        {!compact && (
          <Field>
            <FieldTitle id="inquiry-timeline-label" className="text-xs font-medium text-ink">
              Target kickoff timeline
            </FieldTitle>
            <ToggleGroup
              type="single"
              value={values.timeline}
              onValueChange={(val) => {
                if (val) handleFieldChange("timeline", val);
              }}
              aria-labelledby="inquiry-timeline-label"
              spacing={2}
              className="flex flex-wrap"
            >
              {TIMELINE_OPTIONS.map((opt) => (
                <ToggleGroupItem
                  key={opt.value}
                  value={opt.value}
                  variant="outline"
                  className="h-9 rounded-full border-border bg-surface-warm px-4 text-xs font-medium text-ink-muted data-[state=on]:border-ink data-[state=on]:bg-soft-green data-[state=on]:text-ink"
                >
                  {opt.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>
        )}

        <Field data-invalid={!!errors.brief || undefined}>
          <FieldLabel htmlFor="inquiry-brief" className="text-xs font-medium text-ink">
            What are you planning to build?
          </FieldLabel>
          <Textarea
            id="inquiry-brief"
            placeholder="Share your learner audience, core workflows (live classes, assessments, billing, SSO), or any existing platform you are replacing..."
            rows={compact ? 3 : 4}
            value={values.brief}
            aria-invalid={!!errors.brief || undefined}
            onChange={(e) => handleFieldChange("brief", e.target.value)}
          />
          {errors.brief && <FieldError>{errors.brief}</FieldError>}
        </Field>
      </FieldGroup>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          We review technical briefs directly with a lead product architect.
        </p>
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Spinner data-icon="inline-start" />
              Sending brief...
            </>
          ) : (
            <>
              {values.intent === "consultation"
                ? "Request Consultation"
                : "Submit Project Brief"}
              <ArrowRight data-icon="inline-end" strokeWidth={1.75} />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
