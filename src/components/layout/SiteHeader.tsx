"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { useInquiryModal } from "@/components/contact/InquiryModalContext";
import { MAIN_NAV_ITEMS, SITE_BRAND } from "@/data/navigation";
import { SERVICES_DATA } from "@/data/services";

export type SiteHeaderMode = "hero-embedded" | "floating-sticky" | "sticky";

interface SiteHeaderProps {
  mode?: SiteHeaderMode;
}

export function SiteHeader({ mode = "sticky" }: SiteHeaderProps) {
  const pathname = usePathname();
  const { openModal } = useInquiryModal();
  const [isScrolledPastHeroTop, setIsScrolledPastHeroTop] = React.useState(false);

  React.useEffect(() => {
    if (mode === "hero-embedded") return;
    const onScroll = () => {
      setIsScrolledPastHeroTop(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mode]);

  const isActivePath = (href: string) => {
    if (href === "/about") return pathname === "/about";
    if (href === "/contact") return pathname === "/contact";
    if (href === "/#services") return pathname.startsWith("/services");
    if (href === "/#work") return pathname.startsWith("/work");
    if (href === "/insights" || href === "/#insights")
      return pathname.startsWith("/insights");
    return false;
  };

  const navContent = (
    <>
      {/* Brand Wordmark */}
      <Link
        href="/"
        className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        aria-label={`${SITE_BRAND.name} Home`}
      >
        <BrandLogo />
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden items-center lg:flex">
        <NavigationMenu viewport={false}>
          <NavigationMenuList className="gap-0.5">
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isActivePath(item.href);
              if (item.hasDropdown) {
                return (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuTrigger
                      className={cn(
                        "type-nav h-9 rounded-full bg-transparent px-3.5 text-ink-muted hover:bg-canvas hover:text-ink focus:bg-canvas data-[state=open]:bg-canvas data-[state=open]:text-ink",
                        active && "bg-canvas text-ink"
                      )}
                    >
                      {item.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="left-0 z-50 mt-2 w-[540px] rounded-2xl border border-border bg-surface p-3 shadow-[0_24px_56px_-18px_rgba(32,34,29,0.2)]">
                      <div className="grid grid-cols-2 gap-2">
                        {SERVICES_DATA.map((service) => (
                          <NavigationMenuLink key={service.slug} asChild>
                            <Link
                              href={`/services/${service.slug}`}
                              className="group/item flex flex-col gap-1 rounded-xl border border-transparent p-3 transition-colors hover:border-border hover:bg-canvas/70"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[0.65rem] font-semibold text-ink-subtle">
                                  {service.number}
                                </span>
                                <ArrowUpRight className="size-3.5 text-ink-subtle transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-ink" />
                              </div>
                              <span className="font-heading text-xs font-medium text-ink">
                                {service.title}
                              </span>
                              <span className="line-clamp-2 text-[0.72rem] leading-snug text-ink-muted">
                                {service.tagline}
                              </span>
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                      <Separator className="my-2.5" />
                      <div className="flex items-center justify-between px-2 py-1">
                        <span className="text-xs text-ink-muted">
                          Need custom LMS architecture guidance?
                        </span>
                        <button
                          type="button"
                          onClick={() => openModal({ intent: "consultation" })}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:underline"
                        >
                          Book consultation
                          <ArrowRight className="size-3" />
                        </button>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                );
              }

              return (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "type-nav relative inline-flex h-9 items-center rounded-full px-3.5 text-ink-muted transition-colors hover:bg-canvas hover:text-ink",
                        active && "bg-canvas text-ink"
                      )}
                    >
                      {item.label}
                      {active && (
                        <span className="ml-1.5 size-1.5 rounded-full bg-ink" />
                      )}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* Right Primary Action & Mobile Drawer */}
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          onClick={() => openModal({ intent: "project" })}
          className="h-10 px-3.5 text-xs sm:hidden"
        >
          Free Call
          <ArrowRight data-icon="inline-end" strokeWidth={1.75} />
        </Button>

        <Button
          size="sm"
          onClick={() => openModal({ intent: "project" })}
          className="hidden h-10 px-4 text-[0.875rem] sm:inline-flex"
        >
          Book a Free Call
          <ArrowRight data-icon="inline-end" strokeWidth={1.75} />
        </Button>

        {/* Mobile Menu Trigger (44px WCAG touch target) */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="size-10 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="size-4.5" strokeWidth={1.8} />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <SheetHeader className="p-0">
                <SheetTitle>
                  <BrandLogo showDescriptor />
                </SheetTitle>
                <SheetDescription className="text-left text-xs">
                  {SITE_BRAND.tagline}
                </SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {MAIN_NAV_ITEMS.map((item) => (
                  <SheetClose key={item.label} asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 font-heading text-base font-medium text-ink transition-colors hover:bg-canvas",
                        isActivePath(item.href) && "bg-canvas"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="size-4 -rotate-90 text-ink-subtle" />
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <Separator />

              <div className="flex flex-col gap-2">
                <span className="type-eyebrow text-ink-subtle">Core Practices</span>
                <div className="flex flex-col gap-1">
                  {SERVICES_DATA.map((service) => (
                    <SheetClose key={service.slug} asChild>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex min-h-10 items-center justify-between rounded-lg px-2.5 py-2 text-sm text-ink-muted hover:bg-canvas hover:text-ink"
                      >
                        <span>{service.title}</span>
                        <ArrowUpRight className="size-3.5 shrink-0" />
                      </Link>
                    </SheetClose>
                  ))}
                </div>
              </div>
            </div>

            <SheetFooter className="p-0 pb-2">
              <SheetClose asChild>
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => openModal({ intent: "project" })}
                >
                  Book a Free Call
                  <ArrowRight data-icon="inline-end" strokeWidth={1.75} />
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button variant="outline" size="default" className="w-full" asChild>
                  <Link href="/contact">Open Contact Page</Link>
                </Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );

  if (mode === "hero-embedded") {
    return (
      <header className="relative z-30 rounded-t-[21px] border-b border-border/75 bg-surface px-3.5 sm:rounded-t-[33px] sm:px-8 lg:rounded-t-[39px] lg:px-10">
        <div className="mx-auto flex h-15 max-w-[1320px] items-center justify-between gap-2 sm:h-16 sm:gap-4">
          {navContent}
        </div>
      </header>
    );
  }

  if (mode === "floating-sticky") {
    return (
      <div
        aria-hidden={!isScrolledPastHeroTop}
        className={cn(
          "fixed inset-x-0 top-2.5 z-40 px-2.5 transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] sm:top-3 sm:px-5 lg:px-7",
          isScrolledPastHeroTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        )}
      >
        <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 rounded-full border border-border bg-surface/96 px-3.5 shadow-[0_16px_42px_-16px_rgba(32,34,29,0.18)] backdrop-blur-md sm:h-15 sm:gap-4 sm:px-6">
          {navContent}
        </div>
      </div>
    );
  }

  // Standard sticky bar for inner pages
  return (
    <header className="sticky top-0 z-40 w-full px-2.5 pt-2.5 sm:px-5 sm:pt-3 lg:px-7">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-2 rounded-full border border-border bg-surface/96 px-3.5 shadow-[0_12px_34px_-18px_rgba(32,34,29,0.14)] backdrop-blur-md sm:h-16 sm:gap-4 sm:px-6">
        {navContent}
      </div>
    </header>
  );
}
