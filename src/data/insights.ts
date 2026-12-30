export interface InsightSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface InsightArticle {
  slug: string;
  category:
    | "Custom LMS Development"
    | "Education Technology"
    | "Online Learning Platforms"
    | "LMS Features"
    | "Digital Education Transformation";
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  visualVariant: "architecture" | "cohort" | "assessment" | "transformation" | "saas";
  featured?: boolean;
  keyTakeaways: string[];
  body: InsightSection[];
}

export const INSIGHTS_DATA: InsightArticle[] = [
  {
    slug: "build-vs-buy-custom-lms-architecture",
    category: "Custom LMS Development",
    title: "Build vs. Buy: When an Education Business Outgrows Off-the-Shelf LMS Tools",
    excerpt:
      "A practical engineering framework for evaluating total cost of ownership, pedagogical flexibility, per-seat pricing cliffs, and source-code ownership before commissioning a custom LMS.",
    publishedAt: "December 2026",
    readTime: "7 min read",
    visualVariant: "architecture",
    featured: true,
    keyTakeaways: [
      "Per-active-learner SaaS fees compound rapidly once institutions cross multi-cohort scale.",
      "Pedagogical differentiation — custom exams, live batches, or hybrid billing — is where rigid templates break first.",
      "Modular custom architecture lets you start lean with core workflows and expand cleanly over years.",
    ],
    body: [
      {
        heading: "The Hidden Ceiling of Generic Course Platforms",
        paragraphs:
          [
            "Early-stage academies and coaching programs rightly start on hosted course tools to validate demand quickly. Problems surface once enrollment grows: batch schedules become bespoke, assessments demand custom negative-marking or rubric logic, and operations teams spend hours reconciling spreadsheets outside the LMS.",
            "When an organization begins duct-taping five separate SaaS subscriptions just to run a single cohort, software stops accelerating teaching and starts dictating what educators are allowed to build.",
          ],
      },
      {
        heading: "Evaluating Architectural Readiness",
        paragraphs:
          [
            "Commissioning a custom LMS pays off most clearly when three signals converge: recurring per-seat SaaS costs erode margin, your brand experience is a competitive moat, and you require tight integrations with existing billing, CRM, SIS, or live video workflows.",
          ],
        callout:
          "Rule of thumb: If your operations team maintains shadow spreadsheets to work around your LMS every week, the platform is already costing more than its subscription invoice.",
      },
      {
        heading: "Designing for Phased Delivery Instead of Monolithic Rewrites",
        paragraphs:
          [
            "A well-engineered custom platform does not try to build fifty speculative modules on day one. Starting with a crisp domain model — Users & Roles, Catalog & Cohorts, Delivery & Assessments, and Billing/Reporting — delivers an immediately usable v1 while preserving clean boundaries for mobile apps and analytics later.",
          ],
      },
    ],
  },
  {
    slug: "designing-calm-learner-dashboards",
    category: "Online Learning Platforms",
    title: "Why Calm Interface Architecture Drives Higher Course Completion",
    excerpt:
      "Overloaded dashboards exhaust learners before the lesson begins. Here is how clear hierarchy, unambiguous next actions, and focused lesson players elevate digital learning.",
    publishedAt: "November 2026",
    readTime: "5 min read",
    visualVariant: "cohort",
    keyTakeaways: [
      "Every learner dashboard should answer one immediate question: what is my exact next step today?",
      "Separating course consumption from administrative clutter measurably reduces cognitive friction.",
      "Responsive parity between desktop study sessions and mobile quick-reviews sustains weekly momentum.",
    ],
    body: [
      {
        heading: "Clarity Over Gamification Clutter",
        paragraphs:
          [
            "Many online learning platforms try to solve engagement by layering badges, popups, and dense widget grids over an unintuitive navigation tree. Serious learners — whether preparing for exams or completing enterprise certifications — respond far better to calm clarity.",
            "A clear resume-lesson anchor, legible syllabus tree, and honest progress indicators respect the learner's attention and remove friction between logging in and starting study.",
          ],
      },
      {
        heading: "Structuring the Multi-Role Surface",
        paragraphs:
          [
            "Good EdTech UX separates mental models cleanly: students need chronological momentum, instructors need batch visibility and rapid grading queues, and administrators need structured oversight across cohorts and finances.",
          ],
      },
    ],
  },
  {
    slug: "modern-lms-assessment-engine-patterns",
    category: "LMS Features",
    title: "Engineering Reliable Online Assessments, Question Banks, and Proctoring Flows",
    excerpt:
      "Behind every high-stakes online test lies resilient autosave, deterministic timing, fair randomization, and instant diagnostic analytics for students and faculty.",
    publishedAt: "October 2026",
    readTime: "6 min read",
    visualVariant: "assessment",
    keyTakeaways: [
      "Server-authoritative timers and debounced answer persistence protect learners on unstable connections.",
      "Tagging questions by topic and difficulty unlocks actionable mastery analytics after every attempt.",
      "Separating auto-graded items from rubric-graded subjective answers streamlines faculty review.",
    ],
    body: [
      {
        heading: "Designing for Real-World Network Conditions",
        paragraphs:
          [
            "High-stakes exams expose weak engineering immediately. If a student's connection drops for fifteen seconds mid-test, answers should queue locally, sync automatically upon reconnect, and honor server-verified elapsed time without data loss.",
          ],
      },
      {
        heading: "From Raw Scores to Diagnostic Feedback",
        paragraphs:
          [
            "A numeric percentage rarely tells a student what to study next. Structuring question banks with syllabus taxonomy tags allows the LMS to surface topic-level accuracy, time-per-question patterns, and targeted revision modules automatically.",
          ],
      },
    ],
  },
  {
    slug: "unifying-campus-systems-lti-sso",
    category: "Digital Education Transformation",
    title: "Modernizing Institutional Learning Without Ripping Out Legacy Campus Systems",
    excerpt:
      "How schools and universities pair modern React portals with existing Moodle instances, SIS records, and SAML 2.0 Single Sign-On for low-risk digital transformation.",
    publishedAt: "September 2026",
    readTime: "6 min read",
    visualVariant: "transformation",
    keyTakeaways: [
      "Strangler-fig modernization lets institutions launch a unified student portal while keeping core SIS records intact.",
      "LTI 1.3 and SAML 2.0 / OIDC prevent password fatigue and preserve institutional security policies.",
      "Incremental rollouts by department de-risk faculty onboarding.",
    ],
    body: [
      {
        heading: "Bridging Modern UX and Proven Institutional Records",
        paragraphs:
          [
            "Replacing a decades-old university backend overnight is rarely realistic. Instead, institutions achieve transformative results by introducing a cohesive modern portal layer connected via clean APIs, LTI 1.3 launches, and identity federation.",
          ],
      },
      {
        heading: "Governance Built for Multi-Campus Scale",
        paragraphs:
          [
            "Hierarchical role-based permissions ensure registrars, department chairs, teaching assistants, and students each see strictly what they need — maintaining auditability without slowing academic teams.",
          ],
      },
    ],
  },
  {
    slug: "multi-tenant-edtech-saas-foundations",
    category: "Education Technology",
    title: "Architectural Foundations for Multi-Tenant EdTech SaaS Platforms",
    excerpt:
      "Tenant isolation, custom domains, white-label theming, and seat-based billing patterns that separate durable EdTech startups from fragile prototypes.",
    publishedAt: "August 2026",
    readTime: "8 min read",
    visualVariant: "saas",
    keyTakeaways: [
      "Model tenant boundaries explicitly at the database and authorization layer from sprint one.",
      "Design theming tokens cleanly so every institutional tenant can apply brand identity safely.",
      "Decouple entitlement checks from raw payment provider webhooks to keep enterprise invoicing flexible.",
    ],
    body: [
      {
        heading: "Getting Multi-Tenancy Right Early",
        paragraphs:
          [
            "Retrofitting multi-tenancy onto a single-tenant LMS is one of the costliest refactors an EdTech startup can face. Establishing explicit organization scoping across queries, storage buckets, and authentication tokens protects customer data and accelerates enterprise sales.",
          ],
      },
      {
        heading: "Flexible Commercialization Models",
        paragraphs:
          [
            "Education buyers purchase in diverse ways — annual institutional licenses, active-seat tiers, per-cohort bundles, or marketplace revenue shares. Modeling entitlements separately from checkout logic lets product teams evolve pricing without rewriting application guards.",
          ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS_DATA.find((article) => article.slug === slug);
}
