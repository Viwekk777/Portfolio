import {
  CORE_STACK_KEYWORDS,
  PORTFOLIO_IDENTITY,
  SELECTED_PROJECTS,
  SERVICES_LIST,
} from '../data/portfolioData';

export const SEO_CONFIG = {
  title: 'Bibek Lamsal — WordPress, PHP & JavaScript Developer',
  description:
    'Bibek Lamsal builds hand-coded HTML, CSS, JavaScript, PHP/MySQL websites and WordPress, WooCommerce, and Tutor LMS projects.',
  canonicalUrl: 'https://bibeklamsal.tech/',
  ogImagePath: '/images/nova/nova_home_desktop.webp',
} as const;

export function buildPortfolioJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SEO_CONFIG.canonicalUrl}#person`,
        name: PORTFOLIO_IDENTITY.name,
        url: SEO_CONFIG.canonicalUrl,
        email: `mailto:${PORTFOLIO_IDENTITY.email}`,
        jobTitle: PORTFOLIO_IDENTITY.roleSummary,
        knowsAbout: CORE_STACK_KEYWORDS,
        sameAs: ['https://github.com/Viwekk777'],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SEO_CONFIG.canonicalUrl}#service`,
        name: `${PORTFOLIO_IDENTITY.brand} — ${PORTFOLIO_IDENTITY.name}`,
        url: SEO_CONFIG.canonicalUrl,
        email: PORTFOLIO_IDENTITY.email,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Web Development Services',
          itemListElement: SERVICES_LIST.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
            },
          })),
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${SEO_CONFIG.canonicalUrl}#projects`,
        name: 'Selected Portfolio Work',
        itemListElement: SELECTED_PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: `${project.title} — ${project.subtitle}`,
            url: project.liveUrl,
            description: project.summary,
          },
        })),
      },
    ],
  };
}
