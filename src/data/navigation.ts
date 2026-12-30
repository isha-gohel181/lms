export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const SITE_BRAND = {
  name: "Your Brand",
  legalName: "Your Brand",
  domain: "yourbrand-lms.app",
  tagline: "Custom LMS Development · Education Technology · Digital Learning",
  shortIntro:
    "An engineering and product design studio building custom Learning Management Systems, education portals, and scalable EdTech platforms for institutions and learning businesses.",
  contactEmail: "hello@yourbrand.example",
  contactPhone: "+1 (555) 010-2400",
  contactPhoneHref: "tel:+15550102400",
  whatsappLabel: "WhatsApp Us",
  whatsappHref:
    "https://wa.me/15550102400?text=Hello%2C%20I%27d%20like%20to%20discuss%20building%20an%20LMS%20platform.",
  contactNote: "Placeholder studio contact — update with your active phone, WhatsApp, and email before launch.",
  location: "Remote-First Engineering Studio (Placeholder Location)",
  availability: "Accepting Q1–Q2 custom platform engagements",
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/#services", hasDropdown: true },
  { label: "Solutions", href: "/#platform" },
  { label: "Industries", href: "/#industries" },
  { label: "Our Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Services",
    links: [
      { label: "Custom LMS Development", href: "/services/custom-lms-development" },
      { label: "Education Portal Development", href: "/services/education-portal-development" },
      { label: "Corporate Training LMS", href: "/services/corporate-training-lms" },
      { label: "EdTech SaaS Development", href: "/services/edtech-saas-development" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Coaching Institutes", href: "/#industries" },
      { label: "Schools & Universities", href: "/#industries" },
      { label: "Online Academies", href: "/#industries" },
      { label: "Corporate Training", href: "/#industries" },
      { label: "EdTech Startups", href: "/#industries" },
      { label: "Professional Training", href: "/#industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Work", href: "/#work" },
      { label: "About Us", href: "/about" },
      { label: "Development Process", href: "/#process" },
      { label: "Insights & Resources", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com", placeholder: true },
  { label: "GitHub", href: "https://github.com", placeholder: true },
  { label: "X", href: "https://x.com", placeholder: true },
] as const;
