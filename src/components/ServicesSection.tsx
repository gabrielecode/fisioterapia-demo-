import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ServiceCategory } from '../data/practiceData';
import { LocalizedService, TranslationBundle } from '../i18n/translations';
import { BotanicalArcFlourish, ServiceBotanicalEmblem } from './BotanicalIcons';
import { OrganicReveal, PREMIUM_EASE } from './MotionPrimitives';

interface ServicesSectionProps {
  t: TranslationBundle['servicesSection'];
  selectedCategory: 'all' | ServiceCategory;
  onSelectCategory: (cat: 'all' | ServiceCategory) => void;
  activeServiceId: string;
  onSelectService: (id: string) => void;
  onRequestService: (service: LocalizedService) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  t,
  selectedCategory,
  onSelectCategory,
  activeServiceId,
  onSelectService,
  onRequestService,
}) => {
  const prefersReduced = useReducedMotion();

  const visibleServices =
    selectedCategory === 'all'
      ? t.items
      : t.items.filter((item) => item.category === selectedCategory);

  const activeService =
    t.items.find((s) => s.id === activeServiceId) ?? visibleServices[0] ?? t.items[0];

  return (
    <section id="services" className="relative pt-10 pb-24 lg:pt-12 lg:pb-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
        {/* Centered Intro Block */}
        <OrganicReveal className="mx-auto flex max-w-[520px] flex-col items-center text-center">
          <BotanicalArcFlourish className="mb-3 h-8 w-24 text-[#c8956c]/45" />
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
            {t.eyebrow}
          </p>
          <h2 className="font-display mb-5 text-[34px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[40px]">
            {t.title}
          </h2>
          <p className="text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
            {t.description}
          </p>
        </OrganicReveal>

        {/* Clean Interactive Category Filter */}
        <div
          className="mt-10 flex justify-center"
          role="tablist"
          aria-label={t.eyebrow}
        >
          <div className="inline-flex items-center gap-1 rounded-[10px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-1">
            {(
              [
                { id: 'all', label: t.tabAll },
                { id: 'physiotherapy', label: t.tabPhysio },
                { id: 'holistic', label: t.tabHolistic },
              ] as const
            ).map((tab) => {
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(tab.id)}
                  className={`whitespace-nowrap shrink-0 rounded-[7px] px-4 py-2 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#c8956c] text-white'
                      : 'text-[#745844] dark:text-[#ddc3b0] hover:text-[#322113] dark:hover:text-[#f9f1e8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Frameless Circular Service Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((service, index) => {
            const isActive = service.id === activeService.id;
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.055, 0.38),
                  ease: PREMIUM_EASE,
                }}
                aria-pressed={isActive}
                className="group flex flex-col items-center text-center focus-visible:outline-none cursor-pointer"
              >
                {/* Signature Double-Ring Circular Frame */}
                <div
                  className={`wellness-ring-frame mb-5 flex h-[132px] w-[132px] items-center justify-center ${
                    isActive
                      ? 'shadow-[0_0_0_6px_var(--bg-base),0_0_0_8px_#c8956c,0_16px_32px_-14px_rgba(200,149,108,0.45)]'
                      : 'group-hover:shadow-[0_0_0_6px_var(--bg-base),0_0_0_7px_#b79279,0_14px_28px_-14px_rgba(50,33,19,0.22)]'
                  }`}
                >
                  <div
                    className={`flex h-full w-full items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04] ${
                      isActive
                        ? 'bg-[#fdebd3] dark:bg-[#493524]'
                        : 'bg-[#fff8f0] dark:bg-[#3a2a1c]'
                    }`}
                  >
                    <ServiceBotanicalEmblem
                      emblem={service.emblem}
                      className="h-16 w-16 text-[#c8956c]"
                    />
                  </div>
                </div>

                {/* Bold Service Name */}
                <span
                  className={`text-[16px] font-semibold leading-snug transition-colors duration-200 ${
                    isActive
                      ? 'text-[#c8956c]'
                      : 'text-[#322113] dark:text-[#f9f1e8] group-hover:text-[#c8956c]'
                  }`}
                >
                  {service.name}
                </span>

                {/* Small Muted Sub-Label */}
                <span className="mt-1 text-[12px] text-[#888888] dark:text-[#b79279]">
                  {service.subLabel}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Therapy Clinical Detail Panel */}
        <div className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeService.id}-${activeService.name}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: PREMIUM_EASE }}
              className="mx-auto max-w-[960px] rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7 sm:p-10 shadow-[0_14px_36px_-22px_rgba(50,33,19,0.16)]"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  {/* Unboxed Typographic Metadata */}
                  <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium text-[#888888] dark:text-[#b79279] tabular-nums">
                    <span className="text-[#c8956c] uppercase tracking-[0.14em] text-[11px] font-semibold">
                      {activeService.category === 'physiotherapy'
                        ? t.categoryPhysio
                        : t.categoryHolistic}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeService.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeService.coverage}</span>
                  </div>

                  <h3 className="font-display mb-3 text-[28px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[32px]">
                    {activeService.name}
                  </h3>

                  <p className="mb-4 text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                    {activeService.summary}
                  </p>

                  <p className="text-[14px] leading-[1.65] text-[#745844]/90 dark:text-[#ddc3b0]/90">
                    {activeService.sessionFocus}
                  </p>
                </div>

                <div className="border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
                    {t.oftenChosenFor}
                  </p>

                  <ul className="mb-6 space-y-2.5">
                    {activeService.idealFor.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#322113] dark:text-[#f9f1e8]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ddc3b0]/60 dark:border-[#5c4331] pt-5">
                    <span className="text-[12px] text-[#888888] dark:text-[#b79279]">
                      {t.leadLabel}:{' '}
                      <strong className="font-medium text-[#322113] dark:text-[#f9f1e8]">
                        {activeService.leadSpecialist}
                      </strong>
                    </span>

                    <button
                      type="button"
                      onClick={() => onRequestService(activeService)}
                      className="btn-organic-primary group inline-flex items-center gap-2 rounded-[7px] px-5 py-2.5 text-[13px] font-medium cursor-pointer"
                    >
                      <span>{t.requestTherapyCta}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
