import {
  CREDENTIAL_HIGHLIGHTS,
  EXPERIENCE_ITEMS,
  STACK_CATEGORIES,
} from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-section-sm lg:py-section-lg border-b border-outline-subtle bg-canvas dark:bg-night-canvas transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-8 lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        <div className="lg:col-span-4">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-canvas mb-gutter-sm">
            Experience
          </h2>
          <p className="font-body text-body-md text-text-secondary text-pretty">
            Production debugging, LLM dataset pipelines, and database performance work across three internships.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col divide-y divide-outline-subtle border-t border-b border-outline-subtle">
          {EXPERIENCE_ITEMS.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="py-gutter-md lg:py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-md"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-label-sm text-accent tabular-nums">
                  <span className="lg:hidden">
                    {item.shortPeriod} · {item.shortCompany}
                  </span>
                  <span className="hidden lg:inline">{item.period}</span>
                </p>
                <h3 className="font-title text-title-lg text-on-canvas mt-gutter-xs">
                  {item.role}
                </h3>
                <p className="hidden lg:block font-body text-body-md text-text-muted">
                  {item.company}
                </p>
              </div>
              <div className="lg:col-span-8">
                <p className="font-body text-body-md text-text-secondary">
                  <span className="lg:hidden">{item.shortDescription}</span>
                  <span className="hidden lg:inline">{item.description}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsAndCredentialsSection() {
  return (
    <section
      id="skills"
      className="py-section-sm lg:py-section-lg border-b border-outline-subtle bg-canvas dark:bg-night-canvas transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-8 lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-canvas">
            Technical Stack
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
            {STACK_CATEGORIES.map((category) => (
              <div
                key={category.title}
                className="rounded border border-outline-subtle bg-surface-container-low p-gutter-md"
              >
                <h3 className="font-mono text-label-sm text-accent mb-gutter-sm">
                  {category.title}
                </h3>
                <p className="font-body text-body-md text-text-secondary">
                  {category.items}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-canvas">
            Credentials
          </h2>
          <div className="rounded border border-outline-subtle bg-surface-container-low p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
            <div>
              <p className="font-mono text-label-sm text-accent">EDUCATION</p>
              <p className="font-title text-title-lg text-on-surface-container-low mt-gutter-xs">
                B.Tech Computer Engineering
              </p>
              <p className="font-body text-body-md text-text-secondary tabular-nums">
                AISSMS IOIT, Pune · 2023–2027 · CGPA 7.42/10
              </p>
            </div>
            <div className="border-t border-outline-subtle pt-gutter-md flex flex-col gap-gutter-sm">
              <p className="font-mono text-label-sm text-accent">HIGHLIGHTS</p>
              {CREDENTIAL_HIGHLIGHTS.map((highlight) => (
                <p
                  key={highlight}
                  className="font-body text-body-md text-text-secondary tabular-nums"
                >
                  {highlight}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
