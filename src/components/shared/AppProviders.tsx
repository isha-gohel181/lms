"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { InquiryModalProvider } from "@/components/contact/InquiryModalContext";
import { ProjectInquiryDialog } from "@/components/contact/ProjectInquiryDialog";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={180}>
        <InquiryModalProvider>
          {children}
          <ProjectInquiryDialog />
          <Toaster position="bottom-right" />
        </InquiryModalProvider>
      </TooltipProvider>
    </MotionConfig>
  );
}
