export type ProjectLayoutType = "full-width" | "split" | "desktop-mobile";

export interface CaseStudySection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ProjectItem {
  slug: string;
  number: string;
  isSamplePlaceholder: true;
  sampleLabel: string;
  title: string;
  industry: string;
  category: string;
  layout: ProjectLayoutType;
  previewImage?: string;
  mobilePreviewImage?: string;
  placeholderTitle: string;
  placeholderHint: string;
  summary: string;
  challenge: string;
  architectureApproach: string;
  features: string[];
  techStack: string[];
  sections: CaseStudySection[];
  replaceableOutcomeNote: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: "cohort-coaching-lms",
    number: "01",
    isSamplePlaceholder: true,
    sampleLabel: "Sample Showcase · Replaceable Case Study",
    title: "Multi-Batch Coaching & Live Test-Prep Platform",
    industry: "Coaching Institutes",
    category: "Custom LMS Development",
    layout: "full-width",
    placeholderTitle: "Coaching Platform Screenshot",
    placeholderHint: "Drop 16:10 web screenshot (1600 × 1000 px)",
    summary:
      "A sample showcase showing how we bring live batch classes, safe recorded lectures, timed mock exams, and fee tracking together into one branded coaching platform.",
    challenge:
      "Growing coaching institutes often outgrow stitched combinations of video hosting, Zoom links, Google Forms, and manual fee spreadsheets — creating friction for students and operational overload for academic coordinators.",
    architectureApproach:
      "This sample blueprint illustrates a modular Next.js and Node.js architecture with batch-level access policies, adaptive HLS streaming, a sectional timed-exam runner with instant scorecards, and automated installment billing webhooks.",
    features: [
      "Live batch timetables & one-click class join",
      "Timed mock tests with instant rank scorecards",
      "Safe recorded lecture library (no piracy)",
      "Automatic fee plans & student receipts",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS MediaConvert", "Stripe / Razorpay"],
    sections: [
      {
        heading: "Platform Problem Space",
        body: "High-enrollment exam preparation programs manage dozens of concurrent batches with distinct faculty, syllabus calendars, and test schedules. Generic LMS products rarely support batch-specific timetables, rank percentiles, or structured doubt queues without heavy workarounds.",
      },
      {
        heading: "Engineered System Modules",
        body: "Our reference architecture separates content authoring, live cohort orchestration, assessment execution, and payment reconciliation into clean, independently scalable services.",
        bullets: [
          "Batch & Timetable Engine supporting recurring live sessions and automated recording ingestion",
          "Low-latency Assessment Runner with question pools, negative marking rules, and section timers",
          "Role-scoped dashboards for students, faculty mentors, and branch operations teams",
          "Webhook-driven fee management with automated receipts and access renewal",
        ],
      },
      {
        heading: "Replaceable Client Assets & Outcomes",
        body: "This case study is structured as a clearly marked sample showcase. Replace the mock screens, project title, client details, and verified impact metrics here once your live portfolio screenshots and client approvals are ready.",
      },
    ],
    replaceableOutcomeNote:
      "Placeholder impact slot — populate with verified client metrics (e.g., learner adoption, operational hours saved, or migration milestones) when publishing a live engagement.",
  },
  {
    slug: "campus-education-portal",
    number: "02",
    isSamplePlaceholder: true,
    sampleLabel: "Sample Showcase · Replaceable Case Study",
    title: "Unified Higher-Ed Academic & Faculty Portal",
    industry: "Schools and Universities",
    category: "Education Portal Development",
    layout: "split",
    placeholderTitle: "Academic Portal Screenshot",
    placeholderHint: "Drop 16:10 portal screenshot (1600 × 1000 px)",
    summary:
      "A sample showcase illustrating how schools and colleges combine term schedules, teacher grading, student attendance, and existing course systems inside one calm portal.",
    challenge:
      "Students and instructors frequently navigate fragmented legacy portals for course materials, attendance records, assignment submissions, and announcements — eroding engagement and inflating IT support tickets.",
    architectureApproach:
      "Engineered around institutional SSO (SAML 2.0), hierarchical department permissions, and clean LTI 1.3 / SIS adapters so institutions modernize the experience without discarding trusted academic records.",
    features: [
      "Organized term courses & syllabus view",
      "Fast teacher grading & written feedback",
      "Separate logins for staff, teachers & students",
      "Smooth sync with Moodle & school records",
    ],
    techStack: ["React", "Next.js", "TypeScript", "PostgreSQL", "Moodle / LTI 1.3", "SAML 2.0"],
    sections: [
      {
        heading: "Academic Experience Unification",
        body: "Universities and multi-campus schools require calm information hierarchy that serves first-year undergraduates and tenured faculty equally well. Every term view surfaces upcoming deadlines, graded feedback, and department notices without clutter.",
      },
      {
        heading: "Governance & Campus Integration",
        body: "Behind the modern React interface sits a disciplined integration layer built for institutional longevity and auditability.",
        bullets: [
          "Single Sign-On connecting Microsoft Entra ID, Google Workspace, or institutional SAML directories",
          "Bidirectional gradebook and roster sync with existing SIS or Moodle backends",
          "Accessible keyboard-first navigation and clear semantic hierarchy across all portal views",
        ],
      },
    ],
    replaceableOutcomeNote:
      "Placeholder impact slot — update with verified institutional outcomes and approved campus screenshots prior to public publication.",
  },
  {
    slug: "enterprise-training-suite",
    number: "03",
    isSamplePlaceholder: true,
    sampleLabel: "Sample Showcase · Replaceable Case Study",
    title: "Workforce Onboarding & Compliance Learning Suite",
    industry: "Corporate Training",
    category: "Corporate Training LMS · Web & Mobile",
    layout: "desktop-mobile",
    placeholderTitle: "Corporate LMS Desktop & Mobile",
    placeholderHint: "Drop web (16:10) + mobile (9:19) screens",
    summary:
      "A sample desktop-and-mobile showcase built for companies — combining automatic new-hire courses, short phone lessons, manager tracking, and one-click compliance reports.",
    challenge:
      "Distributed organizations struggle to keep frontline and office teams compliant across regional policies when training lives inside clunky desktop-only portals disconnected from HR directories.",
    architectureApproach:
      "Architected with SCIM directory provisioning, automated recertification schedules, native SCORM/xAPI playback, and a responsive mobile companion experience for quick module completion between shifts.",
    features: [
      "Clear manager dashboard for team tracking",
      "Easy mobile lessons for staff on the move",
      "Plays existing SCORM & company training files",
      "Automatic renewal reminders & audit reports",
    ],
    techStack: ["Next.js", "React", "Node.js", "MongoDB", "AWS", "SCORM / xAPI", "Okta / SCIM"],
    sections: [
      {
        heading: "Designing for Both L&D Leaders and Frontline Learners",
        body: "Compliance platforms succeed when two very different workflows work seamlessly: employees need rapid, mobile-friendly lessons, while L&D managers need instant department-level clarity and audit-ready export logs.",
      },
      {
        heading: "Cross-Device Architecture",
        body: "Shared API contracts and responsive design tokens ensure progress saved on a mobile commute reflects instantly in executive dashboards.",
        bullets: [
          "Automated role assignment rules driven by HRIS job title, location, and start date",
          "Real-time manager escalation cues for upcoming certification renewals",
          "Immutable audit trail and one-click CSV/PDF compliance dossier exports",
        ],
      },
    ],
    replaceableOutcomeNote:
      "Placeholder impact slot — replace with verified corporate training metrics and approved client branding when available.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return FEATURED_PROJECTS.find((project) => project.slug === slug);
}
