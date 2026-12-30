import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/92 px-6 py-20 backdrop-blur-sm sm:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs tracking-wider text-white/55">Services</p>
          <h2 id="services-heading" className="font-heading mt-3 text-[clamp(1.8rem,3vw,2.8rem)] leading-tight tracking-tight text-white text-balance">
            Pick the right way to build, launch, or improve your site.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70">
            WordPress is one option—not a requirement. I also take on small HTML,
            CSS, JavaScript, and PHP jobs, plus custom PHP/MySQL applications.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES_LIST.map((service, index) => (
            <article
              key={service.id}
              className={`flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-white/25 sm:p-6 ${
                index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs tabular-nums tracking-widest text-white/45">
                  {service.number}
                </span>
                {service.featuredNote && (
                  <span className="max-w-[75%] text-right text-[11px] leading-relaxed text-white/55">
                    {service.featuredNote}
                  </span>
                )}
              </div>
              <h3 className="font-heading mt-5 text-xl leading-snug tracking-tight text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {service.clientNeed}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                {service.description}
              </p>
              <ul className="mt-4 space-y-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/75">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/45" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {service.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/60">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="mt-5 inline-flex min-h-10 w-fit items-center gap-2 text-xs text-white/75 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Ask about this
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
          <h3 className="font-heading text-lg text-white">Launch-Ready Baseline Included</h3>
          <p className="mt-1 text-xs text-white/55">
            Included on every new WordPress or hand-coded build.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Basic on-page SEO & sitemap',
              'Mobile-first speed & responsiveness',
              'SSL, security hygiene & backups',
              'Domain, hosting & launch setup',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/70">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
