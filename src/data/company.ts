export interface TechnologyItem {
  id:
    | "react"
    | "nextjs"
    | "typescript"
    | "nodejs"
    | "postgresql"
    | "mongodb"
    | "aws"
    | "moodle"
    | "payments";
  name: string;
  role: string;
}

export const TECHNOLOGY_STACK: TechnologyItem[] = [
  { id: "react", name: "React", role: "Interactive UI" },
  { id: "nextjs", name: "Next.js", role: "Full-Stack Web" },
  { id: "typescript", name: "TypeScript", role: "Type Safety" },
  { id: "nodejs", name: "Node.js", role: "API Services" },
  { id: "postgresql", name: "PostgreSQL", role: "Relational Data" },
  { id: "mongodb", name: "MongoDB", role: "Flexible Content" },
  { id: "aws", name: "AWS", role: "Cloud & Media" },
  { id: "moodle", name: "Moodle", role: "LTI & Ecosystem" },
  { id: "payments", name: "Payment Gateways", role: "Stripe & Razorpay" },
];

export interface DifferentiatorItem {
  number: string;
  title: string;
  description: string;
  commitment: string;
}

export const WHY_CHOOSE_US: DifferentiatorItem[] = [
  {
    number: "01",
    title: "Business-first product thinking.",
    description:
      "We start with how your institution enrolls learners, delivers instruction, retains cohorts, and generates revenue — never by forcing your workflow into a generic feature template.",
    commitment: "Dedicated product scoping before line one of code",
  },
  {
    number: "02",
    title: "Custom-built architecture.",
    description:
      "Clean, modular React, Next.js, and API foundations built specifically around your domain model. You retain full source-code ownership without compounding per-seat SaaS fees.",
    commitment: "100% client-owned repository & clean documentation",
  },
  {
    number: "03",
    title: "Scalable and secure development.",
    description:
      "Role-based access control, protected media streaming, cloud-native infrastructure, and disciplined QA practices designed to stay reliable during peak exam windows and cohort launches.",
    commitment: "Security-first RBAC, cloud CI/CD & load-conscious APIs",
  },
  {
    number: "04",
    title: "Ongoing technical partnership.",
    description:
      "Shipping version one is the beginning, not the handoff cliff. We stay beside your leadership team for roadmap iterations, integrations, platform upgrades, and long-term maintenance.",
    commitment: "Structured post-launch support & roadmap sprints",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
}

export const DEVELOPMENT_PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery and Strategy",
    summary: "Aligning pedagogy, business goals, and technical constraints.",
    details:
      "We map every stakeholder workflow — students, instructors, coordinators, and executives — auditing legacy tools, integration requirements, and monetization models to produce an actionable blueprint.",
    deliverables: ["Stakeholder workflow map", "Technical architecture brief", "Phased release roadmap"],
  },
  {
    number: "02",
    title: "Product Architecture and UI/UX",
    summary: "Crafting calm, intuitive interfaces and a resilient data model.",
    details:
      "Our designers and architects build interactive prototypes, establish your custom design system, and finalize database schemas, role matrices, and API contracts before engineering begins.",
    deliverables: ["Interactive UI/UX prototype", "Custom component system", "Database & RBAC schema"],
  },
  {
    number: "03",
    title: "Development and Integrations",
    summary: "Iterative engineering with continuous staging visibility.",
    details:
      "We develop the frontend, backend services, video pipelines, assessment engines, and third-party integrations (live classes, payments, SSO, Moodle/SIS) in transparent two-week sprints.",
    deliverables: ["Full-stack LMS modules", "Live class & payment integrations", "Bi-weekly staging demos"],
  },
  {
    number: "04",
    title: "Testing and Quality Assurance",
    summary: "Validating reliability across devices, roles, and edge cases.",
    details:
      "Comprehensive functional QA, responsive cross-browser checks, permission boundary audits, accessibility reviews, and realistic traffic checks ensure your platform is ready for live cohorts.",
    deliverables: ["Role & security verification", "Cross-device responsiveness QA", "Migration dry-run signoff"],
  },
  {
    number: "05",
    title: "Launch and Continuous Support",
    summary: "Smooth rollout backed by proactive long-term engineering.",
    details:
      "We orchestrate production deployment, onboarding guidance for your admin and faculty teams, observability monitoring, and ongoing enhancement cycles as your learning business grows.",
    deliverables: ["Production cloud rollout", "Admin & faculty handover", "Ongoing maintenance & iterations"],
  },
];

export interface TestimonialPlaceholder {
  id: string;
  isPlaceholder: true;
  placeholderBadge: string;
  quote: string;
  clientName: string;
  designation: string;
  companyName: string;
  relatedProject: string;
  relatedProjectSlug: string;
}

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: "testimonial-slot-1",
    isPlaceholder: true,
    placeholderBadge: "Client Testimonial Placeholder · Slot 01",
    quote:
      "[Verified client quote placeholder — reserve this editorial slot for an authentic statement from an academic director or coaching founder covering platform launch quality, learner adoption, and collaboration with our engineering team.]",
    clientName: "[Client Full Name]",
    designation: "[Designation, e.g., Director of Academics]",
    companyName: "[Institution / Coaching Organization Name]",
    relatedProject: "Multi-Batch Coaching & Live Test-Prep Platform",
    relatedProjectSlug: "cohort-coaching-lms",
  },
  {
    id: "testimonial-slot-2",
    isPlaceholder: true,
    placeholderBadge: "Client Testimonial Placeholder · Slot 02",
    quote:
      "[Verified client quote placeholder — reserve this editorial slot for a university IT or portal stakeholder describing how unified portal design simplified workflows across students, faculty, and registrars.]",
    clientName: "[Client Full Name]",
    designation: "[Designation, e.g., Head of Digital Learning]",
    companyName: "[University / School Network Name]",
    relatedProject: "Unified Higher-Ed Academic & Faculty Portal",
    relatedProjectSlug: "campus-education-portal",
  },
  {
    id: "testimonial-slot-3",
    isPlaceholder: true,
    placeholderBadge: "Client Testimonial Placeholder · Slot 03",
    quote:
      "[Verified client quote placeholder — reserve this editorial slot for a VP of People, L&D lead, or EdTech founder highlighting custom engineering rigor, architecture reliability, and long-term partnership.]",
    clientName: "[Client Full Name]",
    designation: "[Designation, e.g., VP of Learning & Development]",
    companyName: "[Enterprise / EdTech Company Name]",
    relatedProject: "Workforce Onboarding & Compliance Learning Suite",
    relatedProjectSlug: "enterprise-training-suite",
  },
];

export interface HomeFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: HomeFaqItem[] = [
  {
    id: "launch-timeline",
    question: "How long does it take to launch our custom learning platform?",
    answer:
      "Most organizations launch their first live version in 6 to 10 weeks, depending on whether you need live classrooms, timed mock tests, or multi-branch controls. We break every build into clear two-week milestones so you can see and test real screens early — never waiting months in the dark.",
  },
  {
    id: "ownership-and-fees",
    question: "Will we own the platform, or do we pay monthly per-student fees?",
    answer:
      "You own 100% of your platform, brand, student database, and source code. Unlike rented course apps that charge more every time your student count grows, you never pay us recurring per-student commissions.",
  },
  {
    id: "easy-to-use",
    question: "Can non-technical teachers, staff, and older learners use it easily?",
    answer:
      "Yes — simplicity is our #1 design rule. We design clean screens with large readable text, obvious buttons, and zero cluttered menus so any teacher can upload a lesson or grade homework in a few clicks, and any student can join a class on phone or laptop without needing IT help.",
  },
  {
    id: "migration",
    question: "Can you move our existing courses and students from Moodle or another tool?",
    answer:
      "Yes. Whether your content currently sits in Moodle, Teachable, Thinkific, Google Drive, or Excel sheets, we plan a smooth step-by-step migration for your videos, lessons, student accounts, and past records without interrupting active batches.",
  },
  {
    id: "video-safety",
    question: "How do you keep our recorded lectures and paid courses safe from piracy?",
    answer:
      "Every recorded class is delivered through signed, expiring private links that cannot be shared publicly, paired with optional student watermarking and single-device login rules so only enrolled, paid learners can watch your content.",
  },
  {
    id: "post-launch-support",
    question: "What happens after launch — do you stay available for support and updates?",
    answer:
      "Absolutely. We handle cloud launch, train your teachers and coordinators, monitor performance during busy exam days, and stay on as your long-term technology partner whenever you want new features or integrations.",
  },
];
