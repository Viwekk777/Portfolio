import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireService: (serviceName: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onInquireService,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0d11] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0c0d11]/95 px-6 py-4 backdrop-blur-sm">
          <div className="text-xs tracking-wide text-white/60">
            {project.category}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} project details`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121319]">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={1280}
              height={720}
              decoding="async"
              referrerPolicy="no-referrer"
              className="aspect-video w-full object-cover"
            />
          </div>

          <div className="mt-7">
            <h3
              id="project-modal-title"
              className="font-heading text-2xl tracking-tight text-white sm:text-3xl"
            >
              {project.title} — {project.subtitle}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/75">
              {project.summary}
            </p>
          </div>

          <div className="mt-7 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-medium tracking-wider text-white/50">
                Client Problem Addressed
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {project.clientProblem}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-medium tracking-wider text-white/50">
                Implementation Approach
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {project.solutionOverview}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-6">
            <h4 className="text-xs font-medium tracking-wider text-white/50">
              Key Deliverables
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-white/80"
                >
                  <span className="mr-2 text-white/40" aria-hidden="true">
                    ·
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <p className="text-xs text-white/55">
              Technologies: {project.stack.join('  ·  ')}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>{project.liveLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquireService(project.serviceMatch);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Request a Similar Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
