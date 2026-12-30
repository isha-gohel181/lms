export type CapabilityIconName =
  | "BookOpen"
  | "Video"
  | "PlayCircle"
  | "Smartphone"
  | "ClipboardCheck"
  | "FileCheck2"
  | "TrendingUp"
  | "Award"
  | "CreditCard"
  | "ShieldCheck"
  | "BarChart3"
  | "BellRing";

export interface CapabilityItem {
  title: string;
  description: string;
  icon: CapabilityIconName;
}

export interface CapabilityChapter {
  id: string;
  eyebrow: string;
  heading: string;
  summary: string;
  visualType: "delivery" | "assessment" | "operations";
  accentBg: string;
  items: CapabilityItem[];
}

export const CAPABILITY_CHAPTERS: CapabilityChapter[] = [
  {
    id: "teaching-delivery",
    eyebrow: "01 · TEACHING & CONTENT DELIVERY",
    heading: "Seamless delivery across live cohorts, self-paced courses, and mobile.",
    summary:
      "Structured curriculum pipelines built to serve crystal-clear video, live interactive classrooms, and continuous cross-device progression.",
    visualType: "delivery",
    accentBg: "bg-[#F4F8E9]",
    items: [
      {
        title: "Course Management",
        description:
          "Hierarchical modules, prerequisites, drip schedules, multi-format resources, and versioned curriculum templates.",
        icon: "BookOpen",
      },
      {
        title: "Live Classes",
        description:
          "Integrated Zoom, LiveKit, or WebRTC classrooms with automated attendance capture and session recording sync.",
        icon: "Video",
      },
      {
        title: "Recorded Video Learning",
        description:
          "Adaptive HLS playback, chapter markers, speed controls, resume-where-you-left-off, and signed stream protection.",
        icon: "PlayCircle",
      },
      {
        title: "Mobile Learning",
        description:
          "Responsive mobile web and native-ready API architecture so learners pick up lessons effortlessly on any screen.",
        icon: "Smartphone",
      },
    ],
  },
  {
    id: "assessments-mastery",
    eyebrow: "02 · ASSESSMENTS & LEARNER MASTERY",
    heading: "Rigorous evaluation workflows that measure real comprehension.",
    summary:
      "Move beyond simple checkboxes with timed exams, rubric grading, milestone visibility, and verifiable completion credentials.",
    visualType: "assessment",
    accentBg: "bg-[#FAFBF6]",
    items: [
      {
        title: "Quizzes and Assessments",
        description:
          "Randomized question banks, timed sections, custom scoring weights, partial credit, and instant answer explanations.",
        icon: "ClipboardCheck",
      },
      {
        title: "Assignment Management",
        description:
          "Structured file and project submissions, inline instructor annotations, rubric scoring, and resubmission windows.",
        icon: "FileCheck2",
      },
      {
        title: "Student Progress Tracking",
        description:
          "Clear lesson-by-lesson completion milestones, streak cadence, and mentor alerts when learners fall behind.",
        icon: "TrendingUp",
      },
      {
        title: "Certificates",
        description:
          "Branded PDF & digital certificates generated automatically upon passing criteria with unique public verification links.",
        icon: "Award",
      },
    ],
  },
  {
    id: "commerce-governance",
    eyebrow: "03 · COMMERCE, GOVERNANCE & INTELLIGENCE",
    heading: "Operational control engineered for growing education businesses.",
    summary:
      "Built-in revenue collection, fine-grained institutional security, actionable reporting, and timely learner communication.",
    visualType: "operations",
    accentBg: "bg-[#F4F8E9]",
    items: [
      {
        title: "Payment Integration",
        description:
          "Native checkout for one-time tuition, installment plans, subscriptions, discount codes, GST/VAT invoices, and B2B seats.",
        icon: "CreditCard",
      },
      {
        title: "Role-Based Access",
        description:
          "Granular permissions across super-admins, campus leads, instructors, mentors, parents, and learners with audit trails.",
        icon: "ShieldCheck",
      },
      {
        title: "Analytics and Reports",
        description:
          "Cohort completion funnels, assessment mastery breakdowns, revenue summaries, and scheduled stakeholder exports.",
        icon: "BarChart3",
      },
      {
        title: "Notifications",
        description:
          "Automated reminders via email, in-app inbox, SMS, or WhatsApp webhooks for live classes, grades, and renewals.",
        icon: "BellRing",
      },
    ],
  },
];
