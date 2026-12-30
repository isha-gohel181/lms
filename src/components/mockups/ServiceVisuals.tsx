import Image from "next/image";
import { cn } from "cn";
import type { ServiceItem } from "@/data/services";
import { EdTechSaasIllustration } from "@/components/mockups/EdTechSaasIllustration";

interface ServiceVisualProps {
  type: ServiceItem["visualType"];
  className?: string;
}

interface ServiceGifAsset {
  src: string;
  alt: string;
  maxWidthClass: string;
  verticalOffsetClass: string;
}

const SERVICE_GIF_MAP: Record<
  Exclude<ServiceItem["visualType"], "edtech-saas">,
  ServiceGifAsset
> = {
  "custom-lms": {
    src: "/images/services/Dashboard.gif",
    alt: "Animated illustration of a custom LMS dashboard with charts, analytics, and laptop workspace",
    maxWidthClass: "max-w-[320px] sm:max-w-[440px] lg:max-w-[520px]",
    verticalOffsetClass: "-my-8 sm:-my-12 lg:-my-14",
  },
  "education-portal": {
    src: "/images/services/Online%20learning.gif",
    alt: "Animated illustration of an online education portal connecting instructors and students over live video",
    maxWidthClass: "max-w-[300px] sm:max-w-[390px] lg:max-w-[430px]",
    verticalOffsetClass: "-my-6 sm:-my-9 lg:-my-10",
  },
  "corporate-lms": {
    src: "/images/services/Seminar.gif",
    alt: "Animated illustration of a corporate training seminar with a presenter, performance charts, and participating employees",
    maxWidthClass: "max-w-[270px] sm:max-w-[330px] lg:max-w-[350px]",
    verticalOffsetClass: "my-0",
  },
};

export function ServiceVisual({ type, className }: ServiceVisualProps) {
  if (type === "edtech-saas") {
    return (
      <div
        className={cn(
          "flex w-full items-center justify-center py-2 sm:py-3",
          className
        )}
      >
        <div className="flex w-full max-w-[340px] items-center justify-center sm:max-w-[460px] lg:max-w-[540px]">
          <EdTechSaasIllustration />
        </div>
      </div>
    );
  }

  const asset = SERVICE_GIF_MAP[type];

  return (
    <div
      className={cn(
        "flex w-full items-center justify-center py-2 sm:py-3",
        className
      )}
    >
      <div
        className={cn(
          "flex w-full items-center justify-center",
          asset.maxWidthClass,
          asset.verticalOffsetClass
        )}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          width={500}
          height={500}
          unoptimized
          className="h-auto w-full select-none"
        />
      </div>
    </div>
  );
}
