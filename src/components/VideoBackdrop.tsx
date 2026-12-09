import { useEffect, useState } from 'react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useVideoScrub } from '../hooks/useVideoScrub';

export function VideoBackdrop() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (event: MediaQueryListEvent) => setIsMobileViewport(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const disableVideoMotion = prefersReducedMotion || isMobileViewport;

  const {
    videoRef,
    isReady,
    hasError,
    handleLoadedMetadata,
    handleSeeked,
    handleError,
  } = useVideoScrub({
    sensitivity: 0.8,
    disabled: disableVideoMotion,
  });

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#070709]"
      aria-hidden="true"
    >
      {/* Visually consistent dark studio fallback backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 75% at 72% 46%, rgba(88, 96, 114, 0.28) 0%, rgba(32, 36, 44, 0.36) 36%, rgba(11, 12, 16, 0.94) 68%, #070709 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 70% 50%, rgba(255, 255, 255, 0.06) 0%, transparent 45%)',
        }}
      />

      {/* Desktop / tablet cinematic video scrubbed by horizontal mouse delta */}
      {!isMobileViewport && (
        <video
          ref={videoRef}
          src={PORTFOLIO_IDENTITY.heroVideoUrl}
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onSeeked={handleSeeked}
          onError={handleError}
          className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-500 ${
            isReady && !hasError ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Measured contrast scrim to preserve WCAG AA text legibility across all frames */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/85 via-[#070709]/60 to-[#070709]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/65" />
    </div>
  );
}
