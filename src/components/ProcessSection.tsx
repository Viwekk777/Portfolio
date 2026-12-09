import { PROCESS_STEPS } from '../data/portfolioData';

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/92 backdrop-blur-sm px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs tracking-wider text-white/55">My Process</p>
          <h2
            id="process-heading"
            className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.15] tracking-tight text-white text-balance"
          >
            A transparent five-step workflow from discovery to launch.
          </h2>
        </div>

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col border-t border-white/15 pt-5"
            >
              <span className="text-xs tabular-nums text-white/45">
                {step.number}
              </span>
              <h3 className="font-heading mt-3 text-lg tracking-tight text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
