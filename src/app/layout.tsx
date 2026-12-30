import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, Sora } from "next/font/google";
import { AppProviders } from "@/components/shared/AppProviders";
import { SITE_BRAND } from "@/data/navigation";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_BRAND.name} — Custom LMS Development & Education Technology Studio`,
    template: `%s · ${SITE_BRAND.name}`,
  },
  description:
    "We engineer custom Learning Management Systems, education portals, corporate training platforms, and scalable EdTech SaaS products for modern education businesses.",
  keywords: [
    "Custom LMS Development",
    "Education Portal Development",
    "Corporate Training LMS",
    "EdTech SaaS Development",
    "Online Learning Platforms",
    "LMS UI UX Design",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas font-sans text-ink selection:bg-lime selection:text-ink">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
