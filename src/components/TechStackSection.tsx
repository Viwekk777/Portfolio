import { TECH_STACK_CATEGORIES, TechStackItem } from '../data/portfolioData';
import { TechBrandIcon } from './TechBrandIcons';

export function TechStackSection() {
  const allItems: TechStackItem[] = TECH_STACK_CATEGORIES.flatMap(
    (category) => category.items
  );

  return (
    <section
      id="stack"
      aria-label="Technology stack and tools"
      className="relative z-10 border-t border-white/10 bg-[#070709]/92 backdrop-blur-sm px-6 py-10 sm:px-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl">
        <div
          className="stack-viewport w-full overflow-hidden py-2"
          aria-label="Rotating technology stack and capabilities"
        >
          <ul className="stack-track flex items-center gap-7 sm:gap-10">
            {allItems.map((item, index) => (
              <li
                key={item.id}
                className="flex items-center gap-7 sm:gap-10 whitespace-nowrap shrink-0"
              >
                <div className="flex items-center gap-3">
                  <TechBrandIcon
                    icon={item.icon}
                    className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                  />
                  <span className="font-heading text-xl tracking-[-0.01em] text-white/90 sm:text-2xl">
                    {item.name}
                  </span>
                </div>
                {index < allItems.length - 1 && (
                  <span className="text-sm text-white/30" aria-hidden="true">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
