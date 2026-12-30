import { TECHNOLOGY_STACK, type TechnologyItem } from "@/data/company";

function TechLogoMark({ id }: { id: TechnologyItem["id"] }) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 16V8.5L16.8 18.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5V13.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 10.5H12.5M10 10.5V16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16.5 11.4C16.1 10.8 15.5 10.5 14.8 10.5C13.8 10.5 13.2 11.1 13.2 11.9C13.2 12.8 14 13.1 15 13.4C16 13.7 16.8 14 16.8 15C16.8 15.9 16 16.5 14.9 16.5C14 16.5 13.3 16.1 12.9 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.5 14.5V9.5L14.5 14.5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 6.5V17.5C5 19.16 8.13 20.5 12 20.5C15.87 20.5 19 19.16 19 17.5V6.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 12C5 13.66 8.13 15 12 15C15.87 15 19 13.66 19 12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path d="M12 3C15.8 6.8 17.5 10.6 17.5 13.7C17.5 17 15 19.5 12 20.5C9 19.5 6.5 17 6.5 13.7C6.5 10.6 8.2 6.8 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 8.5V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path d="M6.8 14.5H17.4C19.4 14.5 21 13 21 11.1C21 9.3 19.6 7.9 17.8 7.8C17.2 5.5 15.1 4 12.6 4C9.7 4 7.4 6.2 7.2 9C5.3 9.2 3.8 10.8 3.8 12.7C3.8 13.8 5.1 14.5 6.8 14.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5.5 18.2C8.8 20.2 14.6 20.4 18.8 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17.2 17.4L19.2 17.8L18.4 19.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "moodle":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path d="M3.5 9.2L12 5L20.5 9.2L12 13.4L3.5 9.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M7 11.2V16.2C7 17.6 9.2 18.8 12 18.8C14.8 18.8 17 17.6 17 16.2V11.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20.5 9.2V14.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "payments":
      return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <rect x="3" y="5.5" width="18" height="13" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 10H21" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 14.5H11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function TechnologyStripSection() {
  const repeated = [...TECHNOLOGY_STACK, ...TECHNOLOGY_STACK];

  return (
    <section
      aria-labelledby="tech-strip-heading"
      className="px-2.5 py-6 sm:px-5 sm:py-14 lg:px-7"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[22px] border border-border bg-surface/85 px-4 py-7 sm:rounded-[26px] sm:px-10 sm:py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <span className="type-eyebrow text-ink-muted">Engineering Stack</span>
            <h2
              id="tech-strip-heading"
              className="font-heading text-xl font-medium tracking-[-0.025em] text-ink sm:text-2xl"
            >
              Technology behind better learning.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ink-muted sm:text-right">
            Built on proven, open-ecosystem frameworks, cloud video pipelines, Moodle / LTI
            standards, and global payment gateways.
          </p>
        </div>

        {/* Continuous Subtle Marquee Strip */}
        <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <div className="animate-tech-marquee gap-3">
            {repeated.map((tech, idx) => (
              <div
                key={`${tech.id}-${idx}`}
                className="group flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-surface-warm px-4 py-3 transition-colors hover:border-border-strong hover:bg-canvas"
              >
                <span className="flex size-9 items-center justify-center rounded-xl border border-border bg-surface text-ink transition-colors group-hover:bg-lime">
                  <TechLogoMark id={tech.id} />
                </span>
                <div className="flex flex-col pr-1">
                  <span className="font-heading text-sm font-medium tracking-[-0.015em] text-ink">
                    {tech.name}
                  </span>
                  <span className="text-[0.68rem] text-ink-muted">{tech.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
