import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative z-10 flex min-h-[88svh] flex-col justify-center px-6 pb-16 pt-32 sm:px-10 lg:min-h-[92svh]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-4xl">
          <p className="mb-6 inline-flex rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs tracking-wide text-white/80 backdrop-blur-sm sm:text-sm">
            {PORTFOLIO_IDENTITY.roleSummary}
          </p>
          <h1
            id="hero-heading"
            className="font-heading max-w-4xl text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.04] tracking-[-0.045em] text-white text-balance"
          >
            I build fast, clean websites—hand-coded or on WordPress.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
            From simple HTML, CSS, JavaScript &amp; PHP sites to WooCommerce
            stores, LMS platforms, and custom MySQL web apps—with basic SEO,
            speed, and security built in.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('#contact');
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#070709] transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('#work');
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm text-white transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View My Work
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-8 text-xs text-white/55">
            Based in Nepal (UTC+5:45) · Working with local &amp; international
            clients · Replies within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}
