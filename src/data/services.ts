export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  longDescription: string;
  visualType: "custom-lms" | "education-portal" | "corporate-lms" | "edtech-saas";
  accentTone: "soft-green" | "lavender" | "cyan" | "warm";
  capabilities: string[];
  idealFor: string[];
  architectureHighlights: string[];
  deliverables: ServiceDeliverable[];
  techStack: string[];
  faqs: ServiceFAQ[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: "01",
    slug: "custom-lms-development",
    title: "Custom LMS Development",
    shortTitle: "Custom LMS",
    tagline: "Purpose-built learning platforms designed around your business requirements.",
    description:
      "When off-the-shelf templates force your teaching model into rigid boxes, we engineer bespoke Learning Management Systems tailored to your pedagogy, enrollment workflows, and growth roadmap.",
    longDescription:
      "Off-the-shelf LMS tools charge compounding per-seat fees while restricting how you structure batches, assessments, live classrooms, and brand identity. We design and build custom LMS platforms where you own the source code, data architecture, and learner experience end-to-end.",
    visualType: "custom-lms",
    accentTone: "soft-green",
    capabilities: [
      "Bespoke curriculum & cohort architecture",
      "Protected HLS video streaming & live class SDKs",
      "Custom assessment engines & automated grading",
      "Full source-code & IP ownership",
    ],
    idealFor: [
      "High-growth coaching & test-prep institutes",
      "Specialized training academies with proprietary pedagogy",
      "Education brands migrating off restrictive SaaS tools",
    ],
    architectureHighlights: [
      "Modular domain-driven backend separating catalog, delivery, assessment, and billing",
      "Adaptive video transcoding pipeline with signed playback URLs and watermarking",
      "Role-aware API gateway ready for web, iOS, and Android learning apps",
    ],
    deliverables: [
      {
        title: "Product Blueprint & UX Prototype",
        detail: "Complete learner, instructor, and admin user journeys validated before engineering sprints begin.",
      },
      {
        title: "Full-Stack Web Platform",
        detail: "Production Next.js / React frontend paired with resilient Node.js or Python APIs and relational storage.",
      },
      {
        title: "Integrations & Migration Toolkit",
        detail: "Live video (Zoom / LiveKit / WebRTC), payment gateways, CRM webhooks, and structured legacy data import.",
      },
      {
        title: "Cloud Infrastructure & Runbooks",
        detail: "CI/CD pipelines, containerized cloud deployment, monitoring alerts, and security documentation.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "LiveKit / Zoom"],
    faqs: [
      {
        question: "Do we own the complete source code and intellectual property?",
        answer:
          "Yes. Every custom LMS engagement transfers full ownership of the codebase, design system, and cloud infrastructure to your organization with zero recurring licensing lock-in.",
      },
      {
        question: "Can we migrate courses and learner records from Moodle or another SaaS LMS?",
        answer:
          "Yes. We build deterministic migration pipelines that import users, course trees, video assets, enrollment histories, and historical certificates while minimizing operational disruption.",
      },
      {
        question: "How do you structure delivery timelines?",
        answer:
          "We work in focused release milestones — starting with a scoped Discovery & Architecture sprint, followed by iterative two-week build cycles with live staging environments you can test continuously.",
      },
    ],
  },
  {
    number: "02",
    slug: "education-portal-development",
    title: "Education Portal Development",
    shortTitle: "Education Portals",
    tagline: "Connected digital ecosystems for students, teachers and administrators.",
    description:
      "Unify admissions, academic calendars, course workspaces, attendance, faculty communication, and institutional reporting into one cohesive digital campus portal.",
    longDescription:
      "Schools, colleges, and multi-campus institutions often run five disconnected systems that confuse students and overburden staff. We engineer unified education portals that connect registrar workflows, classroom instruction, guardian visibility, and academic analytics under one accessible interface.",
    visualType: "education-portal",
    accentTone: "lavender",
    capabilities: [
      "Unified student, faculty & registrar workspaces",
      "Semester scheduling, attendance & gradebooks",
      "SIS, ERP & LTI 1.3 campus integrations",
      "WCAG-conscious accessible academic interfaces",
    ],
    idealFor: [
      "Universities and higher-education institutions",
      "K-12 school networks and multi-campus groups",
      "Vocational and continuing education institutions",
    ],
    architectureHighlights: [
      "Single Sign-On (SAML 2.0 / OIDC) bridging existing institutional directories",
      "Department-scoped permissions separating registrar, dean, faculty, and student views",
      "Event-driven notification bus for announcements, grading releases, and attendance alerts",
    ],
    deliverables: [
      {
        title: "Stakeholder Journey Mapping",
        detail: "Role-specific workflows aligning academic leadership, faculty, students, and IT administrators.",
      },
      {
        title: "Multi-Role Portal Application",
        detail: "Dedicated dashboards for coursework, academic calendars, messaging, and document repositories.",
      },
      {
        title: "Campus Systems Integration",
        detail: "Connectors for existing SIS/ERP records, Moodle instances, library systems, and identity providers.",
      },
      {
        title: "Accessibility & Governance Audit",
        detail: "Keyboard navigation, contrast verification, audit logging, and data retention controls.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Moodle / LTI 1.3", "SAML SSO", "AWS"],
    faqs: [
      {
        question: "Can the portal integrate with our existing Moodle or Student Information System?",
        answer:
          "Yes. We regularly design modern student and faculty portal layers that synchronize cleanly with Moodle, Banner, or custom institutional databases via LTI 1.3 and REST/GraphQL APIs.",
      },
      {
        question: "How do you handle multi-campus or multi-department permissions?",
        answer:
          "We implement hierarchical role-based access control (RBAC) so central administrators retain global oversight while individual departments manage their own courses, rosters, and faculty.",
      },
    ],
  },
  {
    number: "03",
    slug: "corporate-training-lms",
    title: "Corporate Training LMS",
    shortTitle: "Corporate LMS",
    tagline: "Modern learning environments for employee development and organizational training.",
    description:
      "Equip distributed teams with structured onboarding paths, compliance certifications, role-based skill matrices, and manager-level completion reporting.",
    longDescription:
      "Enterprise training shouldn't feel like an outdated compliance form. We build crisp corporate L&D platforms that connect directly to HRIS directories, automate recurring recertification windows, support SCORM/xAPI modules, and give team managers instant visibility into workforce readiness.",
    visualType: "corporate-lms",
    accentTone: "cyan",
    capabilities: [
      "Role-based onboarding & skill pathways",
      "SCORM 1.2 / 2004 & xAPI content playback",
      "Compliance tracking & recertification alerts",
      "HRIS, Okta / Azure AD & Slack / Teams sync",
    ],
    idealFor: [
      "Mid-market and enterprise L&D teams",
      "Regulated industries requiring audit-ready certifications",
      "Partner, dealer, and customer-enablement academies",
    ],
    architectureHighlights: [
      "Automated org-chart syncing so promotions or team transfers assign new learning paths immediately",
      "Immutable certification ledger with expiration reminders and downloadable audit packets",
      "Partner/customer extended-enterprise sub-portals with isolated branding and reporting",
    ],
    deliverables: [
      {
        title: "Workforce Learning Experience",
        detail: "Fast, searchable employee training portal tailored to company roles, regions, and languages.",
      },
      {
        title: "Manager & L&D Governance Console",
        detail: "Department completion dashboards, overdue compliance escalations, and bulk enrollment tools.",
      },
      {
        title: "Enterprise Auth & HRIS Sync",
        detail: "SAML / OIDC SSO, SCIM user provisioning, and automated directory synchronization.",
      },
      {
        title: "SCORM / xAPI Runtime Engine",
        detail: "Reliable standards-compliant course playback with granular completion telemetry.",
      },
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "SCORM / xAPI", "SAML / SCIM", "AWS"],
    faqs: [
      {
        question: "Do you support existing SCORM and xAPI training packages?",
        answer:
          "Yes. We build native SCORM 1.2, SCORM 2004, and xAPI (Tin Can) players alongside modern native lesson authoring so your existing library works seamlessly from day one.",
      },
      {
        question: "Can we train external customers and channel partners on the same platform?",
        answer:
          "Yes. Our extended-enterprise architecture lets you spin up branded external portals while maintaining centralized content management and segmented analytics.",
      },
    ],
  },
  {
    number: "04",
    slug: "edtech-saas-development",
    title: "EdTech SaaS Development",
    shortTitle: "EdTech SaaS",
    tagline: "Scalable subscription-based digital learning products.",
    description:
      "Partner with an engineering team that understands multi-tenant EdTech architecture, subscription billing, white-label customization, and rapid product iteration.",
    longDescription:
      "Launching a commercial EdTech SaaS product demands far more than an LMS feature checklist. We architect multi-tenant foundations with tenant isolation, custom domain routing, tiered subscription billing, seat metering, and clean developer APIs so your product scales smoothly from early cohorts to thousands of organizations.",
    visualType: "edtech-saas",
    accentTone: "warm",
    capabilities: [
      "Multi-tenant SaaS & custom domain routing",
      "Subscription billing, seats & usage metering",
      "White-label theme engines & tenant onboarding",
      "Public APIs, webhooks & marketplace extensibility",
    ],
    idealFor: [
      "Funded EdTech startups building v1 or replatforming",
      "Training companies productizing proprietary methodology into SaaS",
      "Course creator & cohort-platform ventures",
    ],
    architectureHighlights: [
      "Strict tenant-boundary data isolation with automated custom subdomain and SSL provisioning",
      "Stripe / Razorpay subscription orchestration covering seats, trials, coupons, and institutional invoicing",
      "Clean telemetry, feature flags, and modular monorepo design built for future internal engineering hires",
    ],
    deliverables: [
      {
        title: "Multi-Tenant Core Architecture",
        detail: "Tenant provisioning, custom domains, branded portals, and plan-based feature gating.",
      },
      {
        title: "Commerce & Subscription Engine",
        detail: "Self-serve checkouts, B2B seat management, billing portals, and automated webhook syncing.",
      },
      {
        title: "Design System & Component Library",
        detail: "Maintainable React + TypeScript UI system engineered for speed and visual distinction.",
      },
      {
        title: "Production Handover & Team Scaling",
        detail: "Clean documentation, automated tests, and ongoing engineering partnership as you grow.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Stripe", "AWS"],
    faqs: [
      {
        question: "Can you take an EdTech product from initial concept to launch?",
        answer:
          "Yes. We cover discovery, UX architecture, UI design, full-stack engineering, billing integration, QA, and cloud launch — with clear milestone scoping from MVP to scale.",
      },
      {
        question: "Will our in-house engineers be able to take over or collaborate easily?",
        answer:
          "Absolutely. We write idiomatic TypeScript, clean modular repositories, and thorough architectural docs specifically designed for seamless collaboration with internal teams.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
