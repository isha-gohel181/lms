export interface IndustryItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  capabilities: string[];
  visualType:
    | "coaching"
    | "universities"
    | "academies"
    | "corporate"
    | "startups"
    | "professional";
  accentBg: string;
  ctaLabel: string;
}

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "coaching-institutes",
    index: "01",
    title: "Coaching Institutes",
    shortTitle: "Coaching Institutes",
    headline:
      "Run live batches, mock tests, and recorded classes under your own brand.",
    description:
      "Give students one simple place to join live classes, watch safe recorded lectures, take timed mock exams, and pay batch fees without juggling separate apps.",
    capabilities: [
      "Easy batch schedules & live class join",
      "Timed mock tests with instant rank reports",
      "Safe recorded videos protected from piracy",
      "Automated fee plans & student receipts",
    ],
    visualType: "coaching",
    accentBg: "bg-[#E8F7C8]/65",
    ctaLabel: "Book a Free Call for Coaching",
  },
  {
    id: "schools-and-universities",
    index: "02",
    title: "Schools and Universities",
    shortTitle: "Schools & Colleges",
    headline:
      "One calm online campus for students, teachers, parents, and staff.",
    description:
      "Bring class timetables, study notes, homework grading, attendance, and announcements into one easy-to-use portal that works smoothly with your existing school records.",
    capabilities: [
      "Organized classes, subjects & academic terms",
      "Simple homework grading & teacher feedback",
      "Live attendance & parent progress updates",
      "One-click school login & record sync",
    ],
    visualType: "universities",
    accentBg: "bg-[#E5D2FA]/50",
    ctaLabel: "Discuss an Academic Portal",
  },
  {
    id: "online-academies",
    index: "03",
    title: "Online Academies",
    shortTitle: "Online Academies",
    headline:
      "Launch your own branded teaching website — with zero monthly per-student fees.",
    description:
      "Sell self-paced or live courses on your own website with smooth online checkout, week-by-week lesson unlocks, student discussion spaces, and official completion certificates.",
    capabilities: [
      "Your own website, logo & course checkout",
      "Weekly lesson unlocks & guided milestones",
      "Student discussion & mentor Q&A spaces",
      "Automatic verified completion certificates",
    ],
    visualType: "academies",
    accentBg: "bg-[#D6F0F3]/60",
    ctaLabel: "Plan Your Online Academy",
  },
  {
    id: "corporate-training",
    index: "04",
    title: "Corporate Training",
    shortTitle: "Company Training",
    headline:
      "Train new hires and keep teams certified without messy spreadsheets.",
    description:
      "Assign role-based training paths automatically when employees join, track mandatory policy renewals, and download audit-ready completion reports in one click.",
    capabilities: [
      "Automatic onboarding courses by job role",
      "Works with existing training & SCORM files",
      "Clear department completion dashboards",
      "One-click company login & HR sync",
    ],
    visualType: "corporate",
    accentBg: "bg-[#F4F8E9]",
    ctaLabel: "Scope a Company LMS",
  },
  {
    id: "edtech-startups",
    index: "05",
    title: "EdTech Startups",
    shortTitle: "EdTech Startups",
    headline:
      "Turn your education product idea into a scalable software business.",
    description:
      "Launch faster with a clean, investor-ready learning platform built to serve multiple schools or businesses, handle monthly subscriptions, and grow smoothly as users scale.",
    capabilities: [
      "Separate branded portals for each client",
      "Subscription plans & seat billing built in",
      "Fast, modern web & mobile-ready foundation",
      "100% source code & product ownership",
    ],
    visualType: "startups",
    accentBg: "bg-[#E5D2FA]/45",
    ctaLabel: "Build Your EdTech Product",
  },
  {
    id: "professional-training",
    index: "06",
    title: "Professional Training Organizations",
    shortTitle: "Certification Bodies",
    headline:
      "Manage accredited courses, proctored exams, and public certificates.",
    description:
      "Built for institutes offering licensed or continuing education — track credit hours, run secure exams, allow company bulk bookings, and let employers verify certificates online.",
    capabilities: [
      "Automatic credit-hour tracking & transcripts",
      "Secure timed & supervised online exams",
      "Bulk company seat & voucher orders",
      "Public online certificate verification page",
    ],
    visualType: "professional",
    accentBg: "bg-[#D6F0F3]/50",
    ctaLabel: "Design a Certification Platform",
  },
];
