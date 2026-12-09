import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PortfolioProject, SELECTED_PROJECTS } from '../data/portfolioData';

interface WorkSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  onInquireService: (serviceName: string) => void;
}

export function WorkSection({
  onSelectProject,
  onInquireService,
}: WorkSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/88 backdrop-blur-sm px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs tracking-wider text-white/55">Selected Work</p>
            <h2
              id="work-heading"
              className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.01em] text-white text-balance"
            >
              Websites and booking platforms built for clarity and real business use.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            Portfolio builds demonstrating WordPress, WooCommerce storefront architecture, and custom PHP development.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {SELECTED_PROJECTS.map((project) => {
            const isBroken = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/25 sm:p-6"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title} project details`}
                    className="block w-full overflow-hidden rounded-xl border border-white/10 bg-[#111218] text-left focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {!isBroken ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={1280}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-800 px-6 text-center">
                        <div>
                          <p className="font-heading text-xl text-white">
                            {project.title}
                          </p>
                          <p className="mt-1 text-xs text-white/60">
                            {project.category}
                          </p>
                        </div>
                      </div>
                    )}
                  </button>

                  <div className="mt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-[0.01em] text-white/55">
                      <span>{project.category}</span>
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
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center rounded-full border border-white/20 px-4 py-2 text-xs text-white/85 whitespace-nowrap shrink-0 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    View Case Study
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquireService(project.serviceMatch)}
                    className="inline-flex min-h-[40px] items-center px-2 py-2 text-xs text-white/65 underline underline-offset-4 decoration-white/25 whitespace-nowrap shrink-0 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-white"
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
