"use client";

import * as React from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";

import "./AccordionGallery.css";

export interface AccordionGalleryItem {
  id?: string;
  label: string;
  headlineNode?: React.ReactNode;
  shortLabel?: string;
  indexLabel?: string;
  eyebrow?: string;
  storyShiftTag?: string;
  storyVisual?: React.ReactNode;
  outcomeLine?: string;
  surfaceColor?: string;
  borderColor?: string;
  accentColor?: string;
  textColor?: string;
  mutedTextColor?: string;
  tone?: "light" | "dark";
  icon?: React.ReactNode;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  height?: number;
  gap?: number;
  radius?: number;
  expandRatio?: number;
  orientation?: "horizontal" | "vertical";
  duration?: number;
  ease?: string;
  tilt?: number;
  stagger?: number;
  trigger?: "hover" | "click";
  className?: string;
}

const VERTICAL_COLLAPSED_HEIGHT = 72;

export function AccordionGallery({
  items,
  defaultIndex = 0,
  activeIndex,
  onActiveChange,
  height = 480,
  gap = 12,
  radius = 24,
  expandRatio = 0.56,
  orientation = "horizontal",
  duration = 0.65,
  ease = "power3.out",
  tilt = 6,
  stagger = 0.055,
  trigger = "hover",
  className = "",
}: AccordionGalleryProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const panelRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const sheenRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const watermarkRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const collapsedRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const expandedRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const barRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const textRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const tlRef = React.useRef<gsap.core.Timeline | null>(null);
  const firstRunRef = React.useRef(true);
  const applyLayoutRef = React.useRef<(animate: boolean) => void>(() => {});

  const count = items.length;
  const clampedDefault = Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0));
  const [internalActive, setInternalActive] = React.useState(clampedDefault);
  const [isCompactViewport, setIsCompactViewport] = React.useState(false);

  const isControlled = typeof activeIndex === "number";
  const active = isControlled
    ? Math.min(Math.max(activeIndex, 0), Math.max(count - 1, 0))
    : internalActive;

  const setActiveSafe = React.useCallback(
    (nextIndex: number) => {
      const clamped = Math.min(Math.max(nextIndex, 0), Math.max(count - 1, 0));
      if (!isControlled) {
        setInternalActive(clamped);
      }
      onActiveChange?.(clamped);
    },
    [count, isControlled, onActiveChange]
  );

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(max-width: 899px)");
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const vertical = orientation === "vertical" || isCompactViewport;

  const applyLayout = React.useCallback(
    (animate: boolean) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const prefersReduced =
        typeof window !== "undefined" && window.matchMedia
          ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
          : false;

      const r = Math.min(Math.max(expandRatio, 0.25), 0.85);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const tl = gsap.timeline();

      const measuredHeights = vertical
        ? panels.map((_, i) => {
            const exp = expandedRefs.current[i];
            return exp ? Math.max(320, exp.scrollHeight + 4) : 400;
          })
        : [];

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const sheen = sheenRefs.current[i];
        const watermark = watermarkRefs.current[i];
        const collapsed = collapsedRefs.current[i];
        const expanded = expandedRefs.current[i];
        const bar = barRefs.current[i];
        const text = textRefs.current[i];
        const isDark = items[i]?.tone === "dark";

        if (vertical) {
          tl.to(
            panel,
            {
              height: isActive ? measuredHeights[i] : VERTICAL_COLLAPSED_HEIGHT,
              rotateX: 0,
              rotateY: 0,
              duration: dur,
              ease,
            },
            0
          );
        } else {
          const rot = isActive ? 0 : i < active ? tilt : -tilt;
          tl.to(
            panel,
            {
              flexGrow: isActive ? grow : 1,
              rotateY: rot,
              rotateX: 0,
              duration: dur,
              ease,
            },
            0
          );
        }

        const drift = Math.max(-1.5, Math.min(1.5, active - i));
        if (sheen) {
          tl.to(
            sheen,
            {
              x: vertical ? 0 : isActive ? 0 : drift * 28,
              y: vertical ? (isActive ? 0 : drift * 18) : 0,
              duration: dur,
              ease,
            },
            0
          );
        }

        if (watermark) {
          tl.to(
            watermark,
            {
              opacity: isActive ? (isDark ? 0.09 : 0.065) : 0,
              x: isActive ? 0 : drift * 24,
              duration: dur,
              ease,
            },
            0
          );
        }

        if (collapsed) {
          tl.to(
            collapsed,
            {
              autoAlpha: isActive ? 0 : 1,
              scale: isActive ? 0.94 : 1,
              duration: dur * 0.45,
              ease,
            },
            0
          );
        }

        if (expanded) {
          if (isActive) {
            tl.to(
              expanded,
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                duration: dur * 0.9,
                ease,
              },
              dur > 0 ? stagger * 0.75 : 0
            );
            if (bar && text) {
              tl.to(
                [bar, text],
                {
                  opacity: 1,
                  x: 0,
                  duration: dur * 0.9,
                  ease,
                  stagger: prefersReduced ? 0 : stagger,
                },
                dur > 0 ? stagger : 0
              );
            }
          } else {
            tl.to(
              expanded,
              {
                autoAlpha: 0,
                x: vertical ? 0 : -14,
                y: vertical ? 8 : 0,
                duration: dur * 0.35,
                ease,
              },
              0
            );
          }
        }
      });

      tlRef.current = tl;
    },
    [active, count, expandRatio, duration, ease, vertical, tilt, stagger, items]
  );

  React.useEffect(() => {
    applyLayoutRef.current = applyLayout;
  }, [applyLayout]);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let lastWidth = -1;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const roundedW = Math.round(rect.width);
      if (roundedW === lastWidth) return;
      lastWidth = roundedW;

      if (!vertical && roundedW > 0) {
        const usable = Math.max(roundedW - gap * (count - 1), 320);
        const r = Math.min(Math.max(expandRatio, 0.25), 0.85);
        // Subtract 6px safety margin for 1.5px borders + subpixel rounding so text never clips on the right edge
        const targetExpandedW = Math.max(300, Math.floor(usable * r) - 6);
        el.style.setProperty("--ag-expanded-width", `${targetExpandedW}px`);
      }
      applyLayoutRef.current(false);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [vertical, gap, count, expandRatio]);

  React.useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  React.useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  const handlePointerEnter = (i: number) => {
    if (trigger !== "hover" || vertical) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    setActiveSafe(i);
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSafe((i + 1) % count);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSafe((i - 1 + count) % count);
    }
  };

  const rootStyle = {
    "--ag-gap": `${gap}px`,
    "--ag-radius": `${radius}px`,
    height: vertical ? undefined : `${height}px`,
  } as React.CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${vertical ? " accordion-gallery--vertical" : ""}${className ? ` ${className}` : ""}`}
      style={rootStyle}
      role="list"
      aria-label="Interactive transformation story chapters"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const tone = item.tone ?? "light";
        const panelStyle = {
          borderRadius: `${radius}px`,
          "--ag-panel-bg": item.surfaceColor || "#E8F7C8",
          "--ag-panel-border": item.borderColor || "#CFE89B",
          "--ag-panel-accent": item.accentColor || "#D7FF69",
          "--ag-panel-ink":
            item.textColor || (tone === "dark" ? "#FFFFFF" : "#20221D"),
          "--ag-panel-muted":
            item.mutedTextColor ||
            (tone === "dark" ? "rgba(255,255,255,0.78)" : "#484D43"),
        } as React.CSSProperties;

        return (
          <div
            key={item.id ?? `${item.label}-${i}`}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className={`ag-panel ag-panel--${tone}${isActive ? " ag-panel--active" : ""}`}
            style={panelStyle}
            onMouseEnter={() => handlePointerEnter(i)}
            role="listitem"
          >
            {/* Full-card accessible trigger */}
            <button
              type="button"
              className="ag-panel__hit"
              onClick={() => setActiveSafe(i)}
              onFocus={() => setActiveSafe(i)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              aria-expanded={isActive}
              aria-label={`Open chapter ${item.indexLabel || i + 1}: ${item.shortLabel || item.label}`}
            />

            {/* Top Color Accent Edge */}
            <span className="ag-panel__top-bar" aria-hidden="true" />

            {/* Soft GPU Parallax Sheen */}
            <span
              className="ag-panel__sheen"
              ref={(el) => {
                sheenRefs.current[i] = el;
              }}
              aria-hidden="true"
            />

            {/* Oversized Serif Watermark Numeral */}
            {item.indexLabel && (
              <span
                className="ag-panel__watermark"
                ref={(el) => {
                  watermarkRefs.current[i] = el;
                }}
                aria-hidden="true"
              >
                {item.indexLabel}
              </span>
            )}

            {/* Collapsed Book-Spine Rail */}
            <div
              className="ag-panel__collapsed"
              ref={(el) => {
                collapsedRefs.current[i] = el;
              }}
              aria-hidden={isActive}
            >
              <div className="ag-panel__collapsed-top">
                {item.icon && (
                  <span className="ag-panel__icon-badge">{item.icon}</span>
                )}
                {item.indexLabel && (
                  <span className="ag-panel__index-pill">
                    CH.{item.indexLabel}
                  </span>
                )}
              </div>

              <span className="ag-panel__spine-rule" aria-hidden="true" />

              <span className="ag-panel__collapsed-title">
                {item.shortLabel || item.label}
              </span>

              <span className="ag-panel__collapsed-chevron">Open</span>
            </div>

            {/* Expanded Conceptual Storytelling Stage */}
            <div
              className="ag-panel__expanded"
              ref={(el) => {
                expandedRefs.current[i] = el;
              }}
              aria-hidden={!isActive}
            >
              {/* Chapter Header Strip */}
              <div className="ag-panel__chapter-meta">
                <span className="ag-panel__eyebrow-pill">
                  {item.icon && (
                    <span className="ag-panel__eyebrow-icon inline-flex items-center">
                      {item.icon}
                    </span>
                  )}
                  <span>
                    {item.indexLabel ? `Chapter ${item.indexLabel} · ` : ""}
                    {item.eyebrow || item.shortLabel || item.label}
                  </span>
                </span>

                {item.storyShiftTag && (
                  <span className="ag-panel__shift-tag">
                    {item.storyShiftTag}
                  </span>
                )}
              </div>

              {/* Expressive 1-Sentence Story Headline */}
              <div className="ag-panel__title-row">
                <span
                  className="ag-panel__bar"
                  ref={(el) => {
                    barRefs.current[i] = el;
                  }}
                />
                <span
                  className="ag-panel__text"
                  ref={(el) => {
                    textRefs.current[i] = el;
                  }}
                >
                  {item.headlineNode ?? item.label}
                </span>
              </div>

              {/* Centerpiece Animated Conceptual Before -> After Story Diagram */}
              {item.storyVisual && (
                <div className="ag-panel__story-stage">{item.storyVisual}</div>
              )}

              {/* Minimal Human Outcome Whisper + Single CTA */}
              <div className="ag-panel__story-footer">
                {item.outcomeLine && (
                  <p className="ag-panel__outcome-whisper">{item.outcomeLine}</p>
                )}

                {item.ctaLabel && item.onCtaClick && (
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => {
                      e.stopPropagation();
                      item.onCtaClick?.();
                    }}
                    className="ag-panel__cta-btn"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="size-4" strokeWidth={2} />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AccordionGallery;
