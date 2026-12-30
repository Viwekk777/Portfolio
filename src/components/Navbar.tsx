import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';

interface NavbarProps {
  onNavigateSection: (href: string) => void;
}

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
    document
      .querySelector<HTMLElement>('#mobile-nav-overlay a[href]')
      ?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
      if (event.key === 'Tab') {
        const overlay = document.getElementById('mobile-nav-overlay');
        const focusable = overlay?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    if (mobileOpen) menuButtonRef.current?.focus();
    setMobileOpen(false);
    onNavigateSection(href);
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
              className="hidden md:inline-flex min-h-10 items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-[#070709] transition-colors duration-200 hover:bg-neutral-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Start a Project
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden relative flex h-11 w-11 items-center justify-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
        aria-modal={mobileOpen ? 'true' : undefined}
        role="dialog"
        aria-label="Mobile navigation menu"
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
              Start a Project
            </a>
          </nav>

          <p className="border-t border-white/10 pt-6 text-sm text-white/55">
            Based in Nepal · UTC+5:45
          </p>
        </div>
      </div>
    </>
  );
}
