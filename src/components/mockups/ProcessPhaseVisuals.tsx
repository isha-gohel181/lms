"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "cn";

gsap.registerPlugin(useGSAP);

interface ProcessPhaseVisualProps {
  phaseNumber: string;
  isActive: boolean;
}

export function ProcessPhaseVisual({
  phaseNumber,
  isActive,
}: ProcessPhaseVisualProps) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const root = wrapRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const flows = root.querySelectorAll<SVGElement>(".ppv-flow");
        if (flows.length > 0 && isActive) {
          gsap.to(flows, {
            strokeDashoffset: -30,
            duration: 2.2,
            repeat: -1,
            ease: "none",
          });
        }

        const pulses = root.querySelectorAll<SVGElement>(".ppv-pulse");
        if (pulses.length > 0 && isActive) {
          gsap.fromTo(
            pulses,
            { scale: 0.9, opacity: 0.72, transformOrigin: "50% 50%" },
            {
              scale: 1.5,
              opacity: 0,
              duration: 1.9,
              stagger: 0.35,
              repeat: -1,
              ease: "power1.out",
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [isActive, phaseNumber], revertOnUpdate: true }
  );

  return (
    <div
      ref={wrapRef}
      className={cn(
        "overflow-hidden rounded-[18px] border p-3.5 transition-opacity duration-300 sm:rounded-[20px] sm:p-4",
        phaseNumber === "05"
          ? "border-white/12 bg-[#21251D]"
          : "border-ink/10 bg-surface",
        isActive ? "opacity-100" : "opacity-85"
      )}
    >
      {phaseNumber === "01" && <DiscoveryVisual />}
      {phaseNumber === "02" && <ArchitectureUiVisual />}
      {phaseNumber === "03" && <DevelopmentIntegrationsVisual />}
      {phaseNumber === "04" && <TestingQaVisual />}
      {phaseNumber === "05" && <LaunchSupportVisual />}
    </div>
  );
}

/* ============================================================================
   01 · DISCOVERY & STRATEGY — Strategy Board & Stakeholder Workflow Diagram
   ============================================================================ */
function DiscoveryVisual() {
  const stakeholders = [
    { x: 14, y: 34, label: "Students", note: "Study flow" },
    { x: 138, y: 34, label: "Instructors", note: "Teaching" },
    { x: 262, y: 34, label: "Coordinators", note: "Operations" },
    { x: 386, y: 34, label: "Executives", note: "Goals" },
  ];

  return (
    <svg
      viewBox="0 0 506 168"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Strategy board mapping Students, Instructors, Coordinators, and Executives into an actionable LMS blueprint"
      className="h-auto w-full select-none"
    >
      {/* Top Board Bar */}
      <text
        x="14"
        y="18"
        fill="#52564D"
        fontSize="9"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="var(--font-sans), sans-serif"
      >
        STRATEGY BOARD · STAKEHOLDER MAP
      </text>
      <circle cx="484" cy="14" r="4" fill="#D7FF69" stroke="#20221D" strokeWidth="1" />

      {/* Connecting Lines to Central Audit & Blueprint */}
      <path
        d="M68 78 V96 H253 V110 M192 78 V96 M316 78 V96 M440 78 V96 H253"
        stroke="#20221D"
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ppv-flow"
      />

      {/* 4 Stakeholder Cards */}
      {stakeholders.map((item, idx) => (
        <g key={item.label}>
          <rect
            x={item.x}
            y={item.y}
            width="106"
            height="44"
            rx="11"
            fill={idx === 0 || idx === 3 ? "#E8F7C8" : "#FAFBF6"}
            stroke="#CFE0AA"
            strokeWidth="1.15"
          />
          <circle cx={item.x + 16} cy={item.y + 17} r="4.5" fill="#20221D" />
          <text
            x={item.x + 28}
            y={item.y + 20.5}
            fill="#20221D"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-heading), sans-serif"
          >
            {item.label}
          </text>
          <text
            x={item.x + 12}
            y={item.y + 35.5}
            fill="#52564D"
            fontSize="8.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {item.note}
          </text>
        </g>
      ))}

      {/* Converged Blueprint Output Strip */}
      <rect x="14" y="110" width="478" height="46" rx="14" fill="#181A16" />
      <circle cx="38" cy="133" r="10" fill="#D7FF69" fillOpacity="0.32" className="ppv-pulse" />
      <circle cx="38" cy="133" r="6" fill="#D7FF69" />
      <text
        x="56"
        y="129.5"
        fill="#FFFFFF"
        fontSize="10.5"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Actionable Blueprint Ready
      </text>
      <text
        x="56"
        y="143.5"
        fill="rgba(255,255,255,0.68)"
        fontSize="8.5"
        fontFamily="var(--font-sans), sans-serif"
      >
        Legacy tools audited · Monetization &amp; integrations scoped
      </text>
      <rect x="380" y="122" width="98" height="22" rx="11" fill="#D7FF69" />
      <text
        x="429"
        y="136.5"
        textAnchor="middle"
        fill="#181A16"
        fontSize="8.8"
        fontWeight="700"
        fontFamily="var(--font-sans), sans-serif"
      >
        Phased Roadmap
      </text>
    </svg>
  );
}

/* ============================================================================
   02 · PRODUCT ARCHITECTURE & UI/UX — Wireframe Layout, Tokens & RBAC Schema
   ============================================================================ */
function ArchitectureUiVisual() {
  return (
    <svg
      viewBox="0 0 506 168"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Minimal wireframe layout next to custom design system tokens and database RBAC schema"
      className="h-auto w-full select-none"
    >
      <text
        x="14"
        y="18"
        fill="#52564D"
        fontSize="9"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="var(--font-sans), sans-serif"
      >
        INTERFACE WIREFRAME &amp; SYSTEM BLUEPRINT
      </text>

      {/* Left Mini Wireframe Frame */}
      <rect x="14" y="30" width="234" height="126" rx="14" fill="#FAFBF6" stroke="#D8BFF7" strokeWidth="1.3" />
      {/* Mini Top Nav */}
      <circle cx="28" cy="44" r="3" fill="#20221D" fillOpacity="0.2" />
      <circle cx="38" cy="44" r="3" fill="#20221D" fillOpacity="0.2" />
      <rect x="52" y="40.5" width="96" height="7" rx="3.5" fill="#E5D2FA" />
      <rect x="198" y="39.5" width="38" height="9" rx="4.5" fill="#20221D" />
      <line x1="14" y1="56" x2="248" y2="56" stroke="#E5D2FA" />
      {/* Sidebar + Main Wireframe Columns */}
      <rect x="24" y="66" width="52" height="78" rx="8" fill="#EFE3FD" />
      <rect x="31" y="76" width="38" height="5" rx="2.5" fill="#20221D" fillOpacity="0.45" />
      <rect x="31" y="88" width="32" height="5" rx="2.5" fill="#20221D" fillOpacity="0.2" />
      <rect x="31" y="100" width="36" height="5" rx="2.5" fill="#20221D" fillOpacity="0.2" />

      <rect x="86" y="66" width="150" height="38" rx="9" fill="#FFFFFF" stroke="#E0D2F2" />
      <rect x="96" y="77" width="84" height="6" rx="3" fill="#20221D" fillOpacity="0.72" />
      <rect x="96" y="89" width="118" height="5" rx="2.5" fill="#20221D" fillOpacity="0.18" />

      <rect x="86" y="112" width="71" height="32" rx="8" fill="#E8F7C8" />
      <rect x="165" y="112" width="71" height="32" rx="8" fill="#DCF4F7" />

      {/* Dashed Bridge to Schema & Tokens */}
      <path
        d="M248 93 H274"
        stroke="#7D52C4"
        strokeWidth="1.6"
        strokeDasharray="4 4"
        className="ppv-flow"
      />

      {/* Right Top: Custom Design Tokens */}
      <rect x="274" y="30" width="218" height="56" rx="14" fill="#EFE3FD" stroke="#D8BFF7" strokeWidth="1.2" />
      <text x="288" y="48" fill="#20221D" fontSize="9.5" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
        Design System Tokens
      </text>
      {["#181A16", "#D7FF69", "#E5D2FA", "#DCF4F7", "#FFFFFF"].map((hex, i) => (
        <rect
          key={hex}
          x={288 + i * 28}
          y="58"
          width="20"
          height="16"
          rx="5"
          fill={hex}
          stroke="#20221D"
          strokeOpacity="0.16"
        />
      ))}
      <text x="478" y="70" textAnchor="end" fill="#52564D" fontSize="8.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        UI Kit
      </text>

      {/* Right Bottom: Database & RBAC Schema */}
      <rect x="274" y="96" width="218" height="60" rx="14" fill="#181A16" />
      <text x="288" y="114" fill="#E5D2FA" fontSize="8.5" fontWeight="700" letterSpacing="0.9" fontFamily="var(--font-sans), sans-serif">
        SCHEMA &amp; API CONTRACTS
      </text>
      {[
        { x: 288, label: "users" },
        { x: 344, label: "courses" },
        { x: 414, label: "rbac_roles" },
      ].map((tbl) => (
        <g key={tbl.label}>
          <rect
            x={tbl.x}
            y="124"
            width={tbl.label === "rbac_roles" ? 66 : tbl.label === "courses" ? 62 : 48}
            height="20"
            rx="6"
            fill="#272B23"
            stroke="rgba(229,210,250,0.35)"
          />
          <text
            x={tbl.x + (tbl.label === "rbac_roles" ? 33 : tbl.label === "courses" ? 31 : 24)}
            y="137.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.5"
            fontFamily="var(--font-sans), sans-serif"
          >
            {tbl.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ============================================================================
   03 · DEVELOPMENT & INTEGRATIONS — Code Structure & Connected Services
   ============================================================================ */
function DevelopmentIntegrationsVisual() {
  const integrations = [
    { y: 32, label: "Live Classes", tag: "SDK" },
    { y: 66, label: "Payments", tag: "Webhooks" },
    { y: 100, label: "SSO Login", tag: "Auth" },
    { y: 134, label: "Moodle / SIS", tag: "Sync" },
  ];

  return (
    <svg
      viewBox="0 0 506 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Modular LMS code architecture connected to Live Classes, Payments, SSO, and Moodle or SIS services"
      className="h-auto w-full select-none"
    >
      <text
        x="14"
        y="18"
        fill="#52564D"
        fontSize="9"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="var(--font-sans), sans-serif"
      >
        MODULAR CODE &amp; CONNECTED SERVICES
      </text>

      {/* Left Code Structure Card */}
      <rect x="14" y="30" width="218" height="130" rx="14" fill="#181A16" />
      <text x="28" y="50" fill="#9EE8F0" fontSize="9" fontWeight="700" letterSpacing="0.8" fontFamily="var(--font-sans), sans-serif">
        /src/lms-core
      </text>
      {[
        { y: 71, line: "├── frontend/   Next.js UI", dot: "#D7FF69" },
        { y: 92, line: "├── services/   API & Auth", dot: "#9EE8F0" },
        { y: 113, line: "├── video/      HLS Stream", dot: "#E5D2FA" },
        { y: 134, line: "└── exams/      Timed Engine", dot: "#D7FF69" },
      ].map((row) => (
        <g key={row.line}>
          <circle cx="30" cy={row.y - 3} r="2.6" fill={row.dot} />
          <text
            x="38"
            y={row.y}
            fill="#FFFFFF"
            fillOpacity="0.86"
            fontSize="9.2"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {row.line}
          </text>
        </g>
      ))}
      <rect x="28" y="143" width="102" height="11" rx="5.5" fill="rgba(158,232,240,0.16)" />
      <text x="79" y="151.5" textAnchor="middle" fill="#9EE8F0" fontSize="7.3" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        2-Week Staging Sprints
      </text>

      {/* Animated Integration Spokes */}
      {[45, 79, 113, 147].map((endY) => (
        <path
          key={endY}
          d={`M232 95 C262 95, 266 ${endY}, 296 ${endY}`}
          stroke="#2E8696"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className="ppv-flow"
        />
      ))}

      {/* Central Connector Dot */}
      <circle cx="232" cy="95" r="9" fill="#9EE8F0" fillOpacity="0.35" className="ppv-pulse" />
      <circle cx="232" cy="95" r="4.5" fill="#9EE8F0" stroke="#181A16" strokeWidth="1.6" />

      {/* Right Connected Services Stack */}
      {integrations.map((svc) => (
        <g key={svc.label}>
          <rect
            x="296"
            y={svc.y}
            width="196"
            height="26"
            rx="10"
            fill="#DCF4F7"
            stroke="#B5E3E9"
            strokeWidth="1.15"
          />
          <circle cx="311" cy={svc.y + 13} r="3.5" fill="#20221D" />
          <text
            x="322"
            y={svc.y + 16.5}
            fill="#20221D"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-heading), sans-serif"
          >
            {svc.label}
          </text>
          <rect x="424" y={svc.y + 5} width="58" height="16" rx="8" fill="#FFFFFF" />
          <text
            x="453"
            y={svc.y + 15.8}
            textAnchor="middle"
            fill="#20221D"
            fontSize="8"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            {svc.tag}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ============================================================================
   04 · TESTING & QUALITY ASSURANCE — QA Dashboard & Checklist Matrix
   ============================================================================ */
function TestingQaVisual() {
  const checks = [
    { y: 34, label: "Functional & Flow QA", state: "Verified" },
    { y: 65, label: "Cross-Browser & Mobile", state: "Verified" },
    { y: 96, label: "Role & Permission Audit", state: "Verified" },
    { y: 127, label: "Accessibility & Traffic Check", state: "Verified" },
  ];

  return (
    <svg
      viewBox="0 0 506 168"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Testing and quality assurance matrix verifying functional QA, cross-browser checks, permissions, and traffic readiness"
      className="h-auto w-full select-none"
    >
      <text
        x="14"
        y="18"
        fill="#52564D"
        fontSize="9"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="var(--font-sans), sans-serif"
      >
        QA VERIFICATION MATRIX &amp; SIGN-OFF
      </text>

      {/* Left Verification Checklist Rows */}
      {checks.map((row) => (
        <g key={row.label}>
          <rect
            x="14"
            y={row.y}
            width="302"
            height="25"
            rx="9"
            fill="#FEF1DC"
            stroke="#F4D5A3"
            strokeWidth="1.1"
          />
          <circle cx="29" cy={row.y + 12.5} r="6.5" fill="#20221D" />
          <path
            d={`M26.2 ${row.y + 12.5} L28.2 ${row.y + 14.5} L31.8 ${row.y + 10.6}`}
            stroke="#D7FF69"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="43"
            y={row.y + 16}
            fill="#20221D"
            fontSize="9.8"
            fontWeight="600"
            fontFamily="var(--font-heading), sans-serif"
          >
            {row.label}
          </text>
          <text
            x="306"
            y={row.y + 15.8}
            textAnchor="end"
            fill="#3B6608"
            fontSize="8.3"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            {row.state}
          </text>
        </g>
      ))}

      {/* Right Launch Readiness Card */}
      <rect x="332" y="34" width="160" height="118" rx="16" fill="#181A16" />
      <text
        x="412"
        y="55"
        textAnchor="middle"
        fill="#FFD9A0"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1"
        fontFamily="var(--font-sans), sans-serif"
      >
        RELEASE GATE
      </text>

      {/* Readiness Arc */}
      <circle cx="412" cy="94" r="24" stroke="#30352B" strokeWidth="6" />
      <circle
        cx="412"
        cy="94"
        r="24"
        stroke="#D7FF69"
        strokeWidth="6"
        strokeDasharray="138 14"
        strokeLinecap="round"
        transform="rotate(-90 412 94)"
      />
      <path
        d="M405 94 L410 99 L420 89"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="412"
        y="136"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9.5"
        fontWeight="600"
        fontFamily="var(--font-heading), sans-serif"
      >
        Migration Dry-Run OK
      </text>
    </svg>
  );
}

/* ============================================================================
   05 · LAUNCH & CONTINUOUS SUPPORT — Deployment & Observability Console
   ============================================================================ */
function LaunchSupportVisual() {
  return (
    <svg
      viewBox="0 0 506 168"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Production deployment status, live monitoring curve, admin handover, and continuous sprint support console"
      className="h-auto w-full select-none"
    >
      <defs>
        <linearGradient id="ppv-lime-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7FF69" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#D7FF69" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Header Row */}
      <circle cx="19" cy="14" r="7" fill="#D7FF69" fillOpacity="0.32" className="ppv-pulse" />
      <circle cx="19" cy="14" r="4" fill="#D7FF69" />
      <text
        x="32"
        y="17.5"
        fill="#D7FF69"
        fontSize="9"
        fontWeight="700"
        letterSpacing="1.1"
        fontFamily="var(--font-sans), sans-serif"
      >
        PRODUCTION ROLLOUT · OBSERVABILITY LIVE
      </text>

      {/* Left Monitoring Curve Card */}
      <rect
        x="14"
        y="30"
        width="302"
        height="124"
        rx="14"
        fill="#181A16"
        stroke="rgba(255,255,255,0.1)"
      />
      <text x="28" y="50" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="var(--font-heading), sans-serif">
        Cohort Health &amp; Monitoring
      </text>
      <text x="302" y="50" textAnchor="end" fill="#D7FF69" fontSize="8.8" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Steady
      </text>
      {[76, 102, 128].map((y) => (
        <line key={y} x1="28" y1={y} x2="302" y2={y} stroke="#FFFFFF" strokeOpacity="0.07" strokeDasharray="3 4" />
      ))}
      <path
        d="M28 118 C74 114, 108 92, 152 94 C196 96, 226 76, 268 74 L302 70 V138 H28 Z"
        fill="url(#ppv-lime-glow)"
      />
      <path
        d="M28 118 C74 114, 108 92, 152 94 C196 96, 226 76, 268 74 L302 70"
        stroke="#D7FF69"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="302" cy="70" r="4.5" fill="#D7FF69" stroke="#181A16" strokeWidth="1.8" />

      {/* Right Support & Handover Pillars */}
      {[
        { y: 30, title: "Cloud Deploy", sub: "Live rollout complete", accent: "#D7FF69" },
        { y: 74, title: "Team Handover", sub: "Admin & faculty guides", accent: "#E5D2FA" },
        { y: 118, title: "Ongoing Sprints", sub: "Long-term evolution", accent: "#9EE8F0" },
      ].map((item) => (
        <g key={item.title}>
          <rect
            x="332"
            y={item.y}
            width="160"
            height="36"
            rx="11"
            fill="#181A16"
            stroke="rgba(255,255,255,0.12)"
          />
          <circle cx="348" cy={item.y + 18} r="4.5" fill={item.accent} />
          <text
            x="360"
            y={item.y + 15.5}
            fill="#FFFFFF"
            fontSize="9.8"
            fontWeight="600"
            fontFamily="var(--font-heading), sans-serif"
          >
            {item.title}
          </text>
          <text
            x="360"
            y={item.y + 27.5}
            fill="rgba(255,255,255,0.65)"
            fontSize="8"
            fontFamily="var(--font-sans), sans-serif"
          >
            {item.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}
