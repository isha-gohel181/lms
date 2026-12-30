import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "cn";

interface EditorialArrowLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "right" | "diagonal";
  tone?: "dark" | "light";
  className?: string;
}

export function EditorialArrowLink({
  href,
  children,
  variant = "right",
  tone = "dark",
  className,
}: EditorialArrowLinkProps) {
  const Icon = variant === "diagonal" ? ArrowUpRight : ArrowRight;

  return (
    <Link
      href={href}
      className={cn(
        "group/edlink inline-flex items-center gap-2 font-sans text-sm font-medium tracking-[-0.005em] transition-colors",
        tone === "light" ? "text-white hover:text-lime" : "text-ink hover:text-ink/75",
        className
      )}
    >
      <span className="relative after:absolute after:bottom-[-2px] after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/edlink:after:scale-x-100">
        {children}
      </span>
      <span
        className={cn(
          "inline-flex size-6 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
          tone === "light"
            ? "border-white/20 bg-white/5 group-hover/edlink:border-lime group-hover/edlink:bg-lime group-hover/edlink:text-ink"
            : "border-border bg-surface-warm group-hover/edlink:border-ink group-hover/edlink:bg-ink group-hover/edlink:text-white",
          variant === "diagonal"
            ? "group-hover/edlink:translate-x-0.5 group-hover/edlink:-translate-y-0.5"
            : "group-hover/edlink:translate-x-0.5"
        )}
      >
        <Icon className="size-3.5" strokeWidth={1.75} />
      </span>
    </Link>
  );
}
