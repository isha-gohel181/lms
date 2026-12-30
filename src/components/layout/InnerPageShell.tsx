import * as React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface InnerPageShellProps {
  children: React.ReactNode;
  showFinalCta?: boolean;
}

export function InnerPageShell({
  children,
  showFinalCta = false,
}: InnerPageShellProps) {
  return (
    <div className="min-h-screen bg-canvas">
      <SiteHeader />
      <main className="px-2.5 pt-4 pb-6 sm:px-5 sm:pt-8 sm:pb-8 lg:px-7 lg:pt-10">
        {children}
      </main>
      {showFinalCta && <FinalCtaSection />}
      <SiteFooter />
    </div>
  );
}
