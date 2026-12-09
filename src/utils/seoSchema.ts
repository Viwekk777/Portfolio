import {
  CORE_STACK,
  PORTFOLIO_IDENTITY,
  SELECTED_PROJECTS,
  SERVICES_LIST,
} from '../data/portfolioData';

export const SEO_CONFIG = {
  title: 'Bibek Lamsal — WordPress, WooCommerce & SEO Developer',
  description:
    'Hire Bibek Lamsal, freelance WordPress & WooCommerce developer, 3D web designer, and technical SEO & GEO specialist building fast websites.',
  canonicalUrl: 'https://bibeklamsal.tech/',
  ogImagePath: '/src/assets/images/nova_ecommerce_showcase_1796845414160.jpg',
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
        jobTitle: 'Freelance WordPress, WooCommerce & SEO Web Developer',
        knowsAbout: CORE_STACK,
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SEO_CONFIG.canonicalUrl}#service`,
        name: `${PORTFOLIO_IDENTITY.brand} — ${PORTFOLIO_IDENTITY.name}`,
        url: SEO_CONFIG.canonicalUrl,
        email: PORTFOLIO_IDENTITY.email,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Web Development, Design & SEO Services',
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
