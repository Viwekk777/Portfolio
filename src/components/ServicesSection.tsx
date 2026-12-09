import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES_LIST[0].id);

  const activeService =
    SERVICES_LIST.find((service) => service.id === activeId) ?? SERVICES_LIST[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/92 backdrop-blur-sm px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-wider text-white/55">Services</p>
            <h2
              id="services-heading"
              className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.01em] text-white text-balance"
            >
              Practical web solutions built around your business goals.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-white/70">
              Select a capability below to explore what is included, who it helps, and how we can apply it to your website or store.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Interactive Service Selector List */}
          <div
            role="tablist"
            aria-label="Service offerings"
            className="min-w-0 lg:col-span-6 divide-y divide-white/10 border-t border-b border-white/10"
          >
            {SERVICES_LIST.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="active-service-panel"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`group flex w-full min-w-0 items-center justify-between gap-4 px-3 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white sm:px-4 ${
                    isActive
                      ? 'bg-white/[0.04] text-white'
                      : 'text-white/65 hover:bg-white/[0.02] hover:text-white'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5 min-w-0 flex-1">
                    <span
                      className={`w-6 shrink-0 text-xs tabular-nums transition-colors ${
                        isActive ? 'text-white' : 'text-white/40'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="font-heading block text-lg tracking-[-0.01em] sm:text-xl">
                        {service.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-white/50">
                        {service.clientNeed}
                      </span>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'translate-x-0 text-white'
                        : '-translate-x-1 text-white/30 group-hover:translate-x-0 group-hover:text-white/75'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Interactive Service Detail Panel */}
          <div
            id="active-service-panel"
            role="tabpanel"
            aria-live="polite"
            className="min-w-0 lg:col-span-6 lg:sticky lg:top-28 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-9"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <span className="text-xs tabular-nums tracking-[0.04em] text-white/55">
                {activeService.number}  ·  Service Overview
              </span>
              <span className="text-xs text-white/45">
                bibeklamsal.tech
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-heading text-2xl tracking-[-0.01em] text-white sm:text-[28px]">
                {activeService.title}
              </h3>
              <p className="mt-2 text-sm text-white/60">
                {activeService.clientNeed}
              </p>

              <p className="mt-5 text-[15px] leading-relaxed text-white/80">
                {activeService.description}
              </p>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-xs tracking-wider text-white/50">
                  What You Receive
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {activeService.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-center gap-3 text-sm text-white/85"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-white/60"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => onSelectService(activeService.title)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span>Inquire About This Service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/85 whitespace-nowrap shrink-0 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  See Related Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
