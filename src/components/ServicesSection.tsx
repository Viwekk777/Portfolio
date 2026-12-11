import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Code2,
  Gauge,
  Globe,
  HardDriveUpload,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { ServiceIconKey, SERVICES_LIST } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceIconKey, typeof Globe> = {
  wordpress: Globe,
  woocommerce: ShoppingBag,
  'seo-geo': SearchCheck,
  performance: Gauge,
  security: ShieldCheck,
  maintenance: Wrench,
  hosting: HardDriveUpload,
  'custom-dev': Code2,
  'design-3d': Box,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES_LIST[0].id);

  const activeService =
    SERVICES_LIST.find((service) => service.id === activeId) ?? SERVICES_LIST[0];
  const ActiveIcon = SERVICE_ICONS[activeService.icon];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/92 backdrop-blur-sm px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 min-w-0">
            <p className="text-xs tracking-wider text-white/55">
              Client Solutions &amp; Capabilities
            </p>
            <h2
              id="services-heading"
              className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.01em] text-white text-balance"
            >
              Web solutions designed to help your business launch, sell, rank, and stay reliable.
            </h2>
          </div>
          <div className="lg:col-span-5 min-w-0">
            <p className="text-sm leading-relaxed text-white/70">
              Select any capability below to inspect what is included, the business problem it solves, and how I approach implementation honestly and directly.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Interactive Service Selector List (01 - 09) */}
          <div
            role="tablist"
            aria-label="Service categories"
            className="min-w-0 lg:col-span-6 divide-y divide-white/10 border-t border-b border-white/10"
          >
            {SERVICES_LIST.map((service) => {
              const isActive = service.id === activeService.id;
              const ItemIcon = SERVICE_ICONS[service.icon];

              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="active-service-panel"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`group flex w-full min-w-0 items-center justify-between gap-3 px-3 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white sm:px-4 sm:py-4.5 ${
                    isActive
                      ? 'bg-white/[0.05] text-white'
                      : 'text-white/65 hover:bg-white/[0.025] hover:text-white'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <span
                      className={`mt-1 w-6 shrink-0 text-xs tabular-nums transition-colors ${
                        isActive ? 'text-white' : 'text-white/40'
                      }`}
                    >
                      {service.number}
                    </span>

                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isActive
                          ? 'border-white/25 bg-white/10 text-white'
                          : 'border-white/10 bg-white/[0.02] text-white/55 group-hover:text-white/80'
                      }`}
                    >
                      <ItemIcon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="font-heading block text-base leading-snug tracking-[-0.01em] sm:text-[17px]">
                        {service.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-white/50">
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
            className="min-w-0 lg:col-span-6 lg:sticky lg:top-24 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white">
                  <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-xs tabular-nums tracking-[0.04em] text-white/60">
                  {activeService.number} · Solution Overview
                </span>
              </div>
              <span className="text-xs text-white/45 shrink-0">
                bibeklamsal.tech
              </span>
            </div>

            <div className="mt-5">
              <h3 className="font-heading text-2xl leading-snug tracking-[-0.01em] text-white sm:text-[26px]">
                {activeService.title}
              </h3>
              <p className="mt-1.5 text-sm text-white/65">
                {activeService.headlineBenefit}
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                {activeService.description}
              </p>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs tracking-wider text-white/50">
                  Scope &amp; Deliverables
                </p>
                <ul
                  className={`mt-3 grid gap-x-5 gap-y-2 ${
                    activeService.includes.length >= 6
                      ? 'sm:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {activeService.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/85"
                    >
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-white/65"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeService.honestNote && (
                <div className="mt-4 rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-xs leading-relaxed text-white/65">
                  <span className="font-medium text-white/85">Scope note: </span>
                  {activeService.honestNote}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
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
