import { PORTFOLIO_IDENTITY, PROFILE_PHOTO } from '../data/portfolioData';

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
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7 min-w-0">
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

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p className="text-xs tracking-wider text-white/55">
                Working Approach &amp; Direct Contact
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Every project is handled directly—from initial planning and responsive layout design to WordPress, WooCommerce, or custom PHP implementation and SEO readiness—so nothing gets lost between handoffs.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-xs text-white/65">
                <span>
                  Website:{' '}
                  <a
                    href={`https://${PORTFOLIO_IDENTITY.brand}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 underline underline-offset-4 decoration-white/30 hover:decoration-white"
                  >
                    {PORTFOLIO_IDENTITY.brand}
                  </a>
                </span>
                <span>
                  Email:{' '}
                  <a
                    href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                    className="text-white/90 underline underline-offset-4 decoration-white/30 hover:decoration-white"
                  >
                    {PORTFOLIO_IDENTITY.email}
                  </a>
                </span>
              </div>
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

          <div className="lg:col-span-5 min-w-0">
            <figure className="mx-auto max-w-md overflow-hidden rounded-2xl border border-white/12 bg-[#0d0e13]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={PROFILE_PHOTO.src}
                  alt={PROFILE_PHOTO.alt}
                  width={PROFILE_PHOTO.width}
                  height={PROFILE_PHOTO.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
