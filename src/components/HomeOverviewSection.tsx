import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { CONTACT_EMAIL, PageRoute, TranslationBundle } from '../i18n/translations';
import { BotanicalArcFlourish } from './BotanicalIcons';
import { OrganicReveal } from './MotionPrimitives';

interface HomeOverviewSectionProps {
  t: TranslationBundle['homeOverview'];
  onNavigate: (route: PageRoute) => void;
  onOpenService: (serviceId: string) => void;
}

export const HomeOverviewSection: React.FC<HomeOverviewSectionProps> = ({
  t,
  onNavigate,
  onOpenService,
}) => {
  return (
    <>
      {/* 4-Point Studio Grounding Strip (Frameless Hairline Grid) */}
      <section className="border-y border-[#ddc3b0]/75 dark:border-[#5c4331] bg-[#fff8f0]/75 dark:bg-[#332417]/75 py-10">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.trustStrip.map((item, idx) => (
              <div
                key={item.value}
                className={`${
                  idx > 0
                    ? 'lg:border-l lg:border-[#ddc3b0]/65 lg:dark:border-[#5c4331] lg:pl-7'
                    : ''
                }`}
              >
                <p className="font-display text-[26px] font-normal leading-none text-[#322113] dark:text-[#f9f1e8] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 text-[13px] leading-[1.55] text-[#745844] dark:text-[#ddc3b0]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2-Column Editorial Topic Directory linking to dedicated pages */}
      <section className="relative bg-[#fdebd3]/65 dark:bg-[#332417] py-20 lg:py-24 transition-colors duration-300">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <OrganicReveal className="mx-auto mb-14 max-w-[580px] text-center">
            <BotanicalArcFlourish className="mx-auto mb-3 h-8 w-24 text-[#c8956c]/45" />
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.eyebrow}
            </p>
            <h2 className="font-display mb-4 text-[34px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[40px] text-balance">
              {t.title}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.description}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {t.topics.map((topic, index) => (
              <OrganicReveal key={topic.route} delay={index * 0.05}>
                <button
                  type="button"
                  onClick={() => onNavigate(topic.route)}
                  className="group flex h-full w-full flex-col justify-between rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7 sm:p-8 text-left transition-colors duration-200 hover:border-[#c8956c] cursor-pointer"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-display text-[28px] font-normal leading-none text-[#c8956c] tabular-nums">
                        {topic.number}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-[#c8956c] transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display mb-2.5 text-[26px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8]">
                      {topic.title}
                    </h3>
                    <p className="mb-4 text-[15px] leading-[1.68] text-[#745844] dark:text-[#ddc3b0]">
                      {topic.summary}
                    </p>
                    <p className="border-t border-[#ddc3b0]/65 dark:border-[#5c4331] pt-3 text-[13px] leading-[1.55] text-[#888888] dark:text-[#b79279]">
                      {topic.highlight}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#c8956c] group-hover:text-[#b79279] transition-colors">
                    <span>{topic.cta}</span>
                  </span>
                </button>
              </OrganicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Real-Life Clinical Situations (Clean Hairline Editorial Grid) */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <OrganicReveal className="mx-auto mb-14 max-w-[600px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.situationsEyebrow}
            </p>
            <h2 className="font-display mb-4 text-[34px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[40px] text-balance">
              {t.situationsTitle}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.situationsDescription}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-x-12 gap-y-10 border-t border-[#ddc3b0] dark:border-[#5c4331] pt-10 md:grid-cols-2">
            {t.situations.map((item, idx) => (
              <OrganicReveal
                key={item.title}
                delay={idx * 0.05}
                className="flex flex-col justify-between border-b border-[#ddc3b0]/70 dark:border-[#5c4331] pb-8"
              >
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
                    {item.eyebrow}
                  </p>
                  <h3 className="font-display mb-3 text-[25px] font-normal leading-[1.22] text-[#322113] dark:text-[#f9f1e8]">
                    {item.title}
                  </h3>
                  <p className="mb-5 text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenService(item.recommendedServiceId)}
                  className="group inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-[#c8956c] hover:text-[#b79279] transition-colors cursor-pointer"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </button>
              </OrganicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Stories from Minusio, Ascona & Lugano */}
      <section className="bg-[#fdebd3]/55 dark:bg-[#332417] py-20 lg:py-24 transition-colors duration-300">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <OrganicReveal className="mx-auto mb-14 max-w-[580px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.storiesEyebrow}
            </p>
            <h2 className="font-display mb-4 text-[34px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[40px] text-balance">
              {t.storiesTitle}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.storiesDescription}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {t.stories.map((story, idx) => (
              <OrganicReveal key={story.name} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7">
                  <div>
                    <p className="mb-3 text-[12px] font-medium text-[#888888] dark:text-[#b79279]">
                      {story.therapy}
                    </p>
                    <blockquote className="font-display mb-6 text-[22px] italic leading-[1.35] text-[#322113] dark:text-[#f9f1e8]">
                      {story.quote}
                    </blockquote>
                  </div>

                  <div className="border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-4">
                    <p className="mb-2 text-[13px] leading-[1.6] text-[#745844] dark:text-[#ddc3b0]">
                      {story.outcome}
                    </p>
                    <p className="text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]">
                      {story.name}
                    </p>
                    <p className="text-[12px] text-[#888888] dark:text-[#b79279]">
                      {story.context}
                    </p>
                  </div>
                </article>
              </OrganicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Closing Call-to-Action Band */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <OrganicReveal className="mx-auto max-w-[820px] rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-8 sm:p-12 text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.closingEyebrow}
            </p>
            <h2 className="font-display mb-4 text-[32px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[38px] text-balance">
              {t.closingTitle}
            </h2>
            <p className="mx-auto mb-8 max-w-[54ch] text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.closingDescription}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="btn-organic-primary group inline-flex items-center gap-2 rounded-[7px] px-6 py-3 text-[14px] font-medium cursor-pointer"
              >
                <span>{t.closingPrimaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="btn-organic-ghost inline-flex items-center gap-2 rounded-[7px] px-5 py-3 text-[14px] font-medium"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>{t.closingEmailCta}</span>
              </a>
            </div>
          </OrganicReveal>
        </div>
      </section>
    </>
  );
};
