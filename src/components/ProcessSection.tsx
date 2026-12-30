const STEPS = [
  {
    number: '01',
    title: 'Scope & Clear Quote',
    description:
      'Share your goals, preferred stack (WordPress or hand-coded HTML/JS/PHP), and current site if you have one. I reply within 24 hours with honest scope, timeline, and a fixed quote.',
  },
  {
    number: '02',
    title: 'Build & Preview',
    description:
      'Built clean for mobile and desktop with a live preview link so you can test and review everything before launch.',
  },
  {
    number: '03',
    title: 'Launch & Handover',
    description:
      'Domain/SSL launch, basic SEO, speed, security, and backup setup, plus a clear handover so you can update content or code confidently.',
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/90 px-6 py-20 backdrop-blur-sm sm:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-wider text-white/55">How We Work</p>
        <h2 id="process-heading" className="font-heading mt-3 max-w-2xl text-[clamp(1.8rem,3vw,2.8rem)] leading-tight tracking-tight text-white text-balance">
          Clear steps, from first brief to handover.
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.number} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <span className="text-xs tabular-nums tracking-widest text-white/45">{step.number}</span>
              <h3 className="font-heading mt-5 text-xl text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
