import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';

interface NavbarProps {
  onNavigateSection: (href: string) => void;
}

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Stack', href: '#stack' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copiedInMenu, setCopiedInMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigateSection(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_IDENTITY.email);
      setCopiedInMenu(true);
      setTimeout(() => setCopiedInMenu(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#070709]/80 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4 sm:px-10 md:py-5">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="font-heading text-[17px] font-medium tracking-[-0.015em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {PORTFOLIO_IDENTITY.brand}
          </a>

          {/* Zone 2: Center Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[14px] text-white/75"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA / Mobile Hamburger */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="hidden md:inline-block text-[14px] font-medium text-white underline underline-offset-4 decoration-white/60 transition-colors duration-200 hover:decoration-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Let&apos;s talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden relative flex h-11 w-11 items-center justify-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="sr-only">
                {mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              </span>
              <span className="relative flex h-4 w-5 flex-col justify-between">
                <span
                  className={`block h-[1.5px] w-full bg-white transition-transform duration-300 ease-out origin-center ${
                    mobileOpen ? 'translate-y-[7.25px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-white transition-opacity duration-200 ${
                    mobileOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-white transition-transform duration-300 ease-out origin-center ${
                    mobileOpen ? '-translate-y-[7.25px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen dark mobile navigation overlay */}
      <div
        id="mobile-nav-overlay"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 md:hidden bg-[#070709]/95 backdrop-blur-md transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="font-heading text-3xl tracking-tight text-white/90 transition-colors hover:text-white py-1"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="mt-2 inline-flex w-fit items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-[#070709]"
            >
              Let&apos;s talk
            </a>
          </nav>

          <div className="border-t border-white/10 pt-6">
            <p className="text-xs text-white/55 mb-3">Direct Inquiry</p>
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-4 py-2.5 text-sm text-white hover:border-white/50"
            >
              <span>{PORTFOLIO_IDENTITY.email}</span>
              {copiedInMenu ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
              )}
              {copiedInMenu && <span className="text-xs text-emerald-400">Copied</span>}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
