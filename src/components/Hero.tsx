import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useTypewriter } from '../hooks/useTypewriter';

interface HeroCta {
  label: string;
  href: string;
}

const HERO_CTAS: HeroCta[] = [
  { label: 'View My Work', href: '#work' },
  { label: 'Explore My Services', href: '#services' },
  { label: 'About Me', href: '#about' },
  { label: "Let's Work Together", href: '#contact' },
];

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [emailCopied, setEmailCopied] = useState(false);

  const { displayedText, isComplete } = useTypewriter(
    PORTFOLIO_IDENTITY.typewriterHeadline,
    {
      speed: 38,
      delay: 600,
      disabled: prefersReducedMotion,
    }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_IDENTITY.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Fallback: open mailto if clipboard permission is blocked
      window.location.href = `mailto:${PORTFOLIO_IDENTITY.email}`;
    }
  };

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative z-10 flex min-h-[100svh] flex-col justify-end md:justify-center px-6 pt-28 pb-14 sm:px-10 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          {/* A. Blurred introductory label (4px backdrop blur) */}
          <div className="mb-7 inline-block rounded-lg border border-white/10 bg-black/30 px-4 py-2.5 backdrop-blur-[4px]">
            <p className="text-[14px] leading-relaxed text-white/90 sm:text-[15px]">
              Hello, I&apos;m {PORTFOLIO_IDENTITY.name},
              <br />
              Building digital experiences for businesses.
            </p>
          </div>

          {/* B. Typewriter headline */}
          <h1
            aria-label={PORTFOLIO_IDENTITY.typewriterHeadline}
            className="min-h-[4.6em] sm:min-h-[3.5em] text-[clamp(1.75rem,3.6vw,3.35rem)] font-normal leading-[1.16] tracking-[-0.01em] text-white text-balance"
          >
            <span aria-hidden="true">{displayedText}</span>
            {!isComplete && <span className="typewriter-cursor" aria-hidden="true" />}
          </h1>

          <p className="mt-4 text-[14px] tracking-[0.01em] text-white/65 sm:text-[15px]">
            {PORTFOLIO_IDENTITY.roleSummary}
          </p>

          {/* C. Animated CTA pills (~400ms after load, independent of typewriter completion) */}
          <div className="hero-cta-enter mt-9 flex flex-wrap items-center gap-3">
            {HERO_CTAS.map((cta) => (
              <a
                key={cta.href}
                href={cta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(cta.href);
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-[#070709] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-neutral-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {cta.label}
              </a>
            ))}

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${PORTFOLIO_IDENTITY.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-black/35 px-5 py-2.5 text-[14px] text-white backdrop-blur-[4px] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-white/60 hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{emailCopied ? 'Copied to clipboard' : PORTFOLIO_IDENTITY.email}</span>
              {emailCopied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-white/75" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
