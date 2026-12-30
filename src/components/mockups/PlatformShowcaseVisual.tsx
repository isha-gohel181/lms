"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { ShowcaseTabId } from "@/data/platform-views";

gsap.registerPlugin(useGSAP);

interface PlatformShowcaseVisualProps {
  category: ShowcaseTabId;
}

const HEADER_META: Record<
  ShowcaseTabId,
  { subtitle: string; modePill: string; dotColor: string }
> = {
  student: {
    subtitle: "Student Momentum Architecture",
    modePill: "Web + Mobile Sync",
    dotColor: "bg-[#659E18]",
  },
  instructor: {
    subtitle: "Curriculum & Rubric Pipeline",
    modePill: "Authoring + Grading",
    dotColor: "bg-[#8E62D4]",
  },
  admin: {
    subtitle: "Multi-Campus Governance Core",
    modePill: "SSO + RBAC",
    dotColor: "bg-[#318999]",
  },
  analytics: {
    subtitle: "Cohort Outcomes Intelligence",
    modePill: "Live Telemetry",
    dotColor: "bg-ink",
  },
};

export function PlatformShowcaseVisual({
  category,
}: PlatformShowcaseVisualProps) {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const meta = HEADER_META[category];

  useGSAP(
    () => {
      const root = stageRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Flowing architectural data connectors
        const flowPaths = root.querySelectorAll<SVGElement>(".ps-flow");
        if (flowPaths.length > 0) {
          gsap.to(flowPaths, {
            strokeDashoffset: -36,
            duration: 2.4,
            repeat: -1,
            ease: "none",
          });
        }

        // Soft pulsing telemetry / live halos
        const pulses = root.querySelectorAll<SVGElement>(".ps-pulse");
        if (pulses.length > 0) {
          gsap.fromTo(
            pulses,
            { scale: 0.9, opacity: 0.72, transformOrigin: "50% 50%" },
            {
              scale: 1.38,
              opacity: 0,
              duration: 2.2,
              stagger: 0.35,
              repeat: -1,
              ease: "power1.out",
            }
          );
        }

        // Vertical waveform / chart bars
        const vBars = root.querySelectorAll<SVGElement>(".ps-bar");
        if (vBars.length > 0) {
          gsap.fromTo(
            vBars,
            { scaleY: 0.55, transformOrigin: "50% 100%" },
            {
              scaleY: 1,
              duration: 1.3,
              stagger: { each: 0.1, repeat: -1, yoyo: true },
              ease: "sine.inOut",
            }
          );
        }

        // Horizontal rubric / progress fill entrance
        const hBars = root.querySelectorAll<SVGElement>(".ps-bar-h");
        if (hBars.length > 0) {
          gsap.fromTo(
            hBars,
            { scaleX: 0.25, transformOrigin: "0% 50%" },
            {
              scaleX: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
            }
          );
        }

        // Subtle float on callout badges
        const floats = root.querySelectorAll<SVGElement>(".ps-float");
        if (floats.length > 0) {
          gsap.to(floats, {
            y: -4,
            duration: 3.1,
            stagger: 0.3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        // Subtle breathing rhythm on analytics heatmap tiles
        const heatTiles = root.querySelectorAll<SVGElement>(".ps-heat-tile");
        if (heatTiles.length > 0) {
          gsap.fromTo(
            heatTiles,
            { opacity: 0.72 },
            {
              opacity: 1,
              duration: 1.6,
              stagger: { each: 0.08, from: "start", repeat: -1, yoyo: true },
              ease: "sine.inOut",
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [category], revertOnUpdate: true }
  );

  return (
    <div
      ref={stageRef}
      className="product-frame-shadow overflow-hidden rounded-[18px] border border-border bg-surface sm:rounded-[24px]"
    >
      {/* Minimal Architectural Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-warm/80 px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden size-2 rounded-full bg-[#D8DDD0] sm:inline-block" />
          <span className="hidden size-2 rounded-full bg-[#D8DDD0] sm:inline-block" />
          <span className="hidden size-2 rounded-full bg-[#D8DDD0] sm:inline-block" />
          <span className="truncate text-xs font-medium text-ink-muted sm:ml-1.5">
            Your Brand LMS · <span className="text-ink">{meta.subtitle}</span>
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[0.68rem] font-medium text-ink-muted">
          <span className={`size-1.5 rounded-full ${meta.dotColor}`} />
          {meta.modePill}
        </span>
      </div>

      {/* Crisp Conceptual Vector Architecture Canvas */}
      <div className="relative bg-surface p-2 sm:p-4">
        {category === "student" && <StudentConceptualScene />}
        {category === "instructor" && <InstructorConceptualScene />}
        {category === "admin" && <AdminConceptualScene />}
        {category === "analytics" && <AnalyticsConceptualScene />}
      </div>
    </div>
  );
}

/* ============================================================================
   TAB 01 — STUDENT DASHBOARD: Focused Learning Momentum & Cross-Device Sync
   ============================================================================ */
function StudentConceptualScene() {
  return (
    <svg
      viewBox="0 0 680 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Conceptual architecture of the Student Dashboard showing an adaptive cinema lesson player, live cohort pulse, 78 percent mastery ring, verified credentials, and non-overlapping mobile sync"
      className="h-auto w-full select-none"
    >
      <defs>
        <pattern
          id="ps-dots-student"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#20221D" fillOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="680" height="430" rx="14" fill="url(#ps-dots-student)" />

      {/* Sync Connectors: Desktop Cinema & Momentum -> Dedicated Mobile Companion */}
      <path
        d="M452 128 H496"
        stroke="#8C997B"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="ps-flow"
      />
      <path
        d="M452 328 H496"
        stroke="#8C997B"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="ps-flow"
      />
      {/* Vertical spine from Cinema Player into 3-Node Journey */}
      <path
        d="M240 226 V244 H93 V262 M240 244 V262 M240 244 H387 V262"
        stroke="#C7CEBE"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ps-flow"
      />

      {/* Focal Dark Charcoal Cinema Lesson Stage */}
      <rect
        x="24"
        y="24"
        width="428"
        height="202"
        rx="20"
        fill="#181A16"
      />
      {/* Top Cinema Metadata Row */}
      <circle cx="48" cy="48" r="4" fill="#D7FF69" />
      <text
        x="60"
        y="52"
        fill="#D7FF69"
        fontSize="10"
        fontWeight="600"
        letterSpacing="1.2"
        fontFamily="var(--font-sans), sans-serif"
      >
        ADAPTIVE VIDEO · LESSON 07
      </text>
      <rect
        x="346"
        y="37"
        width="88"
        height="22"
        rx="11"
        fill="#262A22"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
      />
      <text
        x="390"
        y="51"
        textAnchor="middle"
        fill="#FFFFFF"
        fillOpacity="0.82"
        fontSize="9.5"
        fontWeight="500"
        fontFamily="var(--font-sans), sans-serif"
      >
        HLS · Signed
      </text>

      {/* Inner Cinema Focus Viewport */}
      <rect
        x="42"
        y="70"
        width="392"
        height="92"
        rx="14"
        fill="#22261F"
        stroke="#FFFFFF"
        strokeOpacity="0.08"
      />
      {/* Audio / Speech Waveform Bars Flanking Play Core */}
      {[
        { x: 64, h: 24 },
        { x: 76, h: 38 },
        { x: 88, h: 28 },
        { x: 100, h: 46 },
        { x: 112, h: 32 },
        { x: 124, h: 52 },
        { x: 136, h: 26 },
        { x: 148, h: 40 },
        { x: 312, h: 34 },
        { x: 324, h: 48 },
        { x: 336, h: 28 },
        { x: 348, h: 44 },
        { x: 360, h: 30 },
        { x: 372, h: 38 },
        { x: 384, h: 22 },
        { x: 396, h: 32 },
      ].map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={116 - bar.h / 2}
          width="5"
          height={bar.h}
          rx="2.5"
          fill={bar.x < 160 ? "#D7FF69" : "#FFFFFF"}
          fillOpacity={bar.x < 160 ? "0.78" : "0.26"}
          className="ps-bar"
        />
      ))}

      {/* Centered Play Core + Pulse */}
      <circle
        cx="236"
        cy="116"
        r="26"
        fill="#D7FF69"
        fillOpacity="0.28"
        className="ps-pulse"
      />
      <circle cx="236" cy="116" r="22" fill="#D7FF69" />
      <path d="M232 108.5L244 116L232 123.5V108.5Z" fill="#181A16" />

      {/* Bottom Interactive Scrubber + Timestamped Note Pins */}
      <rect x="44" y="190" width="328" height="6" rx="3" fill="#2F342B" />
      <rect
        x="44"
        y="190"
        width="224"
        height="6"
        rx="3"
        fill="#D7FF69"
        className="ps-bar-h"
      />
      <circle cx="268" cy="193" r="5.5" fill="#FFFFFF" stroke="#181A16" strokeWidth="2" />

      {/* Timestamped Note Bookmark Pins */}
      <g className="ps-float">
        <line x1="126" y1="176" x2="126" y2="190" stroke="#D7FF69" strokeWidth="1.5" />
        <rect x="92" y="164" width="68" height="16" rx="8" fill="#E8F7C8" />
        <text
          x="126"
          y="175"
          textAnchor="middle"
          fill="#20221D"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          06:12 Note
        </text>
      </g>
      <g className="ps-float">
        <line x1="224" y1="176" x2="224" y2="190" stroke="#E5D2FA" strokeWidth="1.5" />
        <rect x="190" y="164" width="68" height="16" rx="8" fill="#E5D2FA" />
        <text
          x="224"
          y="175"
          textAnchor="middle"
          fill="#20221D"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          14:20 Key
        </text>
      </g>

      <text
        x="432"
        y="196"
        textAnchor="end"
        fill="#FFFFFF"
        fillOpacity="0.7"
        fontSize="10"
        fontFamily="var(--font-sans), sans-serif"
      >
        18:40 / 26:15
      </text>

      {/* Bottom 3-Node Momentum Spine (Zero Overlap!) */}
      {/* Node 01: Live Session */}
      <rect
        x="24"
        y="262"
        width="136"
        height="140"
        rx="18"
        fill="#FAFBF6"
        stroke="#E4E7DE"
        strokeWidth="1.25"
      />
      <rect x="38" y="276" width="62" height="20" rx="10" fill="#E8F7C8" />
      <circle cx="50" cy="286" r="3.5" fill="#568913" />
      <text
        x="59"
        y="289.5"
        fill="#20221D"
        fontSize="9"
        fontWeight="600"
        fontFamily="var(--font-sans), sans-serif"
      >
        LIVE LAB
      </text>
      <text
        x="38"
        y="318"
        fill="#20221D"
        fontSize="12.5"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Cohort Seminar
      </text>
      <text
        x="38"
        y="335"
        fill="#74776D"
        fontSize="10"
        fontFamily="var(--font-sans), sans-serif"
      >
        Today · 6:00 PM
      </text>
      {/* Overlapping Avatar Dots + Count */}
      <circle cx="48" cy="372" r="10" fill="#D7FF69" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="62" cy="372" r="10" fill="#E5D2FA" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="76" cy="372" r="10" fill="#D6F0F3" stroke="#FFFFFF" strokeWidth="2" />
      <text
        x="94"
        y="375.5"
        fill="#20221D"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-sans), sans-serif"
      >
        +42 live
      </text>

      {/* Node 02: Mastery Ring */}
      <rect
        x="170"
        y="262"
        width="136"
        height="140"
        rx="18"
        fill="#FFFFFF"
        stroke="#E4E7DE"
        strokeWidth="1.25"
      />
      <text
        x="238"
        y="284"
        textAnchor="middle"
        fill="#74776D"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.8"
        fontFamily="var(--font-sans), sans-serif"
      >
        TRACK MASTERY
      </text>
      <circle cx="238" cy="332" r="30" stroke="#EEF1E8" strokeWidth="7" />
      <circle
        cx="238"
        cy="332"
        r="30"
        stroke="#20221D"
        strokeWidth="7"
        strokeDasharray="147 42"
        strokeLinecap="round"
        transform="rotate(-90 238 332)"
      />
      <circle cx="209" cy="322" r="4.5" fill="#D7FF69" stroke="#20221D" strokeWidth="1.5" />
      <text
        x="238"
        y="337"
        textAnchor="middle"
        fill="#20221D"
        fontSize="15"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        78%
      </text>
      <text
        x="238"
        y="386"
        textAnchor="middle"
        fill="#74776D"
        fontSize="9.5"
        fontFamily="var(--font-sans), sans-serif"
      >
        Module 05 of 08
      </text>

      {/* Node 03: Verified Credential */}
      <rect
        x="316"
        y="262"
        width="136"
        height="140"
        rx="18"
        fill="#F6F0FD"
        stroke="#E2D3F7"
        strokeWidth="1.25"
      />
      <rect x="330" y="276" width="32" height="32" rx="10" fill="#FFFFFF" />
      {/* Geometric Credential Seal */}
      <circle cx="346" cy="290" r="7" stroke="#20221D" strokeWidth="1.6" />
      <path d="M343 296L341 303L346 300.5L351 303L349 296" stroke="#20221D" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <text
        x="330"
        y="330"
        fill="#20221D"
        fontSize="12.5"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Credential
      </text>
      <text
        x="330"
        y="346"
        fill="#74776D"
        fontSize="9.5"
        fontFamily="var(--font-sans), sans-serif"
      >
        Auto-issued URL
      </text>
      <rect x="330" y="364" width="96" height="22" rx="11" fill="#FFFFFF" />
      <circle cx="343" cy="375" r="5" fill="#D7FF69" />
      <path d="M340.5 375L342.2 376.7L345.5 373.4" stroke="#20221D" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <text
        x="354"
        y="378.5"
        fill="#20221D"
        fontSize="9"
        fontWeight="600"
        fontFamily="var(--font-sans), sans-serif"
      >
        Verified ID
      </text>

      {/* Dedicated Right Lane — Non-Overlapping Mobile Companion */}
      <g>
        <rect
          x="496"
          y="30"
          width="160"
          height="372"
          rx="28"
          fill="#181A16"
        />
        <rect x="504" y="38" width="144" height="356" rx="22" fill="#FFFFFF" />
        {/* Dynamic Pill Notch */}
        <rect x="554" y="46" width="44" height="6" rx="3" fill="#20221D" />

        {/* Mobile Sync Status */}
        <rect x="518" y="64" width="116" height="24" rx="12" fill="#E8F7C8" />
        <circle cx="532" cy="76" r="3.5" fill="#568913" />
        <text
          x="542"
          y="79.5"
          fill="#20221D"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Offline Synced
        </text>

        {/* Mini Dark Player Inside Mobile */}
        <rect x="518" y="100" width="116" height="86" rx="14" fill="#181A16" />
        <text
          x="529"
          y="118"
          fill="#D7FF69"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.8"
          fontFamily="var(--font-sans), sans-serif"
        >
          RESUME LESSON
        </text>
        <text
          x="529"
          y="136"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="500"
          fontFamily="var(--font-heading), sans-serif"
        >
          Query Plans
        </text>
        <text
          x="529"
          y="151"
          fill="#FFFFFF"
          fillOpacity="0.6"
          fontSize="9"
          fontFamily="var(--font-sans), sans-serif"
        >
          Saved for offline
        </text>
        <rect x="529" y="167" width="94" height="4.5" rx="2.25" fill="#32372E" />
        <rect x="529" y="167" width="64" height="4.5" rx="2.25" fill="#D7FF69" />

        {/* Mobile Milestones */}
        <rect x="518" y="200" width="116" height="52" rx="12" fill="#FAFBF6" stroke="#E4E7DE" />
        <text
          x="528"
          y="220"
          fill="#74776D"
          fontSize="8.5"
          fontFamily="var(--font-sans), sans-serif"
        >
          Next Live Class
        </text>
        <text
          x="528"
          y="238"
          fill="#20221D"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="var(--font-heading), sans-serif"
        >
          6:00 PM · Join
        </text>

        <rect x="518" y="262" width="116" height="52" rx="12" fill="#FAFBF6" stroke="#E4E7DE" />
        <text
          x="528"
          y="282"
          fill="#74776D"
          fontSize="8.5"
          fontFamily="var(--font-sans), sans-serif"
        >
          Quiz 04 Score
        </text>
        <text
          x="528"
          y="300"
          fill="#20221D"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-heading), sans-serif"
        >
          92% Score
        </text>
        <rect x="598" y="286" width="26" height="16" rx="8" fill="#D7FF69" />
        <text
          x="611"
          y="297"
          textAnchor="middle"
          fill="#20221D"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="var(--font-sans), sans-serif"
        >
          A+
        </text>

        {/* Bottom Mobile Nav Indicator */}
        <rect x="518" y="328" width="116" height="48" rx="14" fill="#F4F8E9" />
        <text
          x="576"
          y="349"
          textAnchor="middle"
          fill="#20221D"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Web ↔ Mobile
        </text>
        <text
          x="576"
          y="364"
          textAnchor="middle"
          fill="#74776D"
          fontSize="8.5"
          fontFamily="var(--font-sans), sans-serif"
        >
          Real-time state
        </text>
      </g>
    </svg>
  );
}

/* ============================================================================
   TAB 02 — INSTRUCTOR DASHBOARD: Modular Curriculum & Rubric Pipeline
   ============================================================================ */
function InstructorConceptualScene() {
  const modules = [
    {
      y: 30,
      unit: "UNIT 01 · UNLOCKED",
      title: "Video Lectures & Guided Notes",
      meta: "4 HD Lessons · 1 Diagnostic Quiz",
      pillBg: "#E5D2FA",
      gateFill: "#D7FF69",
    },
    {
      y: 138,
      unit: "UNIT 02 · DRIP ACTIVE",
      title: "Timed Exam & Question Pool",
      meta: "Randomized Rules · Anti-Copy Timer",
      pillBg: "#D7FF69",
      gateFill: "#E5D2FA",
    },
    {
      y: 246,
      unit: "UNIT 03 · SCHEDULED",
      title: "Live Lab & Peer Capstone",
      meta: "Attendance Sync · Oral Rubric",
      pillBg: "#D6F0F3",
      gateFill: "#D6F0F3",
    },
  ];

  const rubrics = [
    { label: "Architecture Clarity", score: "24/25", w: 196, color: "#D7FF69" },
    { label: "Data Normalization", score: "22/25", w: 176, color: "#E5D2FA" },
    { label: "Edge-Case Handling", score: "23/25", w: 186, color: "#D6F0F3" },
    { label: "Written Clarity", score: "21/25", w: 166, color: "#D7FF69" },
  ];

  return (
    <svg
      viewBox="0 0 680 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Conceptual architecture of the Instructor Dashboard showing a modular three-unit curriculum drip pipeline feeding into a dark charcoal rubric grading and instant feedback console"
      className="h-auto w-full select-none"
    >
      <defs>
        <pattern
          id="ps-dots-instructor"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#20221D" fillOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="680" height="430" rx="14" fill="url(#ps-dots-instructor)" />

      {/* Left Vertical Authoring Spine */}
      <line
        x1="48"
        y1="72"
        x2="48"
        y2="316"
        stroke="#B9A5D6"
        strokeWidth="2"
        strokeDasharray="4 5"
        className="ps-flow"
      />

      {/* Horizontal Bridges: Curriculum Pipeline -> Dark Rubric Engine */}
      <path
        d="M354 182 H392"
        stroke="#8E62D4"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="ps-flow"
      />
      <path
        d="M354 290 C374 290, 374 240, 392 240"
        stroke="#8E62D4"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="ps-flow"
      />

      {/* 3 Modular Curriculum Pipeline Cards */}
      {modules.map((mod, idx) => (
        <g key={mod.unit}>
          {/* Spine Gate Node */}
          <circle
            cx="48"
            cy={mod.y + 44}
            r="13"
            fill={mod.gateFill}
            stroke="#20221D"
            strokeWidth="1.5"
          />
          <text
            x="48"
            y={mod.y + 48}
            textAnchor="middle"
            fill="#20221D"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-heading), sans-serif"
          >
            0{idx + 1}
          </text>

          {/* Module Block */}
          <rect
            x="74"
            y={mod.y}
            width="280"
            height="88"
            rx="18"
            fill="#FFFFFF"
            stroke="#E4E7DE"
            strokeWidth="1.25"
          />
          <rect
            x="90"
            y={mod.y + 14}
            width="126"
            height="20"
            rx="10"
            fill={mod.pillBg}
          />
          <text
            x="153"
            y={mod.y + 27.5}
            textAnchor="middle"
            fill="#20221D"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="0.7"
            fontFamily="var(--font-sans), sans-serif"
          >
            {mod.unit}
          </text>
          <text
            x="90"
            y={mod.y + 55}
            fill="#20221D"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="var(--font-heading), sans-serif"
          >
            {mod.title}
          </text>
          <text
            x="90"
            y={mod.y + 73}
            fill="#74776D"
            fontSize="10"
            fontFamily="var(--font-sans), sans-serif"
          >
            {mod.meta}
          </text>
        </g>
      ))}

      {/* Bottom Reusable Question Bank Strip */}
      <rect
        x="34"
        y="354"
        width="320"
        height="48"
        rx="16"
        fill="#F5EEFD"
        stroke="#DFCEF7"
        strokeWidth="1.25"
      />
      <circle cx="58" cy="378" r="10" fill="#20221D" />
      <text
        x="58"
        y="381.5"
        textAnchor="middle"
        fill="#D7FF69"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--font-heading), sans-serif"
      >
        Q
      </text>
      <text
        x="78"
        y="375"
        fill="#20221D"
        fontSize="11.5"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Reusable Question Bank
      </text>
      <text
        x="78"
        y="391"
        fill="#74776D"
        fontSize="9.5"
        fontFamily="var(--font-sans), sans-serif"
      >
        Tagged by topic · Randomized exam sets
      </text>

      {/* Right Focal Dark Charcoal Rubric Grading Console */}
      <rect x="392" y="28" width="264" height="374" rx="22" fill="#181A16" />

      <text
        x="414"
        y="56"
        fill="#E5D2FA"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="1.1"
        fontFamily="var(--font-sans), sans-serif"
      >
        RUBRIC GRADING QUEUE
      </text>
      <text
        x="414"
        y="84"
        fill="#FFFFFF"
        fontSize="15.5"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Capstone Evaluation
      </text>

      {/* Score Pill */}
      <rect x="574" y="40" width="62" height="24" rx="12" fill="#D7FF69" />
      <text
        x="605"
        y="55.5"
        textAnchor="middle"
        fill="#181A16"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="var(--font-heading), sans-serif"
      >
        90 / 100
      </text>

      {/* 4 Animated Rubric Criterion Bars */}
      {rubrics.map((item, idx) => {
        const y = 108 + idx * 42;
        return (
          <g key={item.label}>
            <text
              x="414"
              y={y}
              fill="#FFFFFF"
              fillOpacity="0.86"
              fontSize="10.5"
              fontWeight="500"
              fontFamily="var(--font-sans), sans-serif"
            >
              {item.label}
            </text>
            <text
              x="634"
              y={y}
              textAnchor="end"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--font-heading), sans-serif"
            >
              {item.score}
            </text>
            <rect
              x="414"
              y={y + 10}
              width="220"
              height="7"
              rx="3.5"
              fill="#2B2F27"
            />
            <rect
              x="414"
              y={y + 10}
              width={item.w}
              height="7"
              rx="3.5"
              fill={item.color}
              className="ps-bar-h"
            />
          </g>
        );
      })}

      {/* Elevated Inline Feedback Card Inside Dark Console */}
      <rect
        x="412"
        y="286"
        width="224"
        height="96"
        rx="16"
        fill="#232720"
        stroke="#FFFFFF"
        strokeOpacity="0.12"
      />
      <rect x="426" y="300" width="58" height="18" rx="9" fill="#E5D2FA" />
      <text
        x="455"
        y="312"
        textAnchor="middle"
        fill="#181A16"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="var(--font-sans), sans-serif"
      >
        INLINE NOTE
      </text>
      <text
        x="426"
        y="338"
        fill="#FFFFFF"
        fillOpacity="0.85"
        fontSize="10"
        fontFamily="var(--font-sans), sans-serif"
      >
        &ldquo;Strong schema isolation — add
      </text>
      <text
        x="426"
        y="352"
        fill="#FFFFFF"
        fillOpacity="0.85"
        fontSize="10"
        fontFamily="var(--font-sans), sans-serif"
      >
        retry guard on webhook sync.&rdquo;
      </text>

      {/* Published Confirmation Chip */}
      <circle cx="432" cy="369" r="3.5" fill="#D7FF69" />
      <text
        x="442"
        y="372.5"
        fill="#D7FF69"
        fontSize="9"
        fontWeight="600"
        fontFamily="var(--font-sans), sans-serif"
      >
        Synced to Student Gradebook
      </text>
    </svg>
  );
}

/* ============================================================================
   TAB 03 — ADMIN DASHBOARD: Centralized Multi-Campus Governance & RBAC Hub
   ============================================================================ */
function AdminConceptualScene() {
  const rbacRows = [
    { role: "Super Admin", perms: [true, true, true, true] },
    { role: "Academic Lead", perms: [true, false, false, true] },
    { role: "Faculty", perms: [true, false, false, true] },
    { role: "Auditor", perms: [false, true, false, true] },
  ];

  return (
    <svg
      viewBox="0 0 680 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Conceptual architecture of the Admin Dashboard showing a central SSO and RBAC governance core connected to multi-campus portals, visual role permissions, automated fee billing, and audit logs"
      className="h-auto w-full select-none"
    >
      <defs>
        <pattern
          id="ps-dots-admin"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#20221D" fillOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="680" height="430" rx="14" fill="url(#ps-dots-admin)" />

      {/* Concentric Architectural Governance Rings */}
      <circle
        cx="340"
        cy="215"
        r="116"
        stroke="#20221D"
        strokeOpacity="0.07"
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />
      <circle
        cx="340"
        cy="215"
        r="176"
        stroke="#20221D"
        strokeOpacity="0.045"
        strokeWidth="1"
      />

      {/* 4 Symmetrical Flowing Spokes from Central Core */}
      <path
        d="M286 184 C260 172, 248 156, 232 138"
        stroke="#4EA2B2"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="ps-flow"
      />
      <path
        d="M394 184 C420 172, 432 156, 448 138"
        stroke="#4EA2B2"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="ps-flow"
      />
      <path
        d="M286 246 C260 258, 248 274, 232 292"
        stroke="#4EA2B2"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="ps-flow"
      />
      <path
        d="M394 246 C420 258, 432 274, 448 292"
        stroke="#4EA2B2"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="ps-flow"
      />

      {/* Top-Left Spoke Card — Multi-Campus Isolation */}
      <rect
        x="24"
        y="26"
        width="216"
        height="148"
        rx="18"
        fill="#FFFFFF"
        stroke="#CFE6EA"
        strokeWidth="1.3"
      />
      <rect x="40" y="40" width="90" height="20" rx="10" fill="#D6F0F3" />
      <text
        x="85"
        y="53.5"
        textAnchor="middle"
        fill="#20221D"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.7"
        fontFamily="var(--font-sans), sans-serif"
      >
        MULTI-CAMPUS
      </text>
      <text
        x="40"
        y="80"
        fill="#20221D"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Isolated Branch Portals
      </text>
      {[
        { y: 94, label: "north.campus.edu", dot: "#D7FF69" },
        { y: 120, label: "west.academy.io", dot: "#E5D2FA" },
        { y: 146, label: "global.portal.org", dot: "#D6F0F3" },
      ].map((branch) => (
        <g key={branch.label}>
          <rect x="40" y={branch.y} width="184" height="20" rx="7" fill="#FAFBF6" stroke="#EAECE5" />
          <circle cx="52" cy={branch.y + 10} r="4" fill={branch.dot} stroke="#20221D" strokeWidth="0.8" />
          <text
            x="64"
            y={branch.y + 13.5}
            fill="#20221D"
            fontSize="9.5"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            {branch.label}
          </text>
        </g>
      ))}

      {/* Top-Right Spoke Card — Visual RBAC Permission Matrix */}
      <rect
        x="440"
        y="26"
        width="216"
        height="148"
        rx="18"
        fill="#FFFFFF"
        stroke="#E4E7DE"
        strokeWidth="1.3"
      />
      <text
        x="456"
        y="48"
        fill="#20221D"
        fontSize="11.5"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Role Permissions (RBAC)
      </text>
      <text
        x="571"
        y="66"
        fill="#96998E"
        fontSize="7.5"
        fontWeight="600"
        fontFamily="var(--font-sans), sans-serif"
      >
        LMS · PAY · SSO · RPT
      </text>
      {rbacRows.map((row, rIdx) => {
        const y = 84 + rIdx * 23;
        return (
          <g key={row.role}>
            <text
              x="456"
              y={y}
              fill="#20221D"
              fontSize="10"
              fontWeight="500"
              fontFamily="var(--font-sans), sans-serif"
            >
              {row.role}
            </text>
            {row.perms.map((allowed, cIdx) => (
              <circle
                key={cIdx}
                cx={576 + cIdx * 20}
                cy={y - 3.5}
                r="5.5"
                fill={allowed ? "#D7FF69" : "#ECEFE8"}
                stroke={allowed ? "#20221D" : "#D4D8CC"}
                strokeWidth="1"
              />
            ))}
          </g>
        );
      })}

      {/* Bottom-Left Spoke Card — Automated Tuition & Invoices */}
      <rect
        x="24"
        y="258"
        width="216"
        height="146"
        rx="18"
        fill="#FFFFFF"
        stroke="#D4E8B2"
        strokeWidth="1.3"
      />
      <rect x="40" y="272" width="102" height="20" rx="10" fill="#E8F7C8" />
      <text
        x="91"
        y="285.5"
        textAnchor="middle"
        fill="#20221D"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.7"
        fontFamily="var(--font-sans), sans-serif"
      >
        BILLING ENGINE
      </text>
      <text
        x="40"
        y="314"
        fill="#20221D"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Fees &amp; Installments
      </text>
      <text
        x="40"
        y="331"
        fill="#74776D"
        fontSize="9.5"
        fontFamily="var(--font-sans), sans-serif"
      >
        Automated receipts &amp; seat rules
      </text>
      {/* Clean 3-Step Billing Pipeline */}
      <rect x="40" y="350" width="184" height="36" rx="10" fill="#FAFBF6" stroke="#EAECE5" />
      <circle cx="62" cy="368" r="8" fill="#D7FF69" />
      <path d="M58.5 368L61 370.5L65.5 365.5" stroke="#20221D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="74" y1="368" x2="112" y2="368" stroke="#20221D" strokeWidth="1.5" />
      <circle cx="122" cy="368" r="8" fill="#D7FF69" />
      <path d="M118.5 368L121 370.5L125.5 365.5" stroke="#20221D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="134" y1="368" x2="174" y2="368" stroke="#C9CEC1" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="186" cy="368" r="8" fill="#FFFFFF" stroke="#20221D" strokeWidth="1.4" />

      {/* Bottom-Right Spoke Card — Identity Federation & Audit Stream */}
      <rect
        x="440"
        y="258"
        width="216"
        height="146"
        rx="18"
        fill="#FFFFFF"
        stroke="#DFCEF7"
        strokeWidth="1.3"
      />
      <rect x="456" y="272" width="106" height="20" rx="10" fill="#E5D2FA" />
      <text
        x="509"
        y="285.5"
        textAnchor="middle"
        fill="#20221D"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.7"
        fontFamily="var(--font-sans), sans-serif"
      >
        SAML 2.0 · AUDIT
      </text>
      {[
        { y: 306, evt: "SSO Token Verified", tag: "200 OK" },
        { y: 336, evt: "Role Policy Scoped", tag: "Logged" },
        { y: 366, evt: "Enrollment Webhook", tag: "Synced" },
      ].map((log) => (
        <g key={log.evt}>
          <rect x="456" y={log.y} width="184" height="24" rx="8" fill="#FAFBF6" stroke="#EAECE5" />
          <text
            x="466"
            y={log.y + 15.5}
            fill="#20221D"
            fontSize="9.5"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            {log.evt}
          </text>
          <text
            x="630"
            y={log.y + 15.5}
            textAnchor="end"
            fill="#568913"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            {log.tag}
          </text>
        </g>
      ))}

      {/* Central Focal Governance Hub (Dark Charcoal Shield Core) */}
      <circle
        cx="340"
        cy="215"
        r="64"
        fill="#D6F0F3"
        fillOpacity="0.65"
        className="ps-pulse"
      />
      <rect
        x="278"
        y="153"
        width="124"
        height="124"
        rx="28"
        fill="#181A16"
        stroke="#D6F0F3"
        strokeWidth="2.5"
      />
      {/* Crisp Architectural Shield Emblem */}
      <path
        d="M340 176L362 184V203C362 217 352.5 228.5 340 233C327.5 228.5 318 217 318 203V184L340 176Z"
        fill="#242921"
        stroke="#D7FF69"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M332 204L337.5 209.5L349 198"
        stroke="#D7FF69"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="340"
        y="251"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="600"
        letterSpacing="1.1"
        fontFamily="var(--font-sans), sans-serif"
      >
        ADMIN CORE
      </text>
      <text
        x="340"
        y="265"
        textAnchor="middle"
        fill="#D6F0F3"
        fontSize="8.5"
        fontFamily="var(--font-sans), sans-serif"
      >
        SSO · RBAC · Logs
      </text>
    </svg>
  );
}

/* ============================================================================
   TAB 04 — LEARNING ANALYTICS: Outcomes & Cohort Intelligence Radar
   ============================================================================ */
function AnalyticsConceptualScene() {
  // 6 columns x 3 rows mastery intensity map (0 = subtle, 1 = soft-green, 2 = lime, 3 = deep ink)
  const heatmap = [
    [3, 3, 2, 1, 3, 2],
    [2, 3, 3, 2, 1, 3],
    [1, 2, 2, 3, 2, 3],
  ];
  const heatColors = ["#EAECE5", "#E8F7C8", "#D7FF69", "#20221D"];
  const rowLabels = ["Core", "Labs", "Exams"];

  return (
    <svg
      viewBox="0 0 680 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Conceptual architecture of Learning Analytics showing a dark cohort engagement spline highlighting lesson drop-off, a topic mastery heatmap matrix, early mentor alerts, and scheduled exports"
      className="h-auto w-full select-none"
    >
      <defs>
        <pattern
          id="ps-dots-analytics"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#20221D" fillOpacity="0.06" />
        </pattern>
        <linearGradient id="ps-lime-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7FF69" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#D7FF69" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="680" height="430" rx="14" fill="url(#ps-dots-analytics)" />

      {/* Top Dark Charcoal Engagement & Drop-Off Telemetry Canvas */}
      <rect x="24" y="22" width="632" height="202" rx="20" fill="#181A16" />

      <text
        x="48"
        y="50"
        fill="#D7FF69"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="1.2"
        fontFamily="var(--font-sans), sans-serif"
      >
        COHORT ENGAGEMENT &amp; LESSON DIAGNOSTICS
      </text>
      <rect
        x="534"
        y="36"
        width="100"
        height="22"
        rx="11"
        fill="#262A22"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
      />
      <circle cx="548" cy="47" r="3.2" fill="#D7FF69" />
      <text
        x="592"
        y="50.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fillOpacity="0.86"
        fontSize="9.5"
        fontWeight="500"
        fontFamily="var(--font-sans), sans-serif"
      >
        Live Cohort
      </text>

      {/* Subtle Horizontal Reference Gridlines */}
      {[84, 120, 156, 192].map((y) => (
        <line
          key={y}
          x1="48"
          y1={y}
          x2="632"
          y2={y}
          stroke="#FFFFFF"
          strokeOpacity="0.08"
          strokeDasharray="3 5"
        />
      ))}

      {/* Glowing Lime Engagement Area + Smooth Bezier Spline */}
      <path
        d="M52 162 C110 144, 150 112, 206 106 C262 100, 326 114, 382 146 C432 176, 464 102, 514 94 C558 88, 592 82, 626 74 V192 H52 Z"
        fill="url(#ps-lime-area)"
      />
      <path
        d="M52 162 C110 144, 150 112, 206 106 C262 100, 326 114, 382 146 C432 176, 464 102, 514 94 C558 88, 592 82, 626 74"
        stroke="#D7FF69"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Diagnostic Vertical Guide & Floating Callout at Lesson 05 Inflection */}
      <line
        x1="382"
        y1="92"
        x2="382"
        y2="192"
        stroke="#E5D2FA"
        strokeWidth="1.3"
        strokeDasharray="3 4"
      />
      <circle
        cx="382"
        cy="146"
        r="14"
        fill="#D7FF69"
        fillOpacity="0.35"
        className="ps-pulse"
      />
      <circle
        cx="382"
        cy="146"
        r="5.5"
        fill="#D7FF69"
        stroke="#181A16"
        strokeWidth="2"
      />

      <g className="ps-float">
        <rect
          x="304"
          y="64"
          width="156"
          height="28"
          rx="14"
          fill="#FFFFFF"
        />
        <circle cx="320" cy="78" r="4" fill="#8E62D4" />
        <text
          x="388"
          y="81.5"
          textAnchor="middle"
          fill="#20221D"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Lesson 05 · Dip Flagged
        </text>
      </g>

      {/* X-Axis Lesson Checkpoints */}
      {["L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8"].map((lbl, i) => (
        <text
          key={lbl}
          x={58 + i * 81}
          y="211"
          textAnchor="middle"
          fill={i === 4 ? "#D7FF69" : "#FFFFFF"}
          fillOpacity={i === 4 ? "1" : "0.45"}
          fontSize="9.5"
          fontWeight={i === 4 ? "700" : "500"}
          fontFamily="var(--font-sans), sans-serif"
        >
          {lbl}
        </text>
      ))}

      {/* Bottom-Left: 6x3 Topic Mastery Heatmap */}
      <rect
        x="24"
        y="244"
        width="368"
        height="162"
        rx="18"
        fill="#FAFBF6"
        stroke="#E4E7DE"
        strokeWidth="1.25"
      />
      <text
        x="42"
        y="269"
        fill="#20221D"
        fontSize="12.5"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Topic Mastery Heatmap
      </text>
      {/* Legend Swatches */}
      <text
        x="276"
        y="268"
        fill="#74776D"
        fontSize="8.5"
        fontFamily="var(--font-sans), sans-serif"
      >
        Low
      </text>
      {heatColors.map((hex, i) => (
        <rect
          key={hex}
          x={300 + i * 13}
          y="260"
          width="9"
          height="9"
          rx="2.5"
          fill={hex}
        />
      ))}
      <text
        x="355"
        y="268"
        fill="#20221D"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="var(--font-sans), sans-serif"
      >
        High
      </text>

      {heatmap.map((row, rIdx) => (
        <g key={rowLabels[rIdx]}>
          <text
            x="42"
            y={308 + rIdx * 34}
            fill="#74776D"
            fontSize="9.5"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            {rowLabels[rIdx]}
          </text>
          {row.map((level, cIdx) => (
            <rect
              key={`${rIdx}-${cIdx}`}
              x={88 + cIdx * 48}
              y={290 + rIdx * 34}
              width="40"
              height="24"
              rx="7"
              fill={heatColors[level]}
              className="ps-heat-tile"
            />
          ))}
        </g>
      ))}

      {/* Bottom-Right: Mentor Intervention + Scheduled Reports */}
      <rect
        x="410"
        y="244"
        width="246"
        height="78"
        rx="18"
        fill="#E8F7C8"
        stroke="#CFE89B"
        strokeWidth="1.25"
      />
      <circle cx="434" cy="272" r="10" fill="#20221D" />
      <text
        x="434"
        y="276"
        textAnchor="middle"
        fill="#D7FF69"
        fontSize="11"
        fontWeight="700"
        fontFamily="var(--font-heading), sans-serif"
      >
        !
      </text>
      <text
        x="454"
        y="270"
        fill="#20221D"
        fontSize="12"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Mentor Intervention Ready
      </text>
      <text
        x="454"
        y="287"
        fill="#20221D"
        fillOpacity="0.72"
        fontSize="9.5"
        fontFamily="var(--font-sans), sans-serif"
      >
        At-risk learners surfaced before drop-off
      </text>
      <rect x="454" y="296" width="96" height="16" rx="8" fill="#FFFFFF" />
      <text
        x="502"
        y="307"
        textAnchor="middle"
        fill="#20221D"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="var(--font-sans), sans-serif"
      >
        Auto-Digest Sent
      </text>

      {/* Bottom-Right Lower: Export & Warehouse Sync */}
      <rect
        x="410"
        y="334"
        width="246"
        height="72"
        rx="18"
        fill="#FFFFFF"
        stroke="#E4E7DE"
        strokeWidth="1.25"
      />
      <text
        x="428"
        y="358"
        fill="#20221D"
        fontSize="12"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Scheduled Exports
      </text>
      <text
        x="638"
        y="358"
        textAnchor="end"
        fill="#74776D"
        fontSize="9"
        fontFamily="var(--font-sans), sans-serif"
      >
        Mon · 08:00
      </text>
      {["CSV", "PDF Dossier", "BI Sync"].map((fmt, idx) => (
        <g key={fmt}>
          <rect
            x={428 + idx * 71}
            y="372"
            width={idx === 1 ? 66 : 62}
            height="22"
            rx="11"
            fill={idx === 2 ? "#D7FF69" : "#FAFBF6"}
            stroke={idx === 2 ? "#C7F052" : "#E4E7DE"}
          />
          <text
            x={428 + idx * 71 + (idx === 1 ? 33 : 31)}
            y="386"
            textAnchor="middle"
            fill="#20221D"
            fontSize="9"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            {fmt}
          </text>
        </g>
      ))}
    </svg>
  );
}
