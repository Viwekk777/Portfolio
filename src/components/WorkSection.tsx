import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { PortfolioProject, SELECTED_PROJECTS } from '../data/portfolioData';
import { buildCaseStudyHash } from '../utils/caseStudyRouting';
import { PortfolioMedia } from './PortfolioMedia';

interface WorkSectionProps {
  onOpenCaseStudy: (project: PortfolioProject) => void;
}

const TRANSACTION_REPOSITORY = 'https://github.com/Viwekk777/Transation_importer';

export function WorkSection({ onOpenCaseStudy }: WorkSectionProps) {
  const projects = [
    {
      id: 'nepalstay',
      badge: 'Showcase Build · Pure PHP, JS & MySQL',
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
      badge: 'Showcase Build · WordPress & WooCommerce',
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
      badge: 'Code Showcase · OOP PHP & MySQL',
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
      badge: 'In Progress · Tutor LMS & WooCommerce',
      title: 'SkillSphere — Course Marketplace',
      goal: 'A streamlined course storefront with course catalogs, structured lessons, instructor pages, and course access.',
      decisions: 'Scoped to Tutor LMS Free and WooCommerce checkout; the build is still in progress.',
      tags: ['WordPress', 'Tutor LMS Free', 'WooCommerce'],
    },
  ];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/88 px-6 py-20 backdrop-blur-sm sm:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs tracking-wider text-white/55">Selected Work</p>
          <h2 id="work-heading" className="font-heading mt-3 text-[clamp(1.8rem,3vw,2.8rem)] leading-tight tracking-tight text-white text-balance">
            WordPress storefronts, hand-coded sites, and PHP tools.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {projects.map((project) => {
            const caseStudyHref = project.caseStudy
              ? buildCaseStudyHash(project.caseStudy.id)
              : undefined;
            const caseStudy = project.caseStudy;
            const preview = project.caseStudy?.previewImage;
            return (
              <article
                key={project.id}
                className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs leading-relaxed text-white/80">
                    {project.badge}
                  </span>
                </div>
                <h3 className="font-heading mt-5 text-xl leading-snug tracking-tight text-white">
                  {project.title}
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed">
                  <p className="text-white/75">
                    <span className="text-white/45">Goal: </span>
                    {project.goal}
                  </p>
                  <p className="text-white/70">
                    <span className="text-white/45">Technical decisions: </span>
                    {project.decisions}
                  </p>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technology tags`}>
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/60">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-5 mt-5">
                  {'href' in project && project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.linkLabel}: ${project.href}`}
                      className="inline-flex min-h-10 items-center gap-2 text-xs text-white/85 underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {'isRepository' in project && project.isRepository ? (
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {project.linkLabel}
                    </a>
                  )}
                  {caseStudy && caseStudyHref && (
                    <a
                      href={caseStudyHref}
                      onClick={(event) => {
                        event.preventDefault();
                        onOpenCaseStudy(caseStudy);
                      }}
                      className="inline-flex min-h-10 items-center gap-2 text-xs text-white/70 underline decoration-white/25 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Case study <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
                {preview && (
                  <div className="mt-5">
                    <PortfolioMedia asset={preview} showCaption={false} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
