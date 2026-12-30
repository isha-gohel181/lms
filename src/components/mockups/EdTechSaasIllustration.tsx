"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function EdTechSaasIllustration() {
  const svgRef = React.useRef<SVGSVGElement | null>(null);

  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Continuous gentle sync pulses flowing from SaaS core to white-label portals
        gsap.to(".saas-sync-line", {
          strokeDashoffset: -36,
          duration: 2.4,
          repeat: -1,
          ease: "none",
        });

        // Subtle staggered float on satellite multi-tenant cards
        gsap.to(".saas-float-a", {
          y: -5,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".saas-float-b", {
          y: 5,
          duration: 3.9,
          delay: 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".saas-float-c", {
          y: -4.5,
          duration: 4.2,
          delay: 0.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Calm subscription growth bar rhythm
        gsap.fromTo(
          ".saas-chart-bar",
          { scaleY: 0.78, transformOrigin: "50% 100%" },
          {
            scaleY: 1,
            duration: 1.9,
            stagger: { each: 0.16, repeat: -1, yoyo: true },
            ease: "sine.inOut",
          }
        );

        // Soft cloud hub pulse halo
        gsap.fromTo(
          ".saas-pulse-ring",
          { scale: 0.92, opacity: 0.7, transformOrigin: "50% 50%" },
          {
            scale: 1.32,
            opacity: 0,
            duration: 2.4,
            repeat: -1,
            ease: "power1.out",
          }
        );

        // Subtle botanical leaf sway
        gsap.to(".saas-plant-leaves", {
          rotation: 2.4,
          transformOrigin: "50% 100%",
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      return () => mm.revert();
    },
    { scope: svgRef }
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 540 410"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Animated editorial illustration of a multi-tenant EdTech SaaS platform connecting a cloud core to branded web portals, mobile learning apps, and subscription billing"
      className="h-auto w-full select-none"
    >
      {/* Subtle Ambient Ground Wash & Studio Floor Line */}
      <ellipse cx="272" cy="366" rx="212" ry="13" fill="#F2F5EE" />
      <line
        x1="36"
        y1="366"
        x2="504"
        y2="366"
        stroke="#CFD8DC"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Soft Architectural Background Halo Behind Main Cloud Window */}
      <circle cx="268" cy="204" r="144" fill="#F7FAF1" />
      <circle cx="430" cy="112" r="54" fill="#F6F0FD" />
      <circle cx="456" cy="252" r="46" fill="#EEF8FA" />

      {/* Animated Dashed Sync Connectors (Core -> Billing, Lavender Portal, Cyan Mobile App) */}
      <path
        d="M158 118 C134 94, 122 80, 108 74"
        stroke="#90A4AE"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="saas-sync-line"
      />
      <path
        d="M366 116 C386 102, 396 90, 404 78"
        stroke="#90A4AE"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="saas-sync-line"
      />
      <path
        d="M390 226 C406 226, 412 226, 424 226"
        stroke="#90A4AE"
        strokeWidth="1.75"
        strokeDasharray="4 5"
        strokeLinecap="round"
        className="saas-sync-line"
      />

      {/* =====================================================================
          CENTRAL MULTI-TENANT SAAS PLATFORM WINDOW
         ===================================================================== */}
      <g>
        {/* Soft Architectural Window Offset Shadow */}
        <rect
          x="124"
          y="90"
          width="270"
          height="226"
          rx="14"
          fill="#E6EAE1"
        />

        {/* Main Browser Frame */}
        <rect
          x="118"
          y="84"
          width="270"
          height="226"
          rx="14"
          fill="#FFFFFF"
          stroke="#CFD8DC"
          strokeWidth="1.5"
        />

        {/* Dark Slate Top Bar */}
        <path
          d="M118 98C118 90.268 124.268 84 132 84H374C381.732 84 388 90.268 388 98V108H118V98Z"
          fill="#263238"
        />
        {/* Brand Accent Window Dots */}
        <circle cx="133" cy="96" r="3" fill="#D7FF69" />
        <circle cx="143" cy="96" r="3" fill="#E5D2FA" />
        <circle cx="153" cy="96" r="3" fill="#D6F0F3" />
        {/* Domain Address Bar Pill */}
        <rect x="190" y="91" width="122" height="10" rx="5" fill="#37474F" />
        <rect x="200" y="94.5" width="44" height="3" rx="1.5" fill="#B0BEC5" />
        <rect x="249" y="94.5" width="22" height="3" rx="1.5" fill="#D7FF69" />
        {/* Cloud Active Indicator Dot */}
        <rect x="352" y="92" width="24" height="8" rx="4" fill="#D7FF69" />

        {/* Signature Lime Left Sidebar (Matching Dashboard.gif) */}
        <path
          d="M118 108H146V310H132C124.268 310 118 303.732 118 296V108Z"
          fill="#D7FF69"
        />
        <rect x="125" y="120" width="14" height="14" rx="4" fill="#263238" />
        <circle cx="132" cy="127" r="2.6" fill="#D7FF69" />
        <rect x="126" y="146" width="12" height="3.2" rx="1.6" fill="#455A64" />
        <rect x="126" y="159" width="12" height="3.2" rx="1.6" fill="#455A64" opacity="0.6" />
        <rect x="126" y="172" width="12" height="3.2" rx="1.6" fill="#455A64" opacity="0.6" />
        <rect x="126" y="185" width="12" height="3.2" rx="1.6" fill="#455A64" opacity="0.6" />
        <circle cx="132" cy="292" r="5" fill="#263238" opacity="0.85" />

        {/* Top Inner Panel — Multi-Tenant Cloud Hub */}
        <rect
          x="156"
          y="118"
          width="222"
          height="68"
          rx="10"
          fill="#F6F8F3"
          stroke="#E4E8DE"
          strokeWidth="1"
        />

        {/* Central Cloud Core Glyph + Pulse Ring */}
        <circle
          cx="198"
          cy="152"
          r="21"
          fill="#D7FF69"
          opacity="0.45"
          className="saas-pulse-ring"
        />
        <circle cx="198" cy="152" r="18" fill="#263238" />
        {/* Crisp Cloud Silhouette Inside Hub */}
        <path
          d="M190.5 156.5H205.5C207.7 156.5 209.5 154.8 209.5 152.7C209.5 150.7 207.9 149.1 205.9 149C205.3 146.2 202.9 144.2 200 144.2C196.7 144.2 194 146.7 193.8 149.9C191.7 150.1 190 151.9 190 154C190 155.4 189.4 156.5 190.5 156.5Z"
          fill="#D7FF69"
        />

        {/* Branch Lines Inside Cloud Hub to 3 Tenant Nodes */}
        <path
          d="M216 152H248M248 152L264 134H284M248 152H284M248 152L264 170H284"
          stroke="#B0BEC5"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tenant Node Pills (Lime, Lavender, Cyan) */}
        <rect x="284" y="125" width="84" height="16" rx="8" fill="#FFFFFF" stroke="#DCE2D4" strokeWidth="1" />
        <circle cx="293" cy="133" r="4" fill="#D7FF69" stroke="#263238" strokeWidth="0.9" />
        <rect x="302" y="131.5" width="38" height="3" rx="1.5" fill="#455A64" />
        <circle cx="358" cy="133" r="3" fill="#568913" />

        <rect x="284" y="144" width="84" height="16" rx="8" fill="#FFFFFF" stroke="#DCE2D4" strokeWidth="1" />
        <circle cx="293" cy="152" r="4" fill="#E5D2FA" stroke="#263238" strokeWidth="0.9" />
        <rect x="302" y="150.5" width="44" height="3" rx="1.5" fill="#455A64" />
        <circle cx="358" cy="152" r="3" fill="#568913" />

        <rect x="284" y="163" width="84" height="16" rx="8" fill="#FFFFFF" stroke="#DCE2D4" strokeWidth="1" />
        <circle cx="293" cy="171" r="4" fill="#D6F0F3" stroke="#263238" strokeWidth="0.9" />
        <rect x="302" y="169.5" width="34" height="3" rx="1.5" fill="#455A64" />
        <circle cx="358" cy="171" r="3" fill="#568913" />

        {/* Bottom-Left Inner Card — Animated Subscription & Seat Growth */}
        <rect
          x="156"
          y="196"
          width="110"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#E4E8DE"
          strokeWidth="1"
        />
        <rect x="166" y="207" width="48" height="4" rx="2" fill="#455A64" />
        <rect x="166" y="215" width="28" height="3" rx="1.5" fill="#B0BEC5" />
        <rect x="234" y="206" width="22" height="10" rx="5" fill="#E8F7C8" />
        <rect x="239" y="209.5" width="12" height="3" rx="1.5" fill="#568913" />

        {/* Baseline */}
        <line x1="166" y1="286" x2="256" y2="286" stroke="#ECEFF1" strokeWidth="1.2" />
        {/* 6 Animated Bars */}
        <rect x="170" y="264" width="9" height="22" rx="3" fill="#CFD8DC" className="saas-chart-bar" />
        <rect x="184" y="256" width="9" height="30" rx="3" fill="#D7FF69" className="saas-chart-bar" />
        <rect x="198" y="250" width="9" height="36" rx="3" fill="#455A64" className="saas-chart-bar" />
        <rect x="212" y="242" width="9" height="44" rx="3" fill="#D7FF69" className="saas-chart-bar" />
        <rect x="226" y="236" width="9" height="50" rx="3" fill="#37474F" className="saas-chart-bar" />
        <rect x="240" y="226" width="9" height="60" rx="3" fill="#D7FF69" className="saas-chart-bar" />

        {/* Rising Growth Curve Overlay */}
        <path
          d="M174 254 C192 248, 210 238, 244 218"
          stroke="#263238"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="244" cy="218" r="3.2" fill="#263238" />

        {/* Bottom-Right Inner Card — White-Label Metering & Webhooks */}
        <rect
          x="276"
          y="196"
          width="102"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#E4E8DE"
          strokeWidth="1"
        />
        <rect x="286" y="207" width="54" height="4" rx="2" fill="#455A64" />
        <rect x="286" y="215" width="32" height="3" rx="1.5" fill="#B0BEC5" />

        {/* Donut Seat Usage Indicator */}
        <circle cx="310" cy="256" r="20" stroke="#ECEFF1" strokeWidth="7" />
        <circle
          cx="310"
          cy="256"
          r="20"
          stroke="#D7FF69"
          strokeWidth="7"
          strokeDasharray="86 40"
          strokeLinecap="round"
          transform="rotate(-90 310 256)"
        />
        <circle
          cx="310"
          cy="256"
          r="20"
          stroke="#263238"
          strokeWidth="7"
          strokeDasharray="24 102"
          strokeLinecap="round"
          transform="rotate(140 310 256)"
        />
        <rect x="339" y="244" width="28" height="4" rx="2" fill="#263238" />
        <rect x="339" y="253" width="22" height="3" rx="1.5" fill="#90A4AE" />
        <rect x="339" y="263" width="26" height="8" rx="4" fill="#E5D2FA" />
      </g>

      {/* =====================================================================
          FLOATING SATELLITE 01 (TOP-LEFT) — SUBSCRIPTION BILLING & API BADGE
         ===================================================================== */}
      <g className="saas-float-a">
        <rect x="32" y="28" width="122" height="54" rx="13" fill="#EAEFE3" />
        <rect
          x="28"
          y="24"
          width="122"
          height="54"
          rx="13"
          fill="#FFFFFF"
          stroke="#CFE89B"
          strokeWidth="1.5"
        />
        {/* Lime Billing Card Icon */}
        <rect x="40" y="36" width="32" height="30" rx="8" fill="#D7FF69" />
        <rect x="46" y="45" width="20" height="13" rx="2.5" fill="#263238" />
        <rect x="46" y="48.5" width="20" height="2.6" fill="#D7FF69" />
        <rect x="49" y="53.5" width="7" height="2" rx="1" fill="#FFFFFF" />
        {/* Status Lines */}
        <rect x="81" y="41" width="46" height="4.5" rx="2.25" fill="#263238" />
        <rect x="81" y="50" width="34" height="3.2" rx="1.6" fill="#90A4AE" />
        {/* Verified Live Check Pill */}
        <rect x="81" y="58" width="38" height="10" rx="5" fill="#E8F7C8" />
        <path
          d="M88 63L90.2 65.2L94.5 60.8"
          stroke="#568913"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="98" y="61.5" width="15" height="3" rx="1.5" fill="#568913" />
      </g>

      {/* =====================================================================
          FLOATING SATELLITE 02 (TOP-RIGHT) — WHITE-LABEL LAVENDER ACADEMY PORTAL
         ===================================================================== */}
      <g className="saas-float-b">
        <rect x="380" y="24" width="128" height="92" rx="14" fill="#ECE6F5" />
        <rect
          x="376"
          y="20"
          width="128"
          height="92"
          rx="14"
          fill="#FFFFFF"
          stroke="#D7C0F4"
          strokeWidth="1.5"
        />
        {/* Lavender Portal Top Header */}
        <path
          d="M376 34C376 26.268 382.268 20 390 20H490C497.732 20 504 26.268 504 34V40H376V34Z"
          fill="#E5D2FA"
        />
        <circle cx="389" cy="30" r="2.3" fill="#263238" />
        <circle cx="397" cy="30" r="2.3" fill="#FFFFFF" />
        <rect x="444" y="27.5" width="46" height="5" rx="2.5" fill="#FFFFFF" />

        {/* Graduation Cap Tenant Brand Badge */}
        <rect x="388" y="50" width="32" height="32" rx="8" fill="#F4ECFD" />
        <path
          d="M404 59L394 63.8L404 68.6L414 63.8L404 59Z"
          fill="#263238"
        />
        <path
          d="M398 66.2V71.2C398 72.5 400.7 73.6 404 73.6C407.3 73.6 410 72.5 410 71.2V66.2"
          stroke="#263238"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect x="428" y="53" width="54" height="4.5" rx="2.25" fill="#263238" />
        <rect x="428" y="62" width="40" height="3.2" rx="1.6" fill="#90A4AE" />
        <rect x="428" y="71" width="58" height="6" rx="3" fill="#ECEFF1" />
        <rect x="428" y="71" width="42" height="6" rx="3" fill="#C6A4F0" />

        {/* Mini Course Strip */}
        <rect x="388" y="90" width="48" height="12" rx="6" fill="#F6F8F3" />
        <rect x="442" y="90" width="50" height="12" rx="6" fill="#E8F7C8" />
      </g>

      {/* =====================================================================
          FLOATING SATELLITE 03 (MID-RIGHT) — BRANDED CYAN MOBILE LEARNER APP
         ===================================================================== */}
      <g className="saas-float-c">
        <rect x="424" y="158" width="84" height="146" rx="16" fill="#E0EEF1" />
        <rect
          x="420"
          y="154"
          width="84"
          height="146"
          rx="16"
          fill="#263238"
        />
        {/* Inner Phone Screen */}
        <rect x="426" y="162" width="72" height="130" rx="11" fill="#FFFFFF" />
        {/* Speaker Notch */}
        <rect x="451" y="165" width="22" height="3.5" rx="1.75" fill="#CFD8DC" />

        {/* Cyan Mobile Course Hero Card */}
        <rect x="432" y="175" width="60" height="42" rx="8" fill="#D6F0F3" />
        <circle cx="462" cy="196" r="10" fill="#263238" />
        <path d="M459.5 192L466.5 196L459.5 200V192Z" fill="#D7FF69" />

        {/* Mobile Course Progress Rows */}
        <rect x="432" y="225" width="42" height="4" rx="2" fill="#263238" />
        <rect x="432" y="233" width="60" height="5" rx="2.5" fill="#ECEFF1" />
        <rect x="432" y="233" width="44" height="5" rx="2.5" fill="#D7FF69" />

        <rect x="432" y="246" width="60" height="16" rx="6" fill="#F6F8F3" />
        <circle cx="441" cy="254" r="3.5" fill="#E5D2FA" />
        <rect x="449" y="252.5" width="32" height="3" rx="1.5" fill="#455A64" />

        <rect x="432" y="267" width="60" height="16" rx="6" fill="#F6F8F3" />
        <circle cx="441" cy="275" r="3.5" fill="#8DD0DB" />
        <rect x="449" y="273.5" width="28" height="3" rx="1.5" fill="#455A64" />
      </g>

      {/* =====================================================================
          LEFT FOREGROUND — FLAT EDITORIAL EDTECH ARCHITECT (STORYSET STYLE)
         ===================================================================== */}
      <g transform="translate(-12, 0)">
        {/* Subtle Character Ground Shadow */}
        <ellipse cx="86" cy="365" rx="34" ry="6" fill="#E5EAE0" />

        {/* Back Leg (Slate Trousers) */}
        <path
          d="M72 284L65 352H79L85 288Z"
          fill="#263238"
        />
        {/* Front Leg (Dark Slate Trousers) */}
        <path
          d="M86 284L97 352H112L101 284Z"
          fill="#37474F"
        />

        {/* Signature Lime Sneakers (Echoing Dashboard.gif) */}
        <path
          d="M64 351H82C84 351 86 355 86 359C86 361 84.5 362 82 362H61C59.5 362 59 360.5 59.5 359L64 351Z"
          fill="#D7FF69"
          stroke="#263238"
          strokeWidth="1.2"
        />
        <path
          d="M97 351H116C119 351 122 355 122 359C122 361 120.5 362 118 362H96C94.5 362 94 360.5 94.5 359L97 351Z"
          fill="#D7FF69"
          stroke="#263238"
          strokeWidth="1.2"
        />

        {/* Torso — Crisp Lime Editorial Sweater / Cardigan */}
        <path
          d="M68 214C68 206 75 202 85 202C96 202 103 207 104 216L107 286H67L68 214Z"
          fill="#D7FF69"
        />
        {/* Subtle Sweater Collar & Fold */}
        <path d="M79 202L86 213L93 202Z" fill="#FFFFFF" />
        <path
          d="M86 213V286"
          stroke="#B5DF46"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Head & Hair (Warm Flat Editorial Proportions) */}
        <rect x="81" y="191" width="9" height="12" rx="4" fill="#E6A585" />
        <circle cx="86" cy="180" r="14.5" fill="#F4B89A" />
        {/* Hair Silhouette */}
        <path
          d="M71.5 180C71.5 169.5 78 163 87.5 163C95.5 163 101 168.5 100.5 176.5C96.5 173.5 91.5 172 86 172.5C80.5 173 76 176.5 74.5 182.5C72.5 182 71.5 181 71.5 180Z"
          fill="#263238"
        />
        {/* Minimal Friendly Face */}
        <circle cx="91.5" cy="180.5" r="1.4" fill="#263238" />
        <path
          d="M90 186C91.8 187.2 94 187 95.2 185.6"
          stroke="#263238"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Right Arm Typing / Gesturing Cleanly Above Laptop */}
        <path
          d="M98 214L114 236L121 232"
          stroke="#BFE852"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="122" cy="231" r="5" fill="#F4B89A" />

        {/* Left Arm Supporting Sleek Laptop */}
        <path
          d="M72 216L58 248L84 252"
          stroke="#D7FF69"
          strokeWidth="12.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sleek Open Laptop Held by Architect */}
        <path
          d="M84 249H122L127 224H92L84 249Z"
          fill="#455A64"
          stroke="#263238"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <rect x="82" y="249" width="44" height="4.5" rx="2.25" fill="#263238" />
        <circle cx="88" cy="251" r="5" fill="#F4B89A" />
      </g>

      {/* =====================================================================
          BOTTOM-RIGHT STUDIO POTTED BOTANICAL PLANT (SIGNATURE MOTIF)
         ===================================================================== */}
      <g>
        <g className="saas-plant-leaves">
          {/* Botanical Stems & Leaves */}
          <path
            d="M474 334C470 314 456 302 444 298C450 312 460 326 474 334Z"
            fill="#D7FF69"
            stroke="#568913"
            strokeWidth="0.9"
          />
          <path
            d="M476 334C476 308 470 290 462 280C476 290 482 310 476 334Z"
            fill="#BFE852"
            stroke="#568913"
            strokeWidth="0.9"
          />
          <path
            d="M478 334C484 312 496 296 508 292C502 310 492 324 478 334Z"
            fill="#D7FF69"
            stroke="#568913"
            strokeWidth="0.9"
          />
          <path
            d="M477 334C486 320 498 314 510 314C502 325 490 332 477 334Z"
            fill="#455A64"
          />
        </g>

        {/* Slate Planter Pot */}
        <path
          d="M460 336H492L488 366H464L460 336Z"
          fill="#455A64"
        />
        <rect x="457" y="331" width="38" height="7" rx="3" fill="#37474F" />
      </g>
    </svg>
  );
}
