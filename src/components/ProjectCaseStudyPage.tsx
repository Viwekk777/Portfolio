import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import { PortfolioMedia } from './PortfolioMedia';

interface ProjectCaseStudyPageProps {
  project: PortfolioProject;
  onBackHome: () => void;
  onInquireService: (serviceName: string) => void;
}

export function ProjectCaseStudyPage({
  project,
  onBackHome,
  onInquireService,
}: ProjectCaseStudyPageProps) {
  return (
    <article
      aria-labelledby="case-study-title"
      className="relative z-10 min-h-screen bg-[#070709]/95 backdrop-blur-sm px-6 pt-28 pb-24 sm:px-10 lg:pt-32 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Navigation Bar inside Case Study */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/90 whitespace-nowrap shrink-0 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Homepage</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Visit {project.liveLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onInquireService(project.serviceMatch)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Request a Similar Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Case Study Hero Summary */}
        <header className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 min-w-0">
            <p className="text-xs tracking-wider text-white/55">
              {project.projectTypeLabel} · Case Study
            </p>
            <h1
              id="case-study-title"
              className="font-heading mt-3 text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.015em] text-white text-balance"
            >
              {project.title} — {project.subtitle}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80">
              {project.caseStudyIntro}
            </p>
          </div>

          <div className="lg:col-span-4 min-w-0 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <p className="text-xs tracking-wider text-white/50">
              Project Metadata
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5">
                <dt className="text-white/50">Live Domain</dt>
                <dd className="text-right">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
                  >
                    {project.liveLabel}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5">
                <dt className="text-white/50">Category</dt>
                <dd className="text-right text-white/85">{project.category}</dd>
              </div>
              <div>
                <dt className="text-white/50">Core Stack</dt>
                <dd className="mt-1 text-xs leading-relaxed text-white/80">
                  {project.stack.join('  ·  ')}
                </dd>
              </div>
            </dl>
          </div>
        </header>

        {/* Primary Above-the-Fold Hero Screenshot */}
        <div className="mt-10">
          <PortfolioMedia asset={project.previewImage} priority />
        </div>

        {/* Structured Case Study Content + Section Navigator */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-start">
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <p className="text-xs tracking-wider text-white/50">
              Case Study Sections
            </p>
            <nav aria-label="Case study sections" className="mt-4">
              <ol className="space-y-2.5 text-xs">
                {project.caseStudySections.map((section) => (
                  <li key={section.number}>
                    <a
                      href={`#cs-${project.id}-${section.number}`}
                      onClick={(event) => {
                        event.preventDefault();
                        document
                          .getElementById(`cs-${project.id}-${section.number}`)
                          ?.scrollIntoView();
                      }}
                      className="flex items-baseline gap-2.5 text-white/65 transition-colors hover:text-white"
                    >
                      <span className="tabular-nums text-white/40">
                        {section.number}
                      </span>
                      <span className="leading-snug">{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="lg:col-span-8 min-w-0 divide-y divide-white/10 border-t border-b border-white/10">
            {project.caseStudySections.map((section) => (
              <section
                key={section.number}
                id={`cs-${project.id}-${section.number}`}
                className="py-8 first:pt-6"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-xs tabular-nums text-white/45">
                    {section.number}
                  </span>
                  <h2 className="font-heading text-xl tracking-[-0.01em] text-white sm:text-2xl">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-white/78">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-white/80"
                      >
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-white/55"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.honestNote && (
                  <div className="mt-4 rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-xs leading-relaxed text-white/65">
                    <span className="font-medium text-white/85">Note: </span>
                    {section.honestNote}
                  </div>
                )}

                {section.screenshots && section.screenshots.length > 0 && (
                  <div
                    className={`mt-6 grid gap-5 ${
                      section.screenshots.length > 1
                        ? 'sm:grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    {section.screenshots.map((shot) => (
                      <PortfolioMedia key={shot.id} asset={shot} />
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Verified Project Screenshot Gallery */}
        {project.screenshotGallery.length > 0 && (
          <section
            aria-labelledby="gallery-heading"
            className="mt-16 border-t border-white/10 pt-14"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs tracking-wider text-white/55">
                  Visual Documentation
                </p>
                <h2
                  id="gallery-heading"
                  className="font-heading mt-2 text-2xl tracking-[-0.01em] text-white sm:text-3xl"
                >
                  {project.title} Live Screenshot Gallery
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-white/55">
                Actual desktop, mobile, and repository captures from the {project.title} build.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-start">
              {project.screenshotGallery.map((shot) => (
                <PortfolioMedia key={shot.id} asset={shot} />
              ))}
            </div>
          </section>
        )}

        {/* Bottom Case Study CTA */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-9">
          <div className="max-w-xl">
            <h2 className="font-heading text-xl text-white sm:text-2xl">
              Planning a similar{' '}
              {project.id === 'nova'
                ? 'WordPress & WooCommerce store'
                : 'custom PHP & MySQL platform'}
              ?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Let&apos;s discuss your business requirements, timeline, and the right technical stack for your site.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/55"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Projects</span>
            </button>
            <button
              type="button"
              onClick={() => onInquireService(project.serviceMatch)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200"
            >
              <span>Discuss a Similar Build</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
