import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechnologyStripSection } from "@/components/sections/TechnologyStripSection";
import { PlatformShowcaseSection } from "@/components/sections/PlatformShowcaseSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  HorizontalRibbonMarquee,
  type RibbonMarqueeItem,
} from "@/components/shared/HorizontalRibbonMarquee";
import { CurvedWaveMarquee } from "@/components/shared/CurvedWaveMarquee";

const SERVICES_RIBBON_ITEMS: RibbonMarqueeItem[] = [
  { label: "Custom LMS Development" },
  { label: "Education Portals", accent: true },
  { label: "Corporate Training LMS" },
  { label: "EdTech SaaS Products", accent: true },
  { label: "Live Classrooms" },
  { label: "Timed Assessments" },
  { label: "Learning Analytics", accent: true },
  { label: "Full IP Ownership" },
];

const PROCESS_WAVE_PHRASES = [
  "Discovery & Strategy",
  "Product Architecture & UI/UX",
  "Custom LMS Engineering",
  "Scalable Cloud Integrations",
  "Built to Scale",
  "Long-Term Partnership",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Compact Sticky Pill Nav on Scroll */}
      <SiteHeader mode="floating-sticky" />

      <main>
        {/* 01 · Hero (with integrated top navigation & LMS product preview) */}
        <HeroSection />

        {/* 02 · Technology & Trust */}
        <TechnologyStripSection />

        {/* 03 · Interactive Platform Showcase */}
        <PlatformShowcaseSection />

        {/* Editorial Transition · Continuous Horizontal Scrolling Ribbon */}
        <HorizontalRibbonMarquee
          items={SERVICES_RIBBON_ITEMS}
          tone="charcoal"
          duration={34}
          ariaLabel="Core LMS development practices and capabilities"
        />

        {/* 04 · What We Build (Services) */}
        <ServicesSection />

        {/* 05 · Industries We Serve */}
        <IndustriesSection />

        {/* 06 · Featured Projects */}
        <PortfolioSection />

        {/* 07 · LMS Capabilities */}
        <CapabilitiesSection />

        {/* 08 · Why Choose Us */}
        <WhyChooseUsSection />

        {/* Editorial Transition · Curved Wave SVG Path Marquee */}
        <CurvedWaveMarquee
          phrases={PROCESS_WAVE_PHRASES}
          tone="lime"
          duration={28}
          ariaLabel="From discovery and architecture to long-term LMS partnership"
        />

        {/* 09 · Development Process */}
        <ProcessSection />

        {/* 10 · Client Testimonials (Placeholder Structure) */}
        <TestimonialsSection />

        {/* 11 · Compact Insights & Resources (Top 3 + /insights Archive) */}
        <InsightsSection />

        {/* 12 · Common Questions (Plain-English FAQ Accordion) */}
        <FaqSection />
      </main>

      {/* 13 · Unified Soft-Green Closing CTA (Webinar.gif) + Footer */}
      <SiteFooter />
    </div>
  );
}
