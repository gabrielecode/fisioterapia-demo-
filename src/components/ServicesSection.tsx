import React from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ServiceCategory } from '../data/practiceData';
import { CONTACT_EMAIL, LocalizedService, TranslationBundle } from '../i18n/translations';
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

  const handleSymptomSelect = (serviceId: string) => {
    const matched = t.items.find((s) => s.id === serviceId);
    if (matched && selectedCategory !== 'all' && matched.category !== selectedCategory) {
      onSelectCategory('all');
    }
    onSelectService(serviceId);
    const panel = document.getElementById('service-detail-panel');
    if (panel) {
      panel.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section id="services" className="relative pt-10 pb-24 lg:pt-12 lg:pb-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
        {/* Centered Intro Block */}
        <OrganicReveal className="mx-auto flex max-w-[560px] flex-col items-center text-center">
          <BotanicalArcFlourish className="mb-3 h-8 w-24 text-[#c8956c]/45" />
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
            {t.eyebrow}
          </p>
          <h2 className="font-display mb-5 text-[34px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[40px] text-balance">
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
        <div id="service-detail-panel" className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeService.id}-${activeService.name}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: PREMIUM_EASE }}
              className="mx-auto max-w-[1000px] rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7 sm:p-10 shadow-[0_14px_36px_-22px_rgba(50,33,19,0.16)]"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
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

                  <h3 className="font-display mb-3 text-[28px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[34px]">
                    {activeService.name}
                  </h3>

                  <p className="mb-4 text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                    {activeService.summary}
                  </p>

                  <p className="mb-6 text-[14px] leading-[1.68] text-[#745844]/95 dark:text-[#ddc3b0]/95">
                    {activeService.sessionFocus}
                  </p>

                  <div className="grid grid-cols-1 gap-5 border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-5 sm:grid-cols-2">
                    <div>
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c8956c]">
                        {t.expectedOutcomeLabel}
                      </p>
                      <p className="text-[13px] leading-[1.6] text-[#322113] dark:text-[#f9f1e8]">
                        {activeService.expectedOutcome}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c8956c]">
                        {t.sessionRhythmLabel}
                      </p>
                      <p className="text-[13px] leading-[1.6] text-[#322113] dark:text-[#f9f1e8]">
                        {activeService.sessionRhythm}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
                    {t.oftenChosenFor}
                  </p>

                  <ul className="mb-6 space-y-3">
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

        {/* Interactive Symptom Orientation Band */}
        <div className="mt-24 border-t border-[#ddc3b0] dark:border-[#5c4331] pt-20">
          <OrganicReveal className="mx-auto mb-12 max-w-[580px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.symptomEyebrow}
            </p>
            <h3 className="font-display mb-4 text-[30px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[36px] text-balance">
              {t.symptomTitle}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.symptomDescription}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.symptomGuides.map((guide) => {
              const targetService = t.items.find((s) => s.id === guide.serviceId);
              const isMatched = guide.serviceId === activeService.id;
              return (
                <button
                  key={guide.symptom}
                  type="button"
                  onClick={() => handleSymptomSelect(guide.serviceId)}
                  className={`group flex h-full flex-col justify-between rounded-[16px] border p-6 text-left transition-colors cursor-pointer ${
                    isMatched
                      ? 'border-[#c8956c] bg-[#fdebd3]/70 dark:bg-[#493524]/70'
                      : 'border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] hover:border-[#c8956c]'
                  }`}
                >
                  <div>
                    <h4 className="mb-2 text-[15px] font-semibold leading-[1.45] text-[#322113] dark:text-[#f9f1e8]">
                      {guide.symptom}
                    </h4>
                    <p className="mb-4 text-[13px] leading-[1.6] text-[#745844] dark:text-[#ddc3b0]">
                      {guide.explanation}
                    </p>
                  </div>

                  {targetService && (
                    <span className="inline-flex items-center gap-1.5 border-t border-[#ddc3b0]/60 dark:border-[#5c4331] pt-3 text-[12px] font-semibold text-[#c8956c]">
                      <span>
                        {t.symptomMatchPrefix}: {targetService.name}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.6}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swiss Insurance & Tariff Clarity Band */}
        <div className="mt-24 rounded-[24px] bg-[#fdebd3]/70 dark:bg-[#332417] p-8 sm:p-12">
          <OrganicReveal className="mx-auto mb-10 max-w-[580px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.insuranceEyebrow}
            </p>
            <h3 className="font-display mb-4 text-[30px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[36px] text-balance">
              {t.insuranceTitle}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.insuranceDescription}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {t.insurancePaths.map((path) => (
              <div
                key={path.title}
                className="rounded-[18px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7"
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
                  {path.label}
                </p>
                <h4 className="font-display mb-3 text-[24px] font-normal text-[#322113] dark:text-[#f9f1e8]">
                  {path.title}
                </h4>
                <p className="mb-5 text-[14px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                  {path.details}
                </p>

                <ul className="space-y-2.5 border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-4">
                  {path.notes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#322113] dark:text-[#f9f1e8]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-center text-[13px] text-[#745844] dark:text-[#ddc3b0]">
            <span>{t.insuranceActionNote}</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#c8956c] underline decoration-[#c8956c]/40 underline-offset-2 hover:text-[#b79279]"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
