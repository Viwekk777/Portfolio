import { CORE_STACK, PORTFOLIO_IDENTITY } from '../data/portfolioData';

interface AboutSectionProps {
  onStartProject: () => void;
}

export function AboutSection({ onStartProject }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/92 backdrop-blur-sm px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-wider text-white/55">About Me</p>
            <h2
              id="about-heading"
              className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.01em] text-white text-balance"
            >
              An independent web developer focused on clarity, reliability, and search readiness.
            </h2>

            <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-white/75">
              <p>
                I&apos;m {PORTFOLIO_IDENTITY.name}, a freelance web developer and designer working with businesses that need dependable websites, clean e-commerce experiences, and search-friendly foundations without agency overhead.
              </p>
              <p>
                My focus is straightforward: build websites that communicate clearly, work smoothly on every screen size, load reliably, and give prospective customers an effortless way to buy or get in touch.
              </p>
              <p>
                From custom WordPress and WooCommerce storefronts to Elementor redesigns, custom PHP and MySQL workflows, and technical SEO &amp; GEO optimization, I handle design and implementation directly with clear communication from start to handover.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[44px] items-center rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
              >
                Discuss Your Website
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <p className="text-xs tracking-wider text-white/55">
              Working Approach
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Every project is handled directly—from initial planning and responsive layout design to WordPress, WooCommerce, or custom PHP implementation and SEO readiness—so nothing gets lost between handoffs.
            </p>
          </div>
        </div>

        {/* Animated Tech Stack moving Left to Right and back */}
        <div className="mt-16 border-t border-b border-white/10 py-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="text-xs tracking-wider text-white/55">
              Tech Stack &amp; Capabilities
            </h3>
            <span className="text-xs text-white/40">
              WordPress · WooCommerce · Custom PHP · SEO
            </span>
          </div>

          <div
            className="stack-viewport w-full overflow-hidden py-2"
            aria-label="Core technologies and disciplines"
          >
            <ul className="stack-track flex items-center gap-6 sm:gap-9">
              {CORE_STACK.map((tech, index) => (
                <li
                  key={tech}
                  className="flex items-center gap-6 sm:gap-9 whitespace-nowrap shrink-0"
                >
                  <span className="font-heading text-xl tracking-[-0.01em] text-white/90 sm:text-2xl">
                    {tech}
                  </span>
                  {index < CORE_STACK.length - 1 && (
                    <span
                      className="text-sm text-white/30"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
