# LMS Development & Education Technology Marketing Website

A modern, editorial B2B marketing, portfolio, and lead-generation website built for a **custom Learning Management System (LMS) development and education technology studio**.

Designed with soft lime-and-white surfaces, carefully selected pastel accents, crisp `Sora` / `DM Sans` / `Instrument Serif` typography, plain-English readability across age groups, and smooth GPU-composited GSAP + Framer Motion interactions that respect `prefers-reduced-motion`.

---

## Highlights & Interactive Sections

- **Hero & Product Preview** — Centered editorial hero with floating visual accents, compact embedded navigation bar, and an interactive LMS dashboard preview switcher (`Platform`, `Student Experience`, `Instructor`, `Administration`, `Analytics`).
- **Technology Strip & Editorial Marquees** — Open-ecosystem engineering stack showcase plus continuous horizontal ribbon and curved SVG wave marquees.
- **Interactive Platform Showcase** — Four selectable role perspectives with bespoke GSAP-animated conceptual SVG architecture scenes (*Student Momentum Architecture*, *Curriculum & Rubric Pipeline*, *Multi-Campus Governance Core*, *Cohort Outcomes Intelligence*).
- **What We Build (Services)** — Asymmetric editorial grid for the four core practices (*Custom LMS Development*, *Education Portal Development*, *Corporate Training LMS*, *EdTech SaaS Development*) pairing Storyset-style animated illustrations with a custom GSAP-animated SaaS visual.
- **Industries We Serve — Orbit + Storytelling Chapters**
  - **Scroll-Driven Circular Image Orbit** (`IndustriesOrbitStage`) — Six editorial sector photographs orbit the central headline on scroll, converge into a fanned stack, and settle into a clickable gallery.
  - **Six Chapters of Transformation** (`AccordionGallery`) — Photo-free pure-color editorial book-spine accordion cards revealing bespoke **Before → After** animated vector transformation stories synced with the orbit above.
- **Our Work (Featured Showcases)** — Three distinct light-pastel cards (**Soft Green `#E8F7C8`**, **Soft Lavender `#EFE3FD`**, **Soft Cyan `#DCF4F7`**) driven by stepped sticky CSS + GSAP `ScrollTrigger` stacking, complete with drop-in replaceable `16:10` desktop and desktop+mobile screenshot slots mirrored on `/work/[slug]`.
- **Capabilities & Integrations Hub** — Compact 3-tab interactive stage (*Teaching & Live Video*, *Exams & Certificates*, *Payments, Security & Tools*) paired with a plug-and-play ecosystem & safeguard panel.
- **Why Own Your Platform + 3-Click Scope Estimator** — Clear *Rented Off-the-Shelf LMS vs. Your Own Custom LMS* comparison followed by an interactive 15-second scope planner that computes a recommended build, launch timeline, and pre-fills the inquiry dialog.
- **Editorial Zig-Zag Development Process Journey** — Sticky left introduction with a live clickable `01 → 05` stepper, alternating zig-zag phase panels, dynamically measured scroll-drawn S-wave SVG path, and 5 bespoke phase visuals (*Strategy Board*, *Wireframe & System Blueprint*, *Modular Code & Services*, *QA Verification Matrix*, *Deployment & Monitoring Console*).
- **Client Testimonials** — Asymmetric editorial portrait stack + matte charcoal quote folio with calm 9-second auto-advance, pause/play toggle, and keyboard-accessible controls (explicitly labeled as replaceable placeholders).
- **Insights & Resources** — Focused 3-card preview on the homepage paired with a dedicated filterable `/insights` archive page.
- **Common Questions (FAQ)** — Plain-English 6-question Radix accordion covering launch timelines, full ownership, ease of use, course migration, video safety, and ongoing support.
- **Unified Soft-Green Closing CTA & Footer** — Seamless `#E8F7C8` footer featuring a transparent, play-once animated webinar illustration (`Webinar-transparent.webp`), direct **Call / WhatsApp / Email / Book a Free Call** controls, navigation directory, and legal links.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js `16.5.3` (App Router, Turbopack, Cache Components) |
| Language & UI | React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3` |
| Component System | `shadcn/ui` (`radix-ui`), `class-variance-authority`, `lucide-react`, `sonner` |
| Animation | GSAP `3.15.1` (`ScrollTrigger`, `@gsap/react`), Framer Motion `15.0.3` |
| Typography | `Sora` (Display), `DM Sans` (Body & UI), `Instrument Serif` (Editorial Accent) via `next/font/google` |

---

## Routes

| Route | Purpose |
|---|---|
| `/` | Complete landing page |
| `/about` | Studio overview and principles |
| `/contact` | Full project inquiry page |
| `/services/[slug]` | Dedicated service detail pages (4 practices) |
| `/work/[slug]` | Case study detail pages with replaceable image slots (3 showcases) |
| `/insights` | Filterable Insights & Guides archive |
| `/insights/[slug]` | Full editorial article pages (5 guides) |
| `/privacy` | Privacy Policy |
| `/terms` | Terms and Conditions |

---

## Project Structure

```text
src/
├── app/                      # Next.js App Router pages, layout & global tokens
│   ├── globals.css           # Palette, typography scale, surfaces & motion utilities
│   ├── layout.tsx            # Google fonts & root metadata
│   ├── page.tsx              # Homepage section composition
│   ├── about/
│   ├── contact/
│   ├── insights/             # /insights archive & /insights/[slug]
│   ├── privacy/
│   ├── services/[slug]/
│   ├── terms/
│   └── work/[slug]/
├── components/
│   ├── contact/              # Inquiry modal context, dialog & form
│   ├── hero/                 # Hero floating elements
│   ├── layout/               # SiteHeader, SiteFooter, FooterConnectCta, InnerPageShell
│   ├── mockups/              # Conceptual visuals, placeholders & phase diagrams
│   ├── sections/             # Homepage & archive section components
│   ├── shared/               # AccordionGallery, marquees, BrandLogo, SectionHeader
│   └── ui/                   # Customized shadcn/ui primitives
└── data/                     # Structured content modules
    ├── capabilities.ts
    ├── company.ts            # Tech stack, process phases, testimonials & FAQs
    ├── industries.ts
    ├── insights.ts
    ├── navigation.ts         # Brand identity, nav items, phone/WhatsApp/email
    ├── platform-views.ts
    ├── projects.ts           # Featured showcases & drop-in screenshot fields
    └── services.ts
```

---

## Getting Started

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev      # Start Next.js development server
npm run build    # Create optimized production build
npm run start    # Serve the production build locally
npm run lint     # Run ESLint checks
npx tsc --noEmit # Run TypeScript type checking
```

---

## Pre-Launch Customization Checklist

This codebase intentionally avoids fabricating client names, testimonials, metrics, or live contact details. Before launching publicly, replace the clearly marked placeholders in three files:

1. **Brand, Contact & Social Links** — [`src/data/navigation.ts`](src/data/navigation.ts)
   - Update `SITE_BRAND.name`, `legalName`, `domain`, `contactEmail`, `contactPhone`, `whatsappHref`, `location`, and `SOCIAL_LINKS`.
2. **Case Study Screenshots & Outcomes** — [`src/data/projects.ts`](src/data/projects.ts)
   - Drop real PNG/WebP screenshots into `public/images/projects/` and set `previewImage` (and `mobilePreviewImage` for Project 03). Both the homepage **Our Work** cards and `/work/[slug]` pages update automatically.
   - Replace `isSamplePlaceholder` labels and `replaceableOutcomeNote` with approved client details and verified results.
3. **Client Testimonials** — [`src/data/company.ts`](src/data/company.ts)
   - Replace `TESTIMONIAL_PLACEHOLDERS` with approved client quotes, names, designations, and portrait photos.

---

## Deployment

Build and verify locally before deploying:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Deploy directly to [Vercel](https://vercel.com/) or any Node.js `20+` hosting platform that supports Next.js `16` App Router.
