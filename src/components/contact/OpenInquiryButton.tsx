"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import {
  useInquiryModal,
  type InquiryIntent,
} from "@/components/contact/InquiryModalContext";

interface OpenInquiryButtonProps
  extends VariantProps<typeof buttonVariants> {
  label: string;
  intent?: InquiryIntent;
  topic?: string;
  className?: string;
}

export function OpenInquiryButton({
  label,
  intent = "project",
  topic,
  variant = "default",
  size = "lg",
  className,
}: OpenInquiryButtonProps) {
  const { openModal } = useInquiryModal();

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => openModal({ intent, topic })}
    >
      {label}
      <ArrowRight data-icon="inline-end" strokeWidth={1.8} />
    </Button>
  );
}
