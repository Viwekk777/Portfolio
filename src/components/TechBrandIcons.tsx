import { Box, Gauge, Globe2, Layers, SearchCheck, Server, Terminal } from 'lucide-react';
import { TechBrandIconKey } from '../data/portfolioData';

interface TechBrandIconProps {
  icon: TechBrandIconKey;
  className?: string;
}

export function TechBrandIcon({ icon, className = 'h-6 w-6' }: TechBrandIconProps) {
  switch (icon) {
    case 'wordpress':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <circle cx="12" cy="12" r="10.25" stroke="#21759B" strokeWidth="1.6" />
          <path
            d="M3.55 12c0 3.36 1.96 6.26 4.8 7.62L4.28 8.48A8.43 8.43 0 0 0 3.55 12Zm14.12-.43c0-1.04-.37-1.76-.69-2.32-.43-.7-.83-1.29-.83-1.98 0-.78.59-1.5 1.42-1.5.04 0 .08 0 .11.01A8.43 8.43 0 0 0 12 3.55c-2.92 0-5.5 1.48-7.01 3.74.2.01.38.01.54.01.88 0 2.25-.11 2.25-.11.45-.03.51.64.06.7 0 0-.46.05-.96.08l3.06 9.1 1.84-5.51-1.31-3.59c-.45-.03-.88-.08-.88-.08-.46-.03-.4-.72.05-.7 0 0 1.39.11 2.22.11.88 0 2.25-.11 2.25-.11.46-.03.51.64.06.7 0 0-.46.05-.97.08l3.04 9.03.84-2.8c.37-1.15.64-1.97.64-2.68Zm-5.52 1.17-2.53 7.36a8.47 8.47 0 0 0 5.2-.13l-.05-.1-2.62-7.13Zm7.24-3.79c.04.27.06.56.06.88 0 .86-.16 1.82-.64 3.03l-2.58 7.45A8.46 8.46 0 0 0 20.45 12c0-1.08-.2-2.12-.56-3.05h-.5Z"
            fill="#21759B"
          />
        </svg>
      );

    case 'woocommerce':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <rect x="2" y="4.5" width="20" height="12.5" rx="3" fill="#96588A" />
          <path d="M15.5 17 18.2 20.2 18.5 17H15.5Z" fill="#96588A" />
          <path
            d="M5.4 8.2l1.45 5.1 1.4-3.6 1.35 3.6 1.45-5.1"
            stroke="#FFFFFF"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="13.5" cy="10.8" r="1.75" stroke="#FFFFFF" strokeWidth="1.45" />
          <circle cx="17.85" cy="10.8" r="1.75" stroke="#FFFFFF" strokeWidth="1.45" />
        </svg>
      );

    case 'elementor':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#92003B" />
          <rect x="7" y="6.8" width="2.2" height="10.4" fill="#FFFFFF" />
          <rect x="11.2" y="6.8" width="5.8" height="2.1" fill="#FFFFFF" />
          <rect x="11.2" y="10.95" width="5.8" height="2.1" fill="#FFFFFF" />
          <rect x="11.2" y="15.1" width="5.8" height="2.1" fill="#FFFFFF" />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <ellipse cx="12" cy="12" rx="10.5" ry="6.5" fill="#777BB4" />
          <text
            x="12"
            y="14.3"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
            letterSpacing="-0.2"
          >
            php
          </text>
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.6" stroke="#4479A1" strokeWidth="1.7" />
          <path
            d="M4.8 6.2v11.2c0 1.44 3.22 2.6 7.2 2.6s7.2-1.16 7.2-2.6V6.2"
            stroke="#4479A1"
            strokeWidth="1.7"
          />
          <path
            d="M4.8 11.8c0 1.44 3.22 2.6 7.2 2.6s7.2-1.16 7.2-2.6"
            stroke="#F29111"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <path d="M4 3h16l-1.45 15.8L12 21l-6.55-2.2L4 3Z" fill="#E34F26" />
          <path d="M12 4.3v15.2l5.2-1.75L18.4 4.3H12Z" fill="#EF652A" />
          <path
            d="M7.6 7.2h8.8l-.25 2.1H9.9l.2 2.1h5.8l-.55 5.4-3.35 1-3.35-1-.2-2.2h2.1l.1 1 1.35.4 1.35-.4.2-1.9H8.1L7.6 7.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <path d="M4 3h16l-1.45 15.8L12 21l-6.55-2.2L4 3Z" fill="#1572B6" />
          <path d="M12 4.3v15.2l5.2-1.75L18.4 4.3H12Z" fill="#33A9DC" />
          <path
            d="M7.8 7.2h8.4l-.2 2.1H8.1l-.3-2.1Zm.45 4.2h7.5l-.45 5.1-3.3 1-3.3-1-.2-2.1h2.05l.1.95 1.15.35 1.15-.35.15-1.95H8.05l.2-2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#F7DF1E" />
          <text
            x="14.5"
            y="18.2"
            textAnchor="middle"
            fill="#070709"
            fontSize="10.2"
            fontWeight="800"
            fontFamily="Arial, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case 'rankmath':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#6B4CE6" />
          <path
            d="M6.5 16.5V12.5m3.7 4V9.5m3.6 7V11m3.7 5.5V7.5"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="7.5" r="1.4" fill="#FF6B57" />
        </svg>
      );

    case 'search-console':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <circle cx="10.5" cy="10.5" r="6.5" stroke="#4285F4" strokeWidth="2.1" />
          <path d="M15.4 15.4 20 20" stroke="#34A853" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 10.5h5M10.5 8v5" stroke="#FBBC05" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'pagespeed':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <path
            d="M4.2 16.2a8.8 8.8 0 1 1 15.6 0"
            stroke="#4285F4"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path d="M12 13.5l4.2-4.2" stroke="#34A853" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="12" cy="14" r="1.8" fill="#FBBC05" />
        </svg>
      );

    case 'lighthouse':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <path d="M12 3 8.8 7.5h6.4L12 3Z" fill="#F44B21" />
          <path d="M9.2 7.5 7.5 20.5h9L14.8 7.5H9.2Z" fill="#FF6E40" />
          <path d="M8.6 12h6.8l.4 3.2H8.2l.4-3.2Z" fill="#FFFFFF" />
        </svg>
      );

    case 'hostinger':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <path
            d="M5.5 3.5v7.6l5.4 2.8v-4.2l7.6 4v-7.6L13.1 3.5v4.3l-7.6-4.3Zm13 17v-7.6l-5.4-2.8v4.2l-7.6-4v7.6l5.4 2.6v-4.3l7.6 4.3Z"
            fill="#673DE6"
          />
        </svg>
      );

    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <path
            d="M17.4 16.5H6.2a3.3 3.3 0 0 1-.5-6.56 4.9 4.9 0 0 1 9.52-1.26 3.5 3.5 0 0 1 2.18 7.82Z"
            fill="#F38020"
          />
          <path
            d="M18.1 16.5h2.2a2.1 2.1 0 0 0 .25-4.18 2.6 2.6 0 0 0-4.96-.76"
            fill="#FAAD3F"
          />
        </svg>
      );

    case 'github-actions':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#2088FF" strokeWidth="1.8" />
          <path d="M10.2 8.7 15.6 12l-5.4 3.3V8.7Z" fill="#2088FF" />
        </svg>
      );

    case 'web-design':
      return <Layers className={`${className} text-white/80`} aria-hidden="true" />;

    case 'design-3d':
      return <Box className={`${className} text-white/80`} aria-hidden="true" />;

    default:
      return <Terminal className={`${className} text-white/80`} aria-hidden="true" />;
  }
}

export function getServiceCategoryIcon(iconKey: string) {
  switch (iconKey) {
    case 'wordpress':
      return Globe2;
    case 'woocommerce':
      return Server;
    case 'seo-geo':
      return SearchCheck;
    case 'performance':
      return Gauge;
    default:
      return Layers;
  }
}
