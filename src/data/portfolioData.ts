import { MediaAssetSpec } from '../components/PortfolioMedia';

export type ServiceIconKey =
  | 'wordpress'
  | 'woocommerce'
  | 'seo-geo'
  | 'performance'
  | 'security'
  | 'maintenance'
  | 'hosting'
  | 'custom-dev'
  | 'design-3d';

export type TechCategoryId =
  | 'development'
  | 'seo-performance'
  | 'hosting-deployment'
  | 'design-capabilities';

export type TechBrandIconKey =
  | 'wordpress'
  | 'woocommerce'
  | 'elementor'
  | 'php'
  | 'mysql'
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'rankmath'
  | 'search-console'
  | 'pagespeed'
  | 'lighthouse'
  | 'hostinger'
  | 'cloudflare'
  | 'github-actions'
  | 'design-3d'
  | 'web-design';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  icon: ServiceIconKey;
  clientNeed: string;
  headlineBenefit: string;
  description: string;
  includes: string[];
  honestNote?: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  role: string;
  icon: TechBrandIconKey;
}

export interface TechStackCategory {
  id: TechCategoryId;
  title: string;
  subtitle: string;
  items: TechStackItem[];
}

export interface CaseStudySectionBlock {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  honestNote?: string;
  screenshots?: MediaAssetSpec[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  projectTypeLabel: string;
  category: string;
  serviceMatch: string;
  summary: string;
  stack: string[];
  liveUrl: string;
  liveLabel: string;
  previewImage: MediaAssetSpec;
  caseStudyIntro: string;
  caseStudySections: CaseStudySectionBlock[];
  screenshotGallery: MediaAssetSpec[];
}

export const PORTFOLIO_IDENTITY = {
  name: 'Bibek Lamsal',
  brand: 'bibeklamsal.tech',
  email: 'lamsalviwek@gmail.com',
  roleSummary: 'WordPress Developer | Web Designer | SEO & GEO Specialist',
  heroVideoUrl:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4',
  typewriterHeadline:
    'I build professional websites, e\u2011commerce experiences, and digital solutions for businesses.',
  heroPositioningSummary:
    'WordPress development & web design, e-commerce storefronts, technical SEO & GEO, website performance & security, hosting deployment, and custom web builds.',
} as const;

export const PROFILE_PHOTO: MediaAssetSpec = {
  id: 'profile-bibek',
  src: '/images/profile/profile_bibek.webp',
  alt: 'Bibek Lamsal, freelance WordPress developer, web designer, and SEO & GEO specialist',
  width: 717,
  height: 1280,
  label: 'Bibek Lamsal',
  viewportType: 'Portrait',
};

const NOVA_SCREENSHOTS: Record<
  | 'homeDesktop'
  | 'homeMobile'
  | 'productDesktop'
  | 'productMobile'
  | 'cartDesktop'
  | 'checkoutDesktop'
  | 'accountDesktop',
  MediaAssetSpec
> = {
  homeDesktop: {
    id: 'nova-home-desktop',
    src: '/images/nova/nova_home_desktop.webp',
    alt: 'NOVA desktop homepage showing hero headline Technology, Made to Fit Your World, over-ear headphones photography, and Shop Gadgets CTA',
    width: 1600,
    height: 919,
    label: 'NOVA Homepage — Desktop',
    viewportType: 'Desktop',
    caption: 'Desktop storefront homepage with full-width product photography hero and primary Shop Gadgets call to action.',
  },
  homeMobile: {
    id: 'nova-home-mobile',
    src: '/images/nova/nova_home_mobile.webp',
    alt: 'NOVA mobile homepage layout featuring compact hamburger navigation, responsive hero text, and Explore Our Collections section',
    width: 709,
    height: 1280,
    label: 'NOVA Homepage — Mobile',
    viewportType: 'Mobile',
    caption: 'Mobile responsive homepage stacking the hero call to action cleanly above product collection highlights.',
  },
  productDesktop: {
    id: 'nova-product-desktop',
    src: '/images/nova/nova_product_desktop.webp',
    alt: 'NOVA desktop product page for NovaDock 7-in-1 showing SKU, stock count of 21 units, sale price, quantity selector, and PayPal checkout option',
    width: 1600,
    height: 919,
    label: 'NovaDock 7-in-1 Product Page — Desktop',
    viewportType: 'Desktop',
    caption: 'Individual WooCommerce product detail view showing pricing, stock availability, SKU metadata, wishlist/compare actions, and Add to Cart controls.',
  },
  productMobile: {
    id: 'nova-product-mobile',
    src: '/images/nova/nova_product_mobile.webp',
    alt: 'NOVA mobile product view for NovaPlug Mini displaying category breadcrumbs and sale badge',
    width: 710,
    height: 1280,
    label: 'NovaPlug Mini Product View — Mobile',
    viewportType: 'Mobile',
    caption: 'Mobile single-product template with breadcrumb trail, Sale indicator, and full-width product imagery.',
  },
  cartDesktop: {
    id: 'nova-cart-desktop',
    src: '/images/nova/nova_cart_desktop.webp',
    alt: 'NOVA WooCommerce shopping cart displaying NovaPlug Mini line item, quantity controls, coupon input, shipping calculation, and PayPal option',
    width: 1600,
    height: 919,
    label: 'Shopping Cart — Desktop',
    viewportType: 'Desktop',
    caption: 'WooCommerce shopping cart confirming item addition with quantity adjustments, coupon code field, flat-rate shipping summary, and checkout CTA.',
  },
  checkoutDesktop: {
    id: 'nova-checkout-desktop',
    src: '/images/nova/nova_checkout_desktop.webp',
    alt: 'NOVA WooCommerce checkout page showing billing address form alongside order totals and PayPal, card, Apple Pay, and Google Pay options',
    width: 1600,
    height: 919,
    label: 'Checkout & Payment Options — Desktop',
    viewportType: 'Desktop',
    caption: 'Streamlined two-column checkout separating customer billing inputs from order totals and configured payment options.',
  },
  accountDesktop: {
    id: 'nova-account-desktop',
    src: '/images/nova/nova_account_desktop.webp',
    alt: 'NOVA My Account login and registration screen for tracking customer orders and managing addresses',
    width: 1600,
    height: 919,
    label: 'My Account Login & Registration — Desktop',
    viewportType: 'Desktop',
    caption: 'Customer account access page with Login and Register tabs for order history and saved delivery addresses.',
  },
};

const NEPALSTAY_SCREENSHOTS: Record<
  'homeDesktop' | 'roomListings' | 'bookingForm' | 'signIn' | 'githubRepo',
  MediaAssetSpec
> = {
  homeDesktop: {
    id: 'nepalstay-home-desktop',
    src: '/images/nepalstay/nepalstay_home_desktop.webp',
    alt: 'NepalStay desktop homepage featuring Pokhara Himalayan infinity pool backdrop, headline Stay in Pokhara Stay your way, and room search bar',
    width: 1600,
    height: 919,
    label: 'NepalStay Homepage — Desktop',
    viewportType: 'Desktop',
    caption: 'Custom hospitality landing interface pairing Himalayan photography with an integrated check-in, check-out, and guest availability search bar.',
  },
  roomListings: {
    id: 'nepalstay-room-listings',
    src: '/images/nepalstay/nepalstay_room_listings_desktop.webp',
    alt: 'NepalStay Explore rooms in Pokhara Nepal page displaying filter inputs and cards for Deluxe Single Room, Mountain View Double, and Himalayan Family Suite',
    width: 1600,
    height: 919,
    label: 'Room Listings & Availability Search — Desktop',
    viewportType: 'Desktop',
    caption: 'Room catalog interface listing NPR nightly rates, guest capacities, and live date/guest filtering.',
  },
  bookingForm: {
    id: 'nepalstay-booking-form',
    src: '/images/nepalstay/nepalstay_booking_form_desktop.webp',
    alt: 'NepalStay reservation form with room dropdown, check-in/out date pickers, guest details inputs, Submit reservation button, and live booking summary sidebar',
    width: 1600,
    height: 919,
    label: 'Reservation & Booking Form — Desktop',
    viewportType: 'Desktop',
    caption: 'Structured reservation workflow pairing room, date, and guest inputs with a live estimated summary panel.',
  },
  signIn: {
    id: 'nepalstay-signin',
    src: '/images/nepalstay/nepalstay_signin_desktop.webp',
    alt: 'NepalStay guest sign-in interface with email and password inputs, password visibility toggle, and account creation link',
    width: 1600,
    height: 919,
    label: 'Guest Sign-In Page — Desktop',
    viewportType: 'Desktop',
    caption: 'Split-screen guest authentication interface for viewing past reservation records and account details.',
  },
  githubRepo: {
    id: 'nepalstay-github-repo',
    src: '/images/nepalstay/nepalstay_github_repo.webp',
    alt: 'NepalStay GitHub repository structure showing .github/workflows directory, App, Views, Public folders, composer.json, robots.txt, and 93.2% PHP breakdown',
    width: 1600,
    height: 798,
    label: 'GitHub Repository & PHP Architecture',
    viewportType: 'Repository',
    caption: 'Source repository structure displaying .github/workflows automation, modular App/Views/Public folders, Composer setup, and PHP/HTML/JS composition.',
  },
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'wordpress',
    number: '01',
    title: 'WordPress Website Development & Design',
    icon: 'wordpress',
    clientNeed: 'For businesses, organizations, personal brands, and service providers',
    headlineBenefit: 'Look credible online and manage pages without technical friction.',
    description:
      'I design and build responsive WordPress websites tailored to your brand and business structure—combining clean visual design with maintainable WordPress implementation so your team can update content confidently.',
    includes: [
      'Business and corporate websites',
      'Focused landing pages built around clear calls to action',
      'Portfolio websites and personal brand sites',
      'Blog and structured content websites',
      'Elementor-based website design and visual styling',
      'Custom layouts, section styling, and theme customization',
    ],
  },
  {
    id: 'woocommerce',
    number: '02',
    title: 'E-commerce & WooCommerce Solutions',
    icon: 'woocommerce',
    clientNeed: 'For businesses looking to establish and manage an online store',
    headlineBenefit: 'Launch an organized storefront your customers can shop on any device.',
    description:
      'Complete WooCommerce store setup and storefront design built to help businesses sell products online, manage inventory cleanly, and guide visitors smoothly from product discovery through checkout.',
    includes: [
      'WooCommerce store installation and architecture',
      'Product catalog, attributes, and category setup',
      'Shopping cart and streamlined checkout configuration',
      'Payment gateway integration for supported providers',
      'Shipping zones, rates, and tax configuration',
      'Product page layout and responsive storefront design',
      'Custom store functionality and WooCommerce refinements',
    ],
  },
  {
    id: 'seo-geo',
    number: '03',
    title: 'SEO & GEO',
    icon: 'seo-geo',
    clientNeed: 'For websites needing stronger search foundations and AI-discovery clarity',
    headlineBenefit: 'Make your pages clear, crawlable, and structured for search engines and AI systems.',
    description:
      'Technical and on-page SEO paired with Generative Engine Optimization (GEO) structure—organizing content, metadata, schema markup, and crawl configuration so your site communicates clearly to both traditional search engines and AI-driven discovery.',
    includes: [
      'SEO-friendly page hierarchy and URL structure',
      'Keyword research and page-level topic mapping',
      'Meta titles, meta descriptions, and semantic headings',
      'Internal linking structure and image alt/filename SEO',
      'XML sitemap and robots.txt setup',
      'Schema.org structured data foundations',
      'Google Search Console setup and indexing monitoring',
      'Entity and content clarity aligned for search and AI discovery (GEO)',
    ],
    honestNote:
      'GEO focuses on content structure, factual clarity, and technical readiness—it supports visibility alongside strong SEO fundamentals rather than guaranteeing inclusion in AI search answers.',
  },
  {
    id: 'performance',
    number: '04',
    title: 'Website Performance Optimization',
    icon: 'performance',
    clientNeed: 'For websites feeling sluggish on mobile or scoring poorly in speed tests',
    headlineBenefit: 'Reduce page weight, clean up script overhead, and measure real improvements.',
    description:
      'Practical front-end and WordPress performance optimization aimed at faster page loads, responsive interactions, and healthier Core Web Vitals—verified through structured testing rather than guesswork.',
    includes: [
      'Image compression, resizing, and lazy-loading setup',
      'Page caching configuration and asset delivery tuning',
      'CSS and JavaScript cleanup and minification',
      'Reducing unnecessary plugin and third-party script bloat',
      'Core Web Vitals layout-shift and loading improvements',
      'Google PageSpeed Insights and Lighthouse benchmarking',
      'Troubleshooting slow queries, heavy templates, or render blockers',
    ],
    honestNote:
      'Every optimization pass should be tested and measured before and after using Google PageSpeed Insights and Lighthouse on your actual site.',
  },
  {
    id: 'security',
    number: '05',
    title: 'Website Security & Protection',
    icon: 'security',
    clientNeed: 'For WordPress owners who want clean preventative protection and update hygiene',
    headlineBenefit: 'Keep your WordPress installation updated, backed up, and sensibly hardened.',
    description:
      'Essential preventative security configuration and ongoing hygiene for WordPress sites—focused on proper HTTPS, sensible access protection, regular backups, and safe update routines.',
    includes: [
      'WordPress core security configuration and hardening basics',
      'SSL/HTTPS setup and mixed-content cleanup',
      'Safe plugin and theme update management',
      'Automated backup scheduling and restore verification',
      'Login protection, strong access rules, and user role hygiene',
      'Common WordPress security warning troubleshooting',
    ],
    honestNote:
      'Covers preventative WordPress hardening, HTTPS setup, and update hygiene—not penetration testing, advanced security auditing, or forensic malware removal.',
  },
  {
    id: 'maintenance',
    number: '06',
    title: 'WordPress Maintenance, Recovery & Improvements',
    icon: 'maintenance',
    clientNeed: 'For businesses with an existing WordPress site that needs fixes or modernization',
    headlineBenefit: 'Repair, update, or modernize your current site without paying for a full rebuild.',
    description:
      'Clients do not always need to start from zero. I step into existing WordPress and WooCommerce sites to diagnose errors, fix broken Elementor layouts, modernize outdated sections, and restore stability.',
    includes: [
      'Troubleshooting broken WordPress sites and white-screen errors',
      'Resolving theme, PHP, and plugin compatibility conflicts',
      'Backup configuration and reliable site restoration',
      'Fixing responsive glitches and Elementor layout issues',
      'Redesigning or modernizing outdated pages and sections',
      'Adding new content blocks, forms, or store features',
      'WooCommerce cart, product, or checkout troubleshooting',
      'Routine site maintenance and post-update checks',
    ],
  },
  {
    id: 'hosting',
    number: '07',
    title: 'Hosting, Domain & Website Deployment',
    icon: 'hosting',
    clientNeed: 'For businesses going from owning a domain and hosting to a live website',
    headlineBenefit: 'Take the technical friction out of DNS, migrations, SSL, and deployment.',
    description:
      'Hands-on setup, migration, and deployment assistance to help you get a domain, hosting environment, SSL certificate, and WordPress or custom-coded website properly connected and running live.',
    includes: [
      'Hosting account setup and PHP/database configuration',
      'Domain connection and DNS record setup',
      'SSL/HTTPS installation and redirect verification',
      'Clean WordPress installation and initial configuration',
      'Website migrations, file transfers, and MySQL database imports',
      'Deploying custom-coded HTML, CSS, JS, and PHP sites',
      'Troubleshooting broken deployments and path/config errors',
      'Backup and recovery setup before and after migration',
    ],
    honestNote:
      'Provides hands-on configuration, migration, and deployment on your hosting provider—I do not sell hosting plans or operate managed server infrastructure.',
  },
  {
    id: 'custom-dev',
    number: '08',
    title: 'Custom Web Development',
    icon: 'custom-dev',
    clientNeed: 'For tailored functionality beyond off-the-shelf WordPress templates',
    headlineBenefit: 'Build custom PHP & MySQL workflows alongside or independent of WordPress.',
    description:
      'Alongside WordPress development, I build custom web functionality and standalone server-side applications using Vanilla PHP, JavaScript, HTML5, CSS3, and MySQL when standard plugins cannot fit your workflow.',
    includes: [
      'Custom PHP web applications and server-side logic',
      'Relational MySQL database schema and query implementation',
      'Custom forms, inquiry workflows, and backend processing',
      'Third-party API and service integrations',
      'Dynamic JavaScript interfaces and responsive front-end code',
      'Clean HTML5 and CSS3 semantic structure',
    ],
  },
  {
    id: 'design-3d',
    number: '09',
    title: '3D Design & Interactive Web Visuals',
    icon: 'design-3d',
    clientNeed: 'Supporting creative capability for brands seeking memorable visual depth',
    headlineBenefit: 'Pair solid engineering with tasteful 3D scenes and interactive visual storytelling.',
    description:
      'As a supporting creative capability alongside web development, I incorporate 3D scenes, bespoke visual assets, and interactive motion—like the backdrop on this portfolio—to help products and brand stories stand out without sacrificing usability.',
    includes: [
      'Interactive 3D backgrounds and scroll-linked visuals',
      'Custom 3D visual assets and product presentation scenes',
      'Motion-safe interactive highlights with clean fallbacks',
      'Creative visual enhancements tailored to brand storytelling',
    ],
    honestNote:
      'Offered as a supporting creative enhancement paired with practical web engineering, performance, and usability.',
  },
];

export const TECH_STACK_CATEGORIES: TechStackCategory[] = [
  {
    id: 'development',
    title: 'Development Technologies',
    subtitle: 'Core CMS platforms, styling languages, and server-side technologies used to build websites and applications.',
    items: [
      { id: 'wordpress', name: 'WordPress', role: 'CMS & Site Architecture', icon: 'wordpress' },
      { id: 'woocommerce', name: 'WooCommerce', role: 'E-Commerce Storefronts', icon: 'woocommerce' },
      { id: 'elementor', name: 'Elementor', role: 'Visual Page Building', icon: 'elementor' },
      { id: 'php', name: 'PHP', role: 'Server-Side Logic', icon: 'php' },
      { id: 'mysql', name: 'MySQL', role: 'Relational Databases', icon: 'mysql' },
      { id: 'html5', name: 'HTML5', role: 'Semantic Markup', icon: 'html5' },
      { id: 'css3', name: 'CSS3', role: 'Responsive Layout & Styling', icon: 'css3' },
      { id: 'javascript', name: 'JavaScript', role: 'Interactive Front-End', icon: 'javascript' },
    ],
  },
  {
    id: 'seo-performance',
    title: 'SEO & Performance Tools',
    subtitle: 'Diagnostics, search indexing, and optimization platforms used to audit and measure real site quality.',
    items: [
      { id: 'rankmath', name: 'Rank Math SEO', role: 'On-Page & Schema Config', icon: 'rankmath' },
      { id: 'gsc', name: 'Google Search Console', role: 'Indexing & Search Diagnostics', icon: 'search-console' },
      { id: 'psi', name: 'Google PageSpeed Insights', role: 'Core Web Vitals Measurement', icon: 'pagespeed' },
      { id: 'lighthouse', name: 'Google Lighthouse', role: 'Performance & Accessibility Audits', icon: 'lighthouse' },
    ],
  },
  {
    id: 'hosting-deployment',
    title: 'Hosting & Deployment',
    subtitle: 'Globally trusted platforms for hosting, edge DNS/CDN security, and automated deployment workflows.',
    items: [
      { id: 'hostinger', name: 'Hostinger', role: 'Managed Web Hosting', icon: 'hostinger' },
      { id: 'cloudflare', name: 'Cloudflare', role: 'DNS, CDN & Edge Security', icon: 'cloudflare' },
      { id: 'github-actions', name: 'GitHub Actions', role: 'Automated Deployment Workflows', icon: 'github-actions' },
    ],
  },
  {
    id: 'design-capabilities',
    title: 'Design Capabilities',
    subtitle: 'Visual design disciplines applied across layout hierarchy, responsive interfaces, and interactive scenes.',
    items: [
      { id: 'web-design', name: 'Web Design', role: 'Responsive UI & Layout Systems', icon: 'web-design' },
      { id: '3d-design', name: '3D Design', role: 'Interactive Visuals & Scenes', icon: 'design-3d' },
    ],
  },
];

export const CORE_STACK_KEYWORDS: string[] = [
  'WordPress',
  'WooCommerce',
  'Elementor',
  'PHP',
  'MySQL',
  'HTML5',
  'CSS3',
  'JavaScript',
  'Rank Math SEO',
  'Google Search Console',
  'Google PageSpeed Insights',
  'Google Lighthouse',
  'Hostinger',
  'Cloudflare',
  'GitHub Actions',
  'Web Design',
  '3D Design',
  'Technical SEO',
  'Generative Engine Optimization (GEO)',
];

export const SELECTED_PROJECTS: PortfolioProject[] = [
  {
    id: 'nova',
    title: 'NOVA',
    subtitle: 'Tech That Moves You',
    projectTypeLabel: 'WordPress & WooCommerce E-Commerce Demo',
    category: 'WordPress · WooCommerce · Elementor',
    serviceMatch: 'E-commerce & WooCommerce Solutions',
    summary:
      'A WordPress and WooCommerce e-commerce storefront demo presenting modern tech products with structured category browsing, responsive product pages, cart and checkout flows, customer account access, and Rank Math SEO foundations.',
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'CSS3', 'Rank Math SEO'],
    liveUrl: 'https://nova.bibeklamsal.tech',
    liveLabel: 'nova.bibeklamsal.tech',
    previewImage: NOVA_SCREENSHOTS.homeDesktop,
    caseStudyIntro:
      'NOVA is an e-commerce storefront portfolio project built on WordPress, Elementor, and WooCommerce to demonstrate how a modern tech-product store can balance clean visual presentation, clear product discovery, responsive shopping workflows, and search-ready structure.',
    caseStudySections: [
      {
        number: '01',
        title: 'Project Overview & Concept',
        paragraphs: [
          'NOVA (“Tech That Moves You”) is a WordPress and WooCommerce demonstration storefront created to showcase an end-to-end online retail experience—covering homepage merchandising, category browsing, product presentation, shopping cart behavior, checkout structure, and customer account login.',
          'Rather than presenting disconnected static mockups, the goal was to build a live, browsable WooCommerce storefront at nova.bibeklamsal.tech with real product structure, responsive layouts, and search foundations.',
        ],
      },
      {
        number: '02',
        title: 'Business Objectives & Problems Solved',
        paragraphs: [
          'Small and growing retail brands frequently struggle with storefronts that feel cluttered, slow on mobile phones, or confusing at the point of checkout.',
        ],
        bullets: [
          'Organize products into clear categories so shoppers find items quickly without visual noise.',
          'Keep key product details, pricing, SKU metadata, stock status, and purchase actions easy to scan across desktop and mobile.',
          'Maintain clean cart and checkout screens so users can review quantities, shipping rates, and payment options reliably.',
          'Provide the store owner a maintainable WordPress/WooCommerce backend for managing products and pages.',
        ],
      },
      {
        number: '03',
        title: 'My Role & Actual Implementation',
        paragraphs: [
          'I handled the storefront planning, page structure, Elementor visual design, WooCommerce configuration, responsive styling adjustments, and on-page SEO foundation directly from initial setup through live deployment.',
        ],
      },
      {
        number: '04',
        title: 'Design Approach & Brand Presentation',
        paragraphs: [
          'Built around an editorial cream background (#F5F6F0), crisp forest green accents, generous whitespace, and clear product photography so tech accessories remain the primary focal point.',
          'Header navigation links, single-product breadcrumbs, sale indicators, and action buttons follow consistent spacing and strong contrast across both desktop and mobile viewports.',
        ],
      },
      {
        number: '05',
        title: 'WordPress, Elementor & WooCommerce Implementation',
        paragraphs: [
          'WordPress serves as the content and administrative foundation, WooCommerce powers product data, inventory counts, cart state, customer accounts, and checkout endpoints, and Elementor structures landing sections and visual layout consistency.',
        ],
        bullets: [
          'Structured WordPress pages for Home, Shop, Product Categories, Cart, Checkout, Contact & Support, and My Account.',
          'Elementor layout customization paired with targeted CSS rules for WooCommerce templates.',
          'Clean plugin selection avoiding redundant visual addons.',
        ],
      },
      {
        number: '06',
        title: 'Storefront Architecture & Product Catalog',
        paragraphs: [
          'Individual product views display clear SKU and category breadcrumbs, stock counts, sale pricing comparison, quantity controls, wishlist/compare actions, and direct Add to Cart and express PayPal triggers.',
        ],
        screenshots: [NOVA_SCREENSHOTS.productDesktop],
      },
      {
        number: '07',
        title: 'Cart & Checkout Experience',
        paragraphs: [
          'Configured WooCommerce cart and checkout templates so customers can review added products, update quantities, apply coupons, inspect shipping totals, and complete billing details alongside PayPal, credit/debit card, Apple Pay, and Google Pay UI options.',
        ],
        honestNote:
          'NOVA is a portfolio e-commerce demo storefront; live commercial payment transactions are not active for real purchases.',
        screenshots: [NOVA_SCREENSHOTS.cartDesktop, NOVA_SCREENSHOTS.checkoutDesktop],
      },
      {
        number: '08',
        title: 'SEO Foundation & Search Readiness',
        paragraphs: [
          'Structured on-page and technical SEO using Rank Math SEO alongside clean WordPress permalinks and semantic heading hierarchy.',
        ],
        bullets: [
          'Clean H1–H3 heading hierarchy across storefront and product pages.',
          'Custom page titles, meta descriptions, and descriptive product image alt text.',
          'XML sitemap and search engine indexing readiness configured via Rank Math SEO.',
        ],
      },
      {
        number: '09',
        title: 'Performance Optimization & Measured Testing',
        paragraphs: [
          'Storefront media was prepared for fast web rendering and unnecessary frontend bloat minimized to keep storefront navigation responsive across devices.',
        ],
        honestNote:
          'Performance is benchmarked on the live storefront using Google PageSpeed Insights and Lighthouse; speed test screenshots are omitted here until captured from the active environment.',
      },
      {
        number: '10',
        title: 'Responsive Design Across Devices',
        paragraphs: [
          'Hero sections, header navigation menus, breadcrumb trails, and product cards adapt cleanly from wide desktop monitors down to compact mobile screens without horizontal clipping or cramped touch buttons.',
        ],
        screenshots: [NOVA_SCREENSHOTS.homeMobile, NOVA_SCREENSHOTS.productMobile],
      },
      {
        number: '11',
        title: 'Customer Account Portal & Technical Configuration',
        paragraphs: [
          'Configured HTTPS/SSL delivery, clean WordPress permalink rules, and a dedicated My Account login/registration portal allowing returning shoppers to access order tracking and saved addresses.',
        ],
        screenshots: [NOVA_SCREENSHOTS.accountDesktop],
      },
      {
        number: '12',
        title: 'Hosting & Deployment Setup',
        paragraphs: [
          'Deployed on its live subdomain (nova.bibeklamsal.tech) with connected DNS records, SSL configuration, and verified WordPress database and media paths.',
        ],
      },
      {
        number: '13',
        title: 'Challenges Faced & Solutions Applied',
        paragraphs: [
          'Aligning Elementor landing layouts with WooCommerce’s native cart, checkout, product, and account templates required tailored CSS styling rules so buttons, notices, pricing labels, and input borders stayed visually cohesive across every shopping step.',
        ],
      },
      {
        number: '14',
        title: 'Verified Screenshot Gallery',
        paragraphs: [
          'Explore the desktop and mobile screenshots captured directly from the live NOVA WordPress and WooCommerce storefront below.',
        ],
      },
    ],
    screenshotGallery: [
      NOVA_SCREENSHOTS.homeDesktop,
      NOVA_SCREENSHOTS.productDesktop,
      NOVA_SCREENSHOTS.cartDesktop,
      NOVA_SCREENSHOTS.checkoutDesktop,
      NOVA_SCREENSHOTS.homeMobile,
      NOVA_SCREENSHOTS.productMobile,
      NOVA_SCREENSHOTS.accountDesktop,
    ],
  },
  {
    id: 'nepalstay',
    title: 'NepalStay',
    subtitle: 'Custom Hotel Booking Platform',
    projectTypeLabel: 'Custom PHP & MySQL Web Application',
    category: 'PHP · MySQL · HTML5 · CSS3 · JavaScript',
    serviceMatch: 'Custom Web Development',
    summary:
      'A custom-coded PHP and MySQL hotel-booking web application built from scratch to structure property discovery, Pokhara room listings, reservation inquiry workflows, guest sign-in, and server-side database storage with automated GitHub Actions deployment.',
    stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'GitHub Actions'],
    liveUrl: 'https://nepalstay.bibeklamsal.tech',
    liveLabel: 'nepalstay.bibeklamsal.tech',
    previewImage: NEPALSTAY_SCREENSHOTS.homeDesktop,
    caseStudyIntro:
      'NepalStay is a custom web application written in Vanilla PHP, MySQL, HTML5, CSS3, and JavaScript to demonstrate full-stack server-side architecture outside a CMS—handling room discovery in Pokhara, reservation inquiry forms, guest authentication, and repository-driven deployment via GitHub Actions.',
    caseStudySections: [
      {
        number: '01',
        title: 'Project Overview & Purpose',
        paragraphs: [
          'NepalStay was built as a focused hospitality and hotel-booking web application showcasing how custom PHP and MySQL code can drive property presentation, Pokhara room listings, and reservation workflows without relying on WordPress plugins.',
        ],
      },
      {
        number: '02',
        title: 'My Role & Scope',
        paragraphs: [
          'I designed and implemented the relational database structure, modular PHP backend folders (App, Views, Public), HTML5/CSS3/JS frontend templates, and GitHub Actions deployment workflow from scratch.',
        ],
      },
      {
        number: '03',
        title: 'Custom PHP Architecture',
        paragraphs: [
          'Structured cleanly across dedicated folders (App, Views, Public, HTML, JS, tests, docs, composer.json, and .github/workflows) with PHP powering 93.2% of the repository codebase.',
        ],
        screenshots: [NEPALSTAY_SCREENSHOTS.githubRepo],
      },
      {
        number: '04',
        title: 'MySQL Database Design & Implementation',
        paragraphs: [
          'Designed a relational MySQL schema connecting rooms, guest capacity, NPR nightly pricing, user accounts, and reservation submissions via primary and foreign key relationships.',
        ],
        bullets: [
          'Structured tables separating room listings, guest user records, and reservation entries.',
          'Server-side queries retrieving rooms and filtering availability dynamically.',
          'Parameterized database queries to protect against SQL injection.',
        ],
      },
      {
        number: '05',
        title: 'Property & Room Presentation',
        paragraphs: [
          'The room exploration page presents clear Pokhara room categories (`Deluxe Single Room`, `Mountain View Double`, `Himalayan Family Suite`) alongside check-in/check-out date inputs, guest count filtering, NPR nightly pricing, and guest capacity metadata.',
        ],
        screenshots: [NEPALSTAY_SCREENSHOTS.roomListings],
      },
      {
        number: '06',
        title: 'Booking Functionality Actually Implemented',
        paragraphs: [
          'Guests select a room, choose check-in/check-out dates and guest counts, enter contact details, and review a live estimated room total sidebar showing pending reservation status upon submission.',
        ],
        honestNote:
          'NepalStay is a custom reservation inquiry application; submitting the reservation form records a pending reservation rather than processing live commercial card payments.',
        screenshots: [NEPALSTAY_SCREENSHOTS.bookingForm],
      },
      {
        number: '07',
        title: 'Backend Functionality & Data Management',
        paragraphs: [
          'Server-side PHP validates incoming guest and reservation payloads, hashes/verifies account credentials, stores records cleanly in MySQL, and prepares confirmation summaries.',
        ],
      },
      {
        number: '08',
        title: 'Guest Sign-In & User Workflow',
        paragraphs: [
          'Includes a dedicated guest authentication screen allowing registered visitors to sign in, manage personal details, and keep upcoming reservations attached to their account.',
        ],
        screenshots: [NEPALSTAY_SCREENSHOTS.signIn],
      },
      {
        number: '09',
        title: 'Responsive Design',
        paragraphs: [
          'Styled using responsive CSS3 grid and flexbox rules so hospitality cards, sticky reservation summaries, and input fields adapt cleanly across desktop and smaller viewports.',
        ],
      },
      {
        number: '10',
        title: 'Security & Technical Configuration',
        paragraphs: [
          'Implemented server-side input validation, escaped output rendering, parameterized SQL queries, password masking/toggle controls, and clean `.htaccess` / `robots.txt` technical configuration.',
        ],
      },
      {
        number: '11',
        title: 'GitHub Actions Deployment Workflow & Hosting Setup',
        paragraphs: [
          'Configured live PHP and MySQL hosting paired with automated `.github/workflows` deployment so repository pushes deploy cleanly to nepalstay.bibeklamsal.tech without manual file-by-file uploads.',
        ],
        bullets: [
          'Automated code deployment pipeline triggered from GitHub Actions.',
          'Live MySQL database setup and PHP environment configuration on hosting.',
          'Subdomain DNS and SSL routing verified at nepalstay.bibeklamsal.tech.',
        ],
      },
      {
        number: '12',
        title: 'Challenges Faced & Technical Solutions',
        paragraphs: [
          'Deploying a structured multi-directory PHP and MySQL project onto live shared hosting required portable relative path resolution, keeping Composer dependencies and `.htaccess` rules clean, and maintaining consistent image delivery optimization.',
        ],
      },
      {
        number: '13',
        title: 'Verified Screenshot Gallery',
        paragraphs: [
          'Browse the actual desktop and source-repository screenshots captured from NepalStay below.',
        ],
      },
    ],
    screenshotGallery: [
      NEPALSTAY_SCREENSHOTS.homeDesktop,
      NEPALSTAY_SCREENSHOTS.roomListings,
      NEPALSTAY_SCREENSHOTS.bookingForm,
      NEPALSTAY_SCREENSHOTS.signIn,
      NEPALSTAY_SCREENSHOTS.githubRepo,
    ],
  },
];
