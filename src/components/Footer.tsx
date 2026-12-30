import { PORTFOLIO_IDENTITY } from '../data/portfolioData';

interface FooterProps {
  onNavigateSection: (href: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const year = new Date().getFullYear();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigateSection(href);
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#070709] px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-sm text-white">
            {PORTFOLIO_IDENTITY.brand}
          </p>
          <p className="mt-1 text-xs text-white/50">
            &copy; {year} {PORTFOLIO_IDENTITY.name}. {PORTFOLIO_IDENTITY.roleSummary}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-white/65">
          <a
            href="#services"
            onClick={(e) => handleNav(e, '#services')}
            className="hover:text-white transition-colors"
          >
            Services
          </a>
          <a
            href="#work"
            onClick={(e) => handleNav(e, '#work')}
            className="hover:text-white transition-colors"
          >
            Work
          </a>
          <a
            href="#process"
            onClick={(e) => handleNav(e, '#process')}
            className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Process
          </a>
          <a
            href="#about"
            onClick={(e) => handleNav(e, '#about')}
            className="hover:text-white transition-colors"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            className="hover:text-white transition-colors"
          >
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
