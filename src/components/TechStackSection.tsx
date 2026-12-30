import { TECH_STACK_CATEGORIES } from '../data/portfolioData';

export function TechStackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/92 px-6 py-12 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="stack-heading" className="font-heading text-lg text-white">
          Tools I Use
        </h2>
        <dl className="mt-5 divide-y divide-white/10">
          {TECH_STACK_CATEGORIES.map((category) => (
            <div key={category.id} className="grid gap-3 py-4 sm:grid-cols-[13rem_1fr] sm:items-start">
              <dt className="pt-1 text-xs font-medium text-white/55">{category.title}</dt>
              <dd className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="rounded-full border border-white/12 bg-white/[0.025] px-3 py-1.5 text-xs text-white/75">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
