"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import { ProjectInquiryForm } from "@/components/contact/ProjectInquiryForm";

export function ProjectInquiryDialog() {
  const { isOpen, setOpen, intent, topic } = useInquiryModal();

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <span className="type-eyebrow text-ink-muted">
            {intent === "consultation" ? "Architecture Consultation" : "Start a Conversation"}
          </span>
          <DialogTitle>
            {intent === "consultation"
              ? "Schedule an LMS strategy session."
              : "Tell us about your learning platform."}
          </DialogTitle>
          <DialogDescription>
            Share what your organization is building or modernizing. Our engineering and product
            leads will respond with structured next steps.
          </DialogDescription>
        </DialogHeader>
        <ProjectInquiryForm
          key={`${intent}-${topic}`}
          defaultIntent={intent}
          defaultTopic={topic}
          compact
        />
      </DialogContent>
    </Dialog>
  );
}
