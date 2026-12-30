import { PORTFOLIO_IDENTITY, PROFILE_PHOTO } from '../data/portfolioData';

interface AboutSectionProps {
  onStartProject: () => void;
}

const QUICK_FACTS = [
  { label: 'Turnaround', value: '1–3 days (small pages & fixes) · 1–3 weeks (full sites & apps)' },
  { label: 'Pricing', value: 'Fixed quote after brief' },
  { label: 'Timezone & replies', value: 'Nepal (UTC+5:45) · Replies within 24h' },
];

export function AboutSection({ onStartProject }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/92 px-6 py-20 backdrop-blur-sm sm:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <p className="text-xs tracking-wider text-white/55">About</p>
          <h2 id="about-heading" className="font-heading mt-3 max-w-3xl text-[clamp(1.8rem,3vw,2.8rem)] leading-tight tracking-tight text-white text-balance">
            One developer, two ways to build.
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-relaxed text-white/75">
            <p>
              I&apos;m {PORTFOLIO_IDENTITY.name}, an independent developer working
              with small businesses, creators, and clients who need clean
              hand-coded sites or WordPress websites. You work directly with me,
              without agency handoffs.
            </p>
            <p>
              My two tracks are hand-coded HTML, CSS, JavaScript, PHP, and MySQL;
              and WordPress, WooCommerce, and Tutor LMS. We can choose the right
              fit for your scope and how you want to manage the site.
            </p>
          </div>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.label} className="bg-[#0b0c10] p-4 sm:p-5">
                <dt className="text-xs text-white/50">{fact.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-white/85">{fact.value}</dd>
              </div>
            ))}
            <div className="bg-[#0b0c10] p-4 sm:p-5">
              <dt className="text-xs text-white/50">Profiles</dt>
              <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a
                  href="https://github.com/Viwekk777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  GitHub · Viwekk777
                </a>
                <span className="text-white/70">Freelancer · @bibekl8</span>
              </dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={onStartProject}
            className="mt-7 inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#070709] transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Start a Project
          </button>
        </div>

        <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-white/12 bg-[#0d0e13] lg:col-span-4">
          <img
            src={PROFILE_PHOTO.src}
            alt={PROFILE_PHOTO.alt}
            width={PROFILE_PHOTO.width}
            height={PROFILE_PHOTO.height}
            loading="lazy"
            decoding="async"
            className="aspect-[3/4] w-full object-cover object-top"
          />
          <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-white/55">
            {PORTFOLIO_IDENTITY.name} · Nepal
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
