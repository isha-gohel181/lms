export type HeroPreviewTabId =
  | "platform"
  | "student"
  | "instructor"
  | "administration"
  | "analytics";

export interface HeroPreviewTab {
  id: HeroPreviewTabId;
  label: string;
  caption: string;
  workspaceTitle: string;
  environmentTag: string;
}

export const HERO_PREVIEW_TABS: HeroPreviewTab[] = [
  {
    id: "platform",
    label: "Platform",
    caption: "Unified learning workspace engineered for live cohorts, self-paced courses, and assessments.",
    workspaceTitle: "LMS OS — Learning Hub",
    environmentTag: "Multi-Cohort Workspace",
  },
  {
    id: "student",
    label: "Student Experience",
    caption: "Distraction-free lesson player, structured milestones, live class joins, and verifiable certificates.",
    workspaceTitle: "Learner Workspace — Active Tracks",
    environmentTag: "Student Portal",
  },
  {
    id: "instructor",
    label: "Instructor",
    caption: "Modular curriculum authoring, assignment rubrics, live session control, and cohort messaging.",
    workspaceTitle: "Faculty Studio — Curriculum & Grading",
    environmentTag: "Authoring Suite",
  },
  {
    id: "administration",
    label: "Administration",
    caption: "Role-based governance, tenant branding, enrollment billing, and audit-ready permissions.",
    workspaceTitle: "Operations Console — Organization Control",
    environmentTag: "Admin Governance",
  },
  {
    id: "analytics",
    label: "Analytics",
    caption: "Module completion funnels, assessment mastery breakdowns, and real-time cohort telemetry.",
    workspaceTitle: "Intelligence — Learning Outcomes",
    environmentTag: "Live Telemetry",
  },
];

export type ShowcaseTabId = "student" | "instructor" | "admin" | "analytics";

export interface ShowcaseCategory {
  id: ShowcaseTabId;
  label: string;
  eyebrow: string;
  heading: string;
  description: string;
  highlights: string[];
  accentSurface: "soft-green" | "lavender" | "cyan" | "warm";
  hasMobilePreview: boolean;
}

export const PLATFORM_SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  {
    id: "student",
    label: "Student Dashboard",
    eyebrow: "LEARNER EXPERIENCE",
    heading: "Designed for deep focus and steady momentum.",
    description:
      "Learners navigate courses, join scheduled live sessions, submit structured assignments, and monitor milestone progress from one calm, responsive workspace — across desktop and mobile.",
    highlights: [
      "Adaptive video player with timestamped notes",
      "Unified schedule for live classes and deadlines",
      "Offline-ready mobile companion architecture",
      "Automated digital certificates with verification URLs",
    ],
    accentSurface: "soft-green",
    hasMobilePreview: true,
  },
  {
    id: "instructor",
    label: "Instructor Dashboard",
    eyebrow: "TEACHING & AUTHORING",
    heading: "Built for educators who ship rigorous curriculum.",
    description:
      "Give faculty and course teams a clean authoring canvas for multi-format lessons, timed exams, rubric-based grading queues, and targeted interventions when learners stall.",
    highlights: [
      "Structured module builder for video, readings, and labs",
      "Fast rubric grading queue with inline feedback",
      "Live attendance sync and doubt-resolution threads",
      "Reusable question banks with randomized test paper rules",
    ],
    accentSurface: "lavender",
    hasMobilePreview: true,
  },
  {
    id: "admin",
    label: "Admin Dashboard",
    eyebrow: "GOVERNANCE & OPERATIONS",
    heading: "Full operational clarity across cohorts, roles, and campuses.",
    description:
      "Manage multi-branch institutions, custom white-label portals, granular role-based access, SSO authentication, and subscription or fee workflows without wrestling spreadsheets.",
    highlights: [
      "Multi-tenant organization & branch isolation",
      "Granular RBAC for admins, faculty, mentors, and auditors",
      "Integrated tuition, installment, and invoice tracking",
      "SSO (SAML 2.0 / OAuth), webhooks, and audit logs",
    ],
    accentSurface: "cyan",
    hasMobilePreview: false,
  },
  {
    id: "analytics",
    label: "Learning Analytics",
    eyebrow: "OUTCOMES & INTELLIGENCE",
    heading: "Turn raw learning activity into clear institutional decisions.",
    description:
      "Track cohort progression, pinpoint exact lessons where comprehension drops, evaluate assessment distributions, and generate compliance-ready reports for stakeholders.",
    highlights: [
      "Lesson-level drop-off and engagement diagnostics",
      "Assessment mastery heatmaps by topic and cohort",
      "Automated at-risk learner flagging for mentors",
      "Scheduled CSV/PDF exports and warehouse sync",
    ],
    accentSurface: "warm",
    hasMobilePreview: false,
  },
];
