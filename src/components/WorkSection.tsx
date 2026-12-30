import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { PortfolioProject, SELECTED_PROJECTS } from '../data/portfolioData';
import { buildCaseStudyHash } from '../utils/caseStudyRouting';

interface WorkSectionProps {
  onOpenCaseStudy: (project: PortfolioProject) => void;
}

const TRANSACTION_REPOSITORY = 'https://github.com/Viwekk777/Transation_importer';

export function WorkSection({ onOpenCaseStudy }: WorkSectionProps) {
  const projects: Array<{
    id: string;
    badge: string;
    title: string;
    goal: string;
    decisions?: string;
    highlights?: string[];
    tags: string[];
    href?: string;
    linkLabel?: string;
    caseStudy?: PortfolioProject;
    isRepository?: boolean;
  }> = [
    {
      id: 'nepalstay',
      badge: 'Custom PHP',
      title: 'NepalStay — Hotel Booking Platform',
      goal: 'A hand-coded booking app for Pokhara room listings, reservation inquiries, guest sign-in, and server-side database storage.',
      decisions: 'Built from scratch with OOP/MVC PHP, MySQL, HTML5, CSS3, and JavaScript; GitHub Actions automates deployment. Not WordPress.',
      tags: ['PHP (OOP/MVC)', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'GitHub Actions'],
      href: 'https://nepalstay.bibeklamsal.tech/',
      linkLabel: 'Visit NepalStay',
      caseStudy: SELECTED_PROJECTS.find((project) => project.id === 'nepalstay'),
    },
    {
      id: 'nova',
      badge: 'WooCommerce Store',
      title: 'NOVA — Tech & Everyday Essentials',
      goal: 'A tech storefront organized around clear category browsing and a responsive shopping journey.',
      decisions: 'WordPress, Elementor, and WooCommerce support variable products, cart/checkout, customer accounts, and Rank Math foundations.',
      tags: ['WordPress', 'WooCommerce', 'Elementor', 'Rank Math'],
      href: 'https://nova.bibeklamsal.tech/',
      linkLabel: 'Visit NOVA',
      caseStudy: SELECTED_PROJECTS.find((project) => project.id === 'nova'),
    },
    {
      id: 'transaction-importer',
      badge: 'PHP Data Tool',
      title: 'Transaction Importer — PHP CSV & Data Tool',
      goal: 'A tool for importing and structuring financial records from CSV data.',
      decisions: 'Pure OOP/MVC PHP and MySQL architecture; this code showcase has no live demo site.',
      tags: ['PHP (OOP/MVC)', 'MySQL', 'CSV'],
      href: TRANSACTION_REPOSITORY,
      linkLabel: 'View GitHub repository',
      isRepository: true,
    },
    {
      id: 'skillsphere',
      badge: 'Course Marketplace',
      title: 'SkillSphere — Online Course Marketplace',
      goal: 'A streamlined online learning and creator marketplace built for selling courses with structured enrollment, WooCommerce checkout, and clean SEO-ready navigation.',
      highlights: [
        'Structured course catalog, creator profiles, and streamlined checkout powered by Tutor LMS Free & WooCommerce',
        'Focused 12-page architecture (trimmed from initial scope bloat to prioritize speed and clear user flow)',
        'Responsive layout built with free Elementor & Astra, plus technical SEO via Rank Math',
      ],
      tags: ['WordPress', 'Tutor LMS', 'WooCommerce', 'Elementor', 'Rank Math SEO'],
      href: 'https://skillsphere.bibeklamsal.tech',
      linkLabel: 'View Live Demo',
    },
    {
      id: 'the-sk',
      badge: 'Live Web Project',
      title: 'The SK — Website',
      goal: 'A live web project hosted on Vercel. Visit the site to explore the experience.',
      tags: ['Vercel'],
      href: 'https://thesk-p3z5-eenl7qzho-viwekk777.vercel.app/',
      linkLabel: 'Visit The SK',
    },
    {
      id: 'jolie-wong',
      badge: 'Live Web Project',
      title: 'Jolie Wong — Website',
      goal: 'A live web project hosted on Vercel. Visit the site to explore the experience.',
      tags: ['Vercel'],
      href: 'https://jolie-wong-6xrruycm4-viwekk777.vercel.app/',
      linkLabel: 'Visit Jolie Wong',
    },
  ];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="work-section relative z-10 border-y border-white/10 px-6 py-24 sm:px-10 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs tracking-wider text-white/55">Selected Work</p>
          <h2 id="work-heading" className="font-heading mt-3 text-[clamp(1.8rem,3vw,2.8rem)] leading-tight tracking-tight text-white text-balance">
            WordPress storefronts, hand-coded sites, and PHP tools.
          </h2>
        </div>

        <div className="work-grid mt-12">
          {projects.map((project) => {
            const caseStudyHref = project.caseStudy
              ? buildCaseStudyHash(project.caseStudy.id)
              : undefined;
            const caseStudy = project.caseStudy;
            const preview = project.caseStudy?.previewImage;
            return (
              <article
                key={project.id}
                className={`work-card work-card--${project.id}`}
              >
                <div className="work-card__visual" aria-hidden={preview ? undefined : true}>
                  {preview ? (
                    <img
                      src={preview.src}
                      alt={preview.alt}
                      width={preview.width}
                      height={preview.height}
                      loading="lazy"
                      decoding="async"
                      className="work-card__image"
                    />
                  ) : (
                    <div className="work-card__art">
                      <span className="work-card__art-label">{project.title.split(' — ')[0]}</span>
                      <span className="work-card__art-caption">
                        {project.id === 'skillsphere' ? 'Learn · Create · Grow' : 'Selected project'}
                      </span>
                    </div>
                  )}
                  <span className="work-card__badge">{project.badge}</span>
                </div>
                <div className="work-card__content">
                  <h3 className="font-heading text-xl leading-snug tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {project.goal}
                  </p>
                  {project.decisions && (
                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {project.decisions}
                    </p>
                  )}
                  {project.highlights && (
                    <ul className="work-card__highlights">
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                  <ul className="work-card__tags" aria-label={`${project.title} technology tags`}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <div className="work-card__footer">
                  {'href' in project && project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.linkLabel}: ${project.href}`}
                      className="work-card__action"
                    >
                      {'isRepository' in project && project.isRepository ? (
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {project.linkLabel}
                      <ArrowRight className="work-card__arrow" aria-hidden="true" />
                    </a>
                  )}
                  {caseStudy && caseStudyHref && (
                    <a
                      href={caseStudyHref}
                      onClick={(event) => {
                        event.preventDefault();
                        onOpenCaseStudy(caseStudy);
                      }}
                      className="work-card__case-study"
                    >
                      Case study <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
