export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  serviceMatch: string;
  summary: string;
  clientProblem: string;
  solutionOverview: string;
  deliverables: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  liveLabel: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  clientNeed: string;
  description: string;
  outcomes: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PORTFOLIO_IDENTITY = {
  name: 'Bibek Lamsal',
  brand: 'bibeklamsal.tech',
  email: 'lamsalviwek@gmail.com',
  roleSummary: 'WordPress & WooCommerce Developer | Web & 3D Designer | SEO & GEO',
  heroVideoUrl:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4',
  typewriterHeadline:
    'I design and build modern websites, powerful WooCommerce stores, and search-optimized digital experiences.',
} as const;

export const SELECTED_PROJECTS: PortfolioProject[] = [
  {
    id: 'nova',
    title: 'NOVA',
    subtitle: 'E-commerce Website',
    category: 'WordPress · WooCommerce',
    serviceMatch: 'WooCommerce Store Development',
    summary:
      'A WordPress and WooCommerce storefront project designed around clean product presentation, intuitive category browsing, responsive layouts, and streamlined checkout flows.',
    clientProblem:
      'Online retailers often lose prospective buyers to cluttered product pages, awkward mobile carts, and slow category navigation.',
    solutionOverview:
      'Built an editorial storefront architecture on WordPress and WooCommerce that prioritizes high-clarity product merchandising, responsive grid alignment, and straightforward purchase journeys.',
    deliverables: [
      'Custom WooCommerce storefront layout & product templates',
      'Responsive mobile-first shopping and cart experience',
      'Clean category taxonomy and product filtering structure',
      'Foundational on-page SEO and semantic product markup',
    ],
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'CSS3', 'On-Page SEO'],
    image: '/src/assets/images/nova_ecommerce_showcase_1796845414160.jpg',
    imageAlt:
      'NOVA WooCommerce storefront interface displayed on a matte-black laptop resting on dark slate',
    liveUrl: 'https://nova.bibeklamsal.tech',
    liveLabel: 'nova.bibeklamsal.tech',
  },
  {
    id: 'nepalstay',
    title: 'NepalStay',
    subtitle: 'Hotel Booking Platform',
    category: 'Custom PHP · MySQL',
    serviceMatch: 'Custom PHP & MySQL Development',
    summary:
      'A custom PHP hotel-booking platform project exploring property discovery, structured room availability workflows, reservation handling, and server-side backend architecture.',
    clientProblem:
      'Hospitality and travel operators frequently need tailored search, room comparison, and reservation workflows that rigid off-the-shelf templates struggle to support.',
    solutionOverview:
      'Engineered a custom PHP and MySQL application handling property listings, date-based room inquiries, backend reservation processing, and clean hospitality presentation.',
    deliverables: [
      'Custom PHP backend architecture & routing',
      'Relational MySQL database schema for stays and bookings',
      'Structured property discovery & reservation workflow',
      'Responsive booking interface tailored for hospitality',
    ],
    stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    image: '/src/assets/images/nepalstay_booking_showcase_1796845415870.jpg',
    imageAlt:
      'NepalStay hotel booking platform displayed on a studio monitor showing lodge room options and date selection',
    liveUrl: 'https://nepalstay.bibeklamsal.tech',
    liveLabel: 'nepalstay.bibeklamsal.tech',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'wordpress',
    number: '01',
    title: 'WordPress Website Development',
    clientNeed: 'For businesses replacing outdated websites or launching online',
    description:
      'Credible, fast-loading WordPress websites structured so your team can update pages, services, and content without friction.',
    outcomes: ['Custom theme setup', 'Clean page hierarchy', 'Easy content management'],
  },
  {
    id: 'woocommerce',
    number: '02',
    title: 'WooCommerce Store Development',
    clientNeed: 'For retailers and product brands selling online',
    description:
      'Complete e-commerce storefronts with organized product catalogues, payment-ready checkout flows, and mobile shopping clarity.',
    outcomes: ['Product catalogue setup', 'Cart & checkout flow', 'Payment integration'],
  },
  {
    id: 'web-design',
    number: '03',
    title: 'Responsive Website Design',
    clientNeed: 'For startups and service providers building first-impression trust',
    description:
      'Minimal, conversion-focused layouts tailored to guide visitors clearly from understanding your offer to contacting your business.',
    outcomes: ['Desktop & mobile UX', 'Clear visual hierarchy', 'Conversion-ready CTAs'],
  },
  {
    id: '3d-web-design',
    number: '04',
    title: '3D & Interactive Web Design',
    clientNeed: 'For brands wanting memorable, high-craft digital experiences',
    description:
      'Cinematic 3D visuals, interactive scroll and cursor-driven motion, and tactile product storytelling like this portfolio—engineered to stay smooth and readable.',
    outcomes: ['3D & motion integration', 'Interactive storytelling', 'Performance-safe fallbacks'],
  },
  {
    id: 'elementor',
    number: '05',
    title: 'Elementor Design & Customization',
    clientNeed: 'For existing WordPress owners needing redesigns or fixes',
    description:
      'Targeted page redesigns, custom Elementor sections, responsive layout repairs, and visual refinements without rebuilding from zero.',
    outcomes: ['Page redesigns', 'Layout & UI fixes', 'Reusable section templates'],
  },
  {
    id: 'seo-geo',
    number: '06',
    title: 'Technical SEO, On-Page SEO & GEO',
    clientNeed: 'For businesses struggling with search and AI visibility',
    description:
      'Structured heading architecture, clean metadata, crawlable technical foundations, and Generative Engine Optimization (GEO) clarity.',
    outcomes: ['Website SEO audits', 'On-page structure', 'GEO & schema readiness'],
  },
  {
    id: 'optimization',
    number: '07',
    title: 'Website Performance Optimization',
    clientNeed: 'For slow sites losing mobile visitors before pages load',
    description:
      'Practical asset optimization, script hygiene, responsive fine-tuning, and technical cleanup to keep pages smooth across devices.',
    outcomes: ['Media & asset cleanup', 'Mobile responsiveness', 'Cleaner load behavior'],
  },
  {
    id: 'custom-php',
    number: '08',
    title: 'Custom PHP & MySQL Development',
    clientNeed: 'For hospitality, booking, or bespoke business workflows',
    description:
      'Tailored server-side functionality and relational database integrations when standard WordPress plugins cannot cover your requirements.',
    outcomes: ['Bespoke booking logic', 'MySQL data workflows', 'HTML/CSS/JS frontend'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand Requirements',
    description:
      'We clarify your business goals, target customers, required pages, and functional scope before any design or development begins.',
  },
  {
    number: '02',
    title: 'Plan Structure & Design',
    description:
      'I map out page architecture, user journeys, and clean responsive layouts designed to earn trust and prompt inquiries.',
  },
  {
    number: '03',
    title: 'Develop & Implement',
    description:
      'Your site or store is built using WordPress, WooCommerce, Elementor, or custom PHP and MySQL with clean, maintainable code.',
  },
  {
    number: '04',
    title: 'Optimize Performance & SEO',
    description:
      'Every page is checked for mobile responsiveness, loading efficiency, on-page SEO hierarchy, and GEO discoverability foundations.',
  },
  {
    number: '05',
    title: 'Test & Deliver',
    description:
      'Forms, navigation, checkout or booking paths, and cross-device rendering are thoroughly verified before launch and handover.',
  },
];

export const CORE_STACK = [
  'WordPress',
  'WooCommerce',
  'Elementor',
  '3D Web Design',
  'Custom PHP',
  'MySQL',
  'HTML5',
  'CSS3',
  'JavaScript',
  'Technical SEO',
  'On-Page SEO',
  'GEO Optimization',
];
