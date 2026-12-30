"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import type { IndustryItem } from "@/data/industries";

gsap.registerPlugin(useGSAP);

interface SectorStoryVisualProps {
  sector: IndustryItem["visualType"];
  tone?: "light" | "dark";
  accentColor: string;
}

const BEFORE_FRICTION: Record<
  IndustryItem["visualType"],
  [string, string, string]
> = {
  coaching: ["WhatsApp links", "Unprotected videos", "Manual fee sheets"],
  universities: ["5 separate logins", "Paper attendance", "Scattered notices"],
  academies: ["Rising monthly fees", "Rented branding", "Manual follow-ups"],
  corporate: ["Messy Excel sheets", "Missed renewals", "No audit trail"],
  startups: ["Rigid templates", "Slow rebuilds", "No tenant portals"],
  professional: ["Manual credit logs", "Unverified PDFs", "Bulk seat chaos"],
};

const AFTER_LABEL: Record<IndustryItem["visualType"], string> = {
  coaching: "ONE UNIFIED BATCH HUB",
  universities: "ONE SYNCED DIGITAL CAMPUS",
  academies: "YOUR OWN BRANDED ACADEMY",
  corporate: "AUTOMATED TEAM READINESS",
  startups: "MULTI-BRAND SAAS ENGINE",
  professional: "TRUSTED CREDENTIAL AUTHORITY",
};

export function SectorStoryVisual({
  sector,
  tone = "light",
  accentColor,
}: SectorStoryVisualProps) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const isDark = tone === "dark";

  const ink = isDark ? "#FFFFFF" : "#20221D";
  const muted = isDark ? "rgba(255,255,255,0.68)" : "#5A6054";
  const cardBg = isDark ? "#232720" : "#FFFFFF";
  const cardStroke = isDark ? "rgba(255,255,255,0.14)" : "rgba(32,34,29,0.1)";
  const pillBg = isDark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.72)";
  const pillStroke = isDark ? "rgba(255,255,255,0.15)" : "rgba(32,34,29,0.14)";
  const flowColor = isDark ? accentColor : "#20221D";

  useGSAP(
    () => {
      const root = wrapRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const flows = root.querySelectorAll<SVGElement>(".ssv-flow");
        if (flows.length > 0) {
          gsap.to(flows, {
            strokeDashoffset: -32,
            duration: 2.2,
            repeat: -1,
            ease: "none",
          });
        }

        const pulses = root.querySelectorAll<SVGElement>(".ssv-pulse");
        if (pulses.length > 0) {
          gsap.fromTo(
            pulses,
            { scale: 0.9, opacity: 0.7, transformOrigin: "50% 50%" },
            {
              scale: 1.45,
              opacity: 0,
              duration: 2.1,
              stagger: 0.4,
              repeat: -1,
              ease: "power1.out",
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [sector], revertOnUpdate: true }
  );

  const frictions = BEFORE_FRICTION[sector];

  return (
    <div ref={wrapRef} className="w-full">
      <svg
        viewBox="0 0 560 184"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Visual transformation story showing everyday friction replaced by ${AFTER_LABEL[sector].toLowerCase()}`}
        className="h-auto w-full select-none"
      >
        {/* LEFT COLUMN — BEFORE (3 Gently Tilted Scattered Friction Pills) */}
        <text
          x="6"
          y="16"
          fill={muted}
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.2"
          fontFamily="var(--font-sans), sans-serif"
        >
          BEFORE · FRICTION
        </text>

        {/* Pill 1 */}
        <g transform="translate(8, 30) rotate(-3)">
          <rect
            width="148"
            height="34"
            rx="17"
            fill={pillBg}
            stroke={pillStroke}
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <circle cx="18" cy="17" r="4" fill={isDark ? "#F08B7D" : "#C95E4F"} />
          <text
            x="30"
            y="20.5"
            fill={muted}
            fontSize="10.5"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            {frictions[0]}
          </text>
        </g>

        {/* Pill 2 */}
        <g transform="translate(18, 76) rotate(2.4)">
          <rect
            width="148"
            height="34"
            rx="17"
            fill={pillBg}
            stroke={pillStroke}
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <circle cx="18" cy="17" r="4" fill={isDark ? "#F08B7D" : "#C95E4F"} />
          <text
            x="30"
            y="20.5"
            fill={muted}
            fontSize="10.5"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            {frictions[1]}
          </text>
        </g>

        {/* Pill 3 */}
        <g transform="translate(6, 126) rotate(-1.8)">
          <rect
            width="148"
            height="34"
            rx="17"
            fill={pillBg}
            stroke={pillStroke}
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <circle cx="18" cy="17" r="4" fill={isDark ? "#F08B7D" : "#C95E4F"} />
          <text
            x="30"
            y="20.5"
            fill={muted}
            fontSize="10.5"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            {frictions[2]}
          </text>
        </g>

        {/* CENTER BRIDGE — Converging Animated Flow Funnel */}
        <path
          d="M160 44 C192 44, 198 94, 232 94"
          stroke={flowColor}
          strokeOpacity="0.4"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          className="ssv-flow"
        />
        <path
          d="M168 94 H232"
          stroke={flowColor}
          strokeOpacity="0.7"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          className="ssv-flow"
        />
        <path
          d="M158 142 C192 142, 198 94, 232 94"
          stroke={flowColor}
          strokeOpacity="0.4"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          className="ssv-flow"
        />

        {/* Bridge Transformation Node */}
        <circle
          cx="236"
          cy="94"
          r="19"
          fill={accentColor}
          fillOpacity="0.35"
          className="ssv-pulse"
        />
        <circle
          cx="236"
          cy="94"
          r="15"
          fill={isDark ? accentColor : "#20221D"}
        />
        <path
          d="M231 94 H241 M237.5 90 L241.5 94 L237.5 98"
          stroke={isDark ? "#181A16" : accentColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* RIGHT ZONE — AFTER (Bespoke Conceptual Architecture Panel) */}
        <text
          x="266"
          y="16"
          fill={isDark ? accentColor : "#20221D"}
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.2"
          fontFamily="var(--font-sans), sans-serif"
        >
          AFTER · {AFTER_LABEL[sector]}
        </text>

        <rect
          x="266"
          y="26"
          width="288"
          height="146"
          rx="20"
          fill={cardBg}
          stroke={cardStroke}
          strokeWidth="1.4"
        />

        {/* Sector-Specific Conceptual Diagrams */}
        {sector === "coaching" && (
          <g>
            {/* Dark Live Batch Bar */}
            <rect x="282" y="42" width="256" height="44" rx="13" fill="#181A16" />
            <circle cx="301" cy="64" r="7" fill="#D7FF69" fillOpacity="0.35" className="ssv-pulse" />
            <circle cx="301" cy="64" r="4" fill="#D7FF69" />
            <text x="315" y="61" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
              Live Batch · 42 Joined
            </text>
            <text x="315" y="75" fill="#D7FF69" fontSize="8.5" fontWeight="500" fontFamily="var(--font-sans), sans-serif">
              One-click join · Auto recorded
            </text>
            <rect x="466" y="53" width="58" height="22" rx="11" fill="#D7FF69" />
            <text x="495" y="67.5" textAnchor="middle" fill="#181A16" fontSize="9" fontWeight="700" fontFamily="var(--font-sans), sans-serif">
              Safe HD
            </text>

            {/* Bottom Two Linked Conceptual Modules */}
            <rect x="282" y="98" width="122" height="58" rx="13" fill="#F4F8E9" stroke="#DCE8BE" />
            <circle cx="305" cy="127" r="14" stroke="#DCE8BE" strokeWidth="3.5" />
            <circle cx="305" cy="127" r="14" stroke="#20221D" strokeWidth="3.5" strokeDasharray="64 26" strokeLinecap="round" transform="rotate(-90 305 127)" />
            <text x="305" y="130.5" textAnchor="middle" fill="#20221D" fontSize="8.5" fontWeight="700" fontFamily="var(--font-heading), sans-serif">
              92%
            </text>
            <text x="328" y="122" fill="#20221D" fontSize="10" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
              Mock Test
            </text>
            <text x="328" y="136" fill="#5A6054" fontSize="8.5" fontFamily="var(--font-sans), sans-serif">
              Instant Rank
            </text>

            <rect x="414" y="98" width="124" height="58" rx="13" fill="#FAFBF6" stroke="#E4E7DE" />
            <circle cx="436" cy="127" r="12" fill="#D7FF69" />
            <path d="M431.5 127 L434.5 130 L441 123.5" stroke="#20221D" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x="456" y="122" fill="#20221D" fontSize="10" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
              Auto Fees
            </text>
            <text x="456" y="136" fill="#5A6054" fontSize="8.5" fontFamily="var(--font-sans), sans-serif">
              Paid · Receipt
            </text>
          </g>
        )}

        {sector === "universities" && (
          <g>
            {/* Triangle Connectors Syncing Students, Teachers & Parents Around 1 Campus Core */}
            <path
              d="M410 56 L328 136 L492 136 Z"
              stroke="#9D76D6"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              className="ssv-flow"
            />
            {/* Central Hub */}
            <circle cx="410" cy="106" r="24" fill="#EFE3FD" className="ssv-pulse" />
            <circle cx="410" cy="106" r="20" fill="#20221D" />
            <text x="410" y="104" textAnchor="middle" fill="#E5D2FA" fontSize="8.5" fontWeight="700" fontFamily="var(--font-heading), sans-serif">
              1 LOGIN
            </text>
            <text x="410" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontFamily="var(--font-sans), sans-serif">
              Campus
            </text>

            {/* 3 Role Nodes */}
            <rect x="358" y="38" width="104" height="28" rx="14" fill="#EFE3FD" stroke="#D5B9F5" />
            <text x="410" y="55.5" textAnchor="middle" fill="#20221D" fontSize="10" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
              Teachers
            </text>

            <rect x="282" y="124" width="96" height="30" rx="15" fill="#F6F0FD" stroke="#DFCCF7" />
            <text x="330" y="142.5" textAnchor="middle" fill="#20221D" fontSize="10" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
              Students
            </text>

            <rect x="442" y="124" width="96" height="30" rx="15" fill="#F6F0FD" stroke="#DFCCF7" />
            <text x="490" y="142.5" textAnchor="middle" fill="#20221D" fontSize="10" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
              Parents
            </text>
          </g>
        )}

        {sector === "academies" && (
          <g>
            {/* 3-Step Branded Journey Flow */}
            <path
              d="M322 96 H498"
              stroke="#318999"
              strokeWidth="2"
              strokeDasharray="5 4"
              className="ssv-flow"
            />
            {[
              { cx: 318, num: "01", title: "Your Site", sub: "$0 Fees", bg: "#DCF4F7" },
              { cx: 410, num: "02", title: "Drip Flow", sub: "Guided", bg: "#20221D", dark: true },
              { cx: 502, num: "03", title: "Graduate", sub: "Verified", bg: "#DCF4F7" },
            ].map((node) => (
              <g key={node.num}>
                <rect
                  x={node.cx - 38}
                  y="54"
                  width="76"
                  height="84"
                  rx="16"
                  fill={node.bg}
                  stroke={node.dark ? "#20221D" : "#B5E3E9"}
                />
                <text
                  x={node.cx}
                  y="78"
                  textAnchor="middle"
                  fill={node.dark ? "#9EE8F0" : "#318999"}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-heading), sans-serif"
                >
                  {node.num}
                </text>
                <text
                  x={node.cx}
                  y="102"
                  textAnchor="middle"
                  fill={node.dark ? "#FFFFFF" : "#20221D"}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-heading), sans-serif"
                >
                  {node.title}
                </text>
                <text
                  x={node.cx}
                  y="120"
                  textAnchor="middle"
                  fill={node.dark ? "rgba(255,255,255,0.72)" : "#4E5B5E"}
                  fontSize="8.5"
                  fontFamily="var(--font-sans), sans-serif"
                >
                  {node.sub}
                </text>
              </g>
            ))}
          </g>
        )}

        {sector === "corporate" && (
          <g>
            {/* Dark Theme Corporate HR -> Role Tracks -> Compliance Shield */}
            <rect x="282" y="72" width="76" height="52" rx="14" fill="#D7FF69" />
            <text x="320" y="96" textAnchor="middle" fill="#181A16" fontSize="10" fontWeight="700" fontFamily="var(--font-heading), sans-serif">
              HR Sync
            </text>
            <text x="320" y="111" textAnchor="middle" fill="#181A16" fillOpacity="0.78" fontSize="8.5" fontFamily="var(--font-sans), sans-serif">
              Auto-Assign
            </text>

            {/* Branching Paths */}
            <path
              d="M358 98 C382 98, 382 58, 404 58 M358 98 H404 M358 98 C382 98, 382 138, 404 138"
              stroke="#D7FF69"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              className="ssv-flow"
            />

            {[
              { y: 42, label: "New Hires", tag: "Ready" },
              { y: 82, label: "Managers", tag: "Synced" },
              { y: 122, label: "Audit Log", tag: "1-Click" },
            ].map((row) => (
              <g key={row.label}>
                <rect x="404" y={row.y} width="134" height="32" rx="11" fill="#181A16" stroke="rgba(255,255,255,0.14)" />
                <circle cx="420" cy={row.y + 16} r="6" fill="#D7FF69" />
                <path d={`M417 ${row.y + 16} L419.2 ${row.y + 18.2} L423.2 ${row.y + 13.8}`} stroke="#181A16" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <text x="434" y={row.y + 19.5} fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
                  {row.label}
                </text>
                <text x="528" y={row.y + 19.5} textAnchor="end" fill="#D7FF69" fontSize="8.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
                  {row.tag}
                </text>
              </g>
            ))}
          </g>
        )}

        {sector === "startups" && (
          <g>
            {/* Central SaaS Engine Radiating Into 3 Distinct Branded Client Portals */}
            <path
              d="M410 112 L322 72 M410 112 V68 M410 112 L498 72"
              stroke="#C98A2E"
              strokeWidth="1.7"
              strokeDasharray="4 4"
              className="ssv-flow"
            />
            {[
              { x: 282, label: "Client A", tint: "#E8F7C8" },
              { x: 372, label: "Client B", tint: "#EFE3FD" },
              { x: 462, label: "Client C", tint: "#DCF4F7" },
            ].map((tenant) => (
              <g key={tenant.label}>
                <rect x={tenant.x} y="40" width="76" height="44" rx="12" fill={tenant.tint} stroke="rgba(32,34,29,0.12)" />
                <circle cx={tenant.x + 15} cy="56" r="4" fill="#20221D" />
                <rect x={tenant.x + 24} y="53" width="38" height="6" rx="3" fill="#20221D" fillOpacity="0.22" />
                <text x={tenant.x + 38} y="74" textAnchor="middle" fill="#20221D" fontSize="9.5" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
                  {tenant.label}
                </text>
              </g>
            ))}

            {/* Central Core Base */}
            <rect x="330" y="112" width="160" height="44" rx="14" fill="#20221D" />
            <circle cx="352" cy="134" r="7" fill="#FFD9A0" fillOpacity="0.4" className="ssv-pulse" />
            <circle cx="352" cy="134" r="4" fill="#FFD9A0" />
            <text x="366" y="131" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
              1 Scalable Core
            </text>
            <text x="366" y="145" fill="#FFD9A0" fontSize="8.5" fontFamily="var(--font-sans), sans-serif">
              100% Client-Owned Code
            </text>
          </g>
        )}

        {sector === "professional" && (
          <g>
            {/* Credit-Hour Arc Feeding Into Verified Seal & Public Verify Stamp */}
            <path
              d="M376 100 H418"
              stroke="#247A58"
              strokeWidth="1.8"
              strokeDasharray="4 4"
              className="ssv-flow"
            />
            {/* Credit Progress Gauge */}
            <rect x="282" y="44" width="96" height="110" rx="16" fill="#EDFBF4" stroke="#B4E6D0" />
            <circle cx="330" cy="92" r="28" stroke="#CFEFE0" strokeWidth="6" />
            <circle cx="330" cy="92" r="28" stroke="#20221D" strokeWidth="6" strokeDasharray="152 24" strokeLinecap="round" transform="rotate(-90 330 92)" />
            <text x="330" y="96" textAnchor="middle" fill="#20221D" fontSize="12" fontWeight="700" fontFamily="var(--font-heading), sans-serif">
              24 CEU
            </text>
            <text x="330" y="138" textAnchor="middle" fill="#2F5948" fontSize="8.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              Credits Logged
            </text>

            {/* Verified Public Credential Card */}
            <rect x="418" y="44" width="120" height="110" rx="16" fill="#20221D" />
            <circle cx="478" cy="80" r="18" fill="#B8F2DC" fillOpacity="0.22" className="ssv-pulse" />
            <circle cx="478" cy="80" r="14" fill="#B8F2DC" />
            <path d="M472.5 80 L476 83.5 L484 75.5" stroke="#181A16" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            <text x="478" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
              Verified Seal
            </text>
            <rect x="438" y="124" width="80" height="18" rx="9" fill="rgba(255,255,255,0.1)" />
            <text x="478" y="136" textAnchor="middle" fill="#B8F2DC" fontSize="8" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
              PUBLIC ID · LIVE
            </text>
          </g>
        )}

        {/* Fallback text anchor color reference */}
        <title>{ink}</title>
      </svg>
    </div>
  );
}
