import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { PortfolioProject, SELECTED_PROJECTS } from '../data/portfolioData';
import { buildCaseStudyHash } from '../utils/caseStudyRouting';
import { PortfolioMedia } from './PortfolioMedia';

interface WorkSectionProps {
  onOpenCaseStudy: (project: PortfolioProject) => void;
  onInquireService: (serviceName: string) => void;
}

export function WorkSection({
  onOpenCaseStudy,
  onInquireService,
}: WorkSectionProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/88 backdrop-blur-sm px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl min-w-0">
            <p className="text-xs tracking-wider text-white/55">
              Selected Projects
            </p>
            <h2
              id="work-heading"
              className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.01em] text-white text-balance"
            >
              Websites and web applications built for real business workflows.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            Explore each dedicated case study for architectural context, technical decisions, and real product screenshots, or visit the live sites directly.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {SELECTED_PROJECTS.map((project, index) => {
            const caseStudyHref = buildCaseStudyHash(project.id);
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/25 sm:p-6 min-w-0"
              >
                <div className="min-w-0">
                  <a
                    href={caseStudyHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCaseStudy(project);
                    }}
                    aria-label={`Open ${project.title} full case study`}
                    className="block rounded-xl focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <PortfolioMedia
                      asset={project.previewImage}
                      priority={index === 0}
                      showCaption={false}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                    />
                  </a>

                  <div className="mt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-[0.01em] text-white/55">
                      <span>{project.projectTypeLabel}</span>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white/75 underline underline-offset-4 decoration-white/30 transition-colors hover:text-white hover:decoration-white"
                      >
                        <span>{project.liveLabel}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                    <h3 className="font-heading mt-2 text-2xl tracking-[-0.01em] text-white">
                      {project.title} — {project.subtitle}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                      {project.summary}
                    </p>
                    <p className="mt-4 text-xs leading-relaxed tracking-[0.01em] text-white/55">
                      {project.stack.join('  ·  ')}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <a
                    href={caseStudyHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCaseStudy(project);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs text-white/90 whitespace-nowrap shrink-0 transition-colors hover:border-white/55 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onInquireService(project.serviceMatch)}
                    className="inline-flex min-h-[42px] items-center px-2 py-2 text-xs text-white/65 underline underline-offset-4 decoration-white/25 whitespace-nowrap shrink-0 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    Build Similar
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
