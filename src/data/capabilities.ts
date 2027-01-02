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
  shortTitle: string;
  shortHint: string;
  plainDetail: string;
  description: string;
  icon: CapabilityIconName;
}

export interface CapabilityChapter {
  id: string;
  shortNumber: string;
  shortTab: string;
  eyebrow: string;
  heading: string;
  summary: string;
  photoCaption: string;
  photoCaptionSub: string;
  photoAlt: string;
  visualType: "delivery" | "assessment" | "operations";
  accentBg: string;
  surfaceHex: string;
  borderHex: string;
  accentHex: string;
  items: CapabilityItem[];
}

export const CAPABILITY_CHAPTERS: CapabilityChapter[] = [
  {
    id: "teaching-delivery",
    shortNumber: "01",
    shortTab: "Teaching & Video",
    eyebrow: "01 · Teaching & Live Video",
    heading: "Teach live, share recordings, and reach every student.",
    summary:
      "Clear, easy tools for teachers and learners on both laptops and mobile phones.",
    photoCaption: "Live & Recorded Classes",
    photoCaptionSub: "Simple on laptop, tablet, and phone",
    photoAlt:
      "Teacher calmly running a live online class on a laptop at a sunlit oak desk with handwritten notes",
    visualType: "delivery",
    accentBg: "bg-[#E8F7C8]",
    surfaceHex: "#E8F7C8",
    borderHex: "#CFE89B",
    accentHex: "#D7FF69",
    items: [
      {
        title: "Course Management",
        shortTitle: "Course Builder",
        shortHint: "Organize lessons in simple steps",
        plainDetail:
          "Arrange chapters, notes, and videos in clean order — unlock lessons week by week or all at once.",
        description:
          "Hierarchical modules, prerequisites, drip schedules, multi-format resources, and versioned curriculum templates.",
        icon: "BookOpen",
      },
      {
        title: "Live Classes",
        shortTitle: "Live Classes",
        shortHint: "Join live batches in one click",
        plainDetail:
          "Connect Zoom, Google Meet, or built-in classrooms with automatic attendance and saved recordings.",
        description:
          "Integrated Zoom, LiveKit, or WebRTC classrooms with automated attendance capture and session recording sync.",
        icon: "Video",
      },
      {
        title: "Recorded Video Learning",
        shortTitle: "Safe Recorded Videos",
        shortHint: "Private videos protected from sharing",
        plainDetail:
          "Smooth video playback that remembers where each student stopped and keeps paid lectures safe from piracy.",
        description:
          "Adaptive HLS playback, chapter markers, speed controls, resume-where-you-left-off, and signed stream protection.",
        icon: "PlayCircle",
      },
      {
        title: "Mobile Learning",
        shortTitle: "Phone & Laptop",
        shortHint: "Watch smoothly on any screen",
        plainDetail:
          "Clean, readable screens that work effortlessly on everyday smartphones, tablets, and desktop computers.",
        description:
          "Responsive mobile web and native-ready API architecture so learners pick up lessons effortlessly on any screen.",
        icon: "Smartphone",
      },
    ],
  },
  {
    id: "assessments-mastery",
    shortNumber: "02",
    shortTab: "Exams & Certificates",
    eyebrow: "02 · Exams & Certificates",
    heading: "Fair tests, simple grading, and trusted certificates.",
    summary:
      "Check student understanding clearly and reward every milestone automatically.",
    photoCaption: "Tests & Verified Certificates",
    photoCaptionSub: "Auto-saved answers & instant results",
    photoAlt:
      "Focused student taking an online exam on a laptop next to a clean notebook and printed course certificate",
    visualType: "assessment",
    accentBg: "bg-[#EFE3FD]",
    surfaceHex: "#EFE3FD",
    borderHex: "#D8BFF7",
    accentHex: "#E5D2FA",
    items: [
      {
        title: "Quizzes and Assessments",
        shortTitle: "Timed Quizzes",
        shortHint: "Fair tests with instant results",
        plainDetail:
          "Run timed mock exams with shuffled questions and auto-save so answers are never lost if Wi-Fi drops.",
        description:
          "Randomized question banks, timed sections, custom scoring weights, partial credit, and instant answer explanations.",
        icon: "ClipboardCheck",
      },
      {
        title: "Assignment Management",
        shortTitle: "Homework Review",
        shortHint: "Collect work & give easy feedback",
        plainDetail:
          "Students upload files in one tap, and teachers review, score, and write clear comments from one inbox.",
        description:
          "Structured file and project submissions, inline instructor annotations, rubric scoring, and resubmission windows.",
        icon: "FileCheck2",
      },
      {
        title: "Student Progress Tracking",
        shortTitle: "Progress Tracker",
        shortHint: "See who needs extra help",
        plainDetail:
          "Spot completed lessons, attendance streaks, and struggling learners early — without reading spreadsheets.",
        description:
          "Clear lesson-by-lesson completion milestones, streak cadence, and mentor alerts when learners fall behind.",
        icon: "TrendingUp",
      },
      {
        title: "Certificates",
        shortTitle: "Auto Certificates",
        shortHint: "Send verified certificates automatically",
        plainDetail:
          "Branded PDF certificates are issued the moment a student passes, complete with an online verification link.",
        description:
          "Branded PDF & digital certificates generated automatically upon passing criteria with unique public verification links.",
        icon: "Award",
      },
    ],
  },
  {
    id: "commerce-governance",
    shortNumber: "03",
    shortTab: "Fees, Control & Reports",
    eyebrow: "03 · Fees, Control & Reports",
    heading: "Collect fees cleanly and stay in full control.",
    summary:
      "Everything admins and founders need to run daily operations peacefully.",
    photoCaption: "Easy Daily Management",
    photoCaptionSub: "Payments, staff access & clear reports",
    photoAlt:
      "Two calm school directors reviewing clear enrollment and payment charts on a tablet in a bright office",
    visualType: "operations",
    accentBg: "bg-[#DCF4F7]",
    surfaceHex: "#DCF4F7",
    borderHex: "#B5E3E9",
    accentHex: "#9EE8F0",
    items: [
      {
        title: "Payment Integration",
        shortTitle: "Online Fees & Bills",
        shortHint: "Easy payments & instant receipts",
        plainDetail:
          "Accept one-time fees, installments, or monthly plans via UPI, cards, or Stripe/Razorpay with automatic invoices.",
        description:
          "Native checkout for one-time tuition, installment plans, subscriptions, discount codes, GST/VAT invoices, and B2B seats.",
        icon: "CreditCard",
      },
      {
        title: "Role-Based Access",
        shortTitle: "Staff Permissions",
        shortHint: "Separate access for teachers & staff",
        plainDetail:
          "Give principals, branch leads, teachers, parents, and students only the exact screens meant for them.",
        description:
          "Granular permissions across super-admins, campus leads, instructors, mentors, parents, and learners with audit trails.",
        icon: "ShieldCheck",
      },
      {
        title: "Analytics and Reports",
        shortTitle: "Simple Reports",
        shortHint: "Clear attendance & progress charts",
        plainDetail:
          "View enrollment, completion, and fee summaries at a glance — export cleanly to Excel or PDF anytime.",
        description:
          "Cohort completion funnels, assessment mastery breakdowns, revenue summaries, and scheduled stakeholder exports.",
        icon: "BarChart3",
      },
      {
        title: "Notifications",
        shortTitle: "Class Reminders",
        shortHint: "Auto WhatsApp, SMS & email alerts",
        plainDetail:
          "Send timely reminders automatically for upcoming live classes, exam dates, grades, and fee renewals.",
        description:
          "Automated reminders via email, in-app inbox, SMS, or WhatsApp webhooks for live classes, grades, and renewals.",
        icon: "BellRing",
      },
    ],
  },
];
