import { PORTFOLIO_IDENTITY } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#070709] px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-sm text-white">
            {PORTFOLIO_IDENTITY.brand}
          </p>
          <p className="mt-1 text-xs text-white/50">
            &copy; {year} {PORTFOLIO_IDENTITY.name}. WordPress, WooCommerce, Web Design &amp; SEO.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-white/65">
          <a href="#services" className="hover:text-white transition-colors">
            Services
          </a>
          <a href="#work" className="hover:text-white transition-colors">
            Work
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
          <a
            href={`mailto:${PORTFOLIO_IDENTITY.email}`}
            className="text-white/85 hover:text-white transition-colors"
          >
            {PORTFOLIO_IDENTITY.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
