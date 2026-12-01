import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { CONTACT_EMAIL, PageRoute, TranslationBundle } from '../i18n/translations';
import { BotanicalArcFlourish } from './BotanicalIcons';
import { OrganicReveal } from './MotionPrimitives';

interface HomeOverviewSectionProps {
  t: TranslationBundle['homeOverview'];
  onNavigate: (route: PageRoute) => void;
}

export const HomeOverviewSection: React.FC<HomeOverviewSectionProps> = ({ t, onNavigate }) => {
  return (
    <>
      {/* 2-Column Editorial Topic Directory linking to dedicated pages */}
      <section className="relative bg-[#fdebd3]/65 dark:bg-[#332417] py-20 lg:py-24 transition-colors duration-300">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <OrganicReveal className="mx-auto mb-14 max-w-[540px] text-center">
            <BotanicalArcFlourish className="mx-auto mb-3 h-8 w-24 text-[#c8956c]/45" />
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.eyebrow}
            </p>
            <h2 className="font-display mb-4 text-[34px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[40px]">
              {t.title}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.description}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {t.topics.map((topic, index) => (
              <OrganicReveal key={topic.route} delay={index * 0.06}>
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
                    <p className="text-[15px] leading-[1.68] text-[#745844] dark:text-[#ddc3b0]">
                      {topic.summary}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#c8956c] group-hover:text-[#b79279] transition-colors">
                    <span>{topic.cta}</span>
                  </span>
                </button>
              </OrganicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Closing Call-to-Action Band */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <OrganicReveal className="mx-auto max-w-[780px] rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-8 sm:p-12 text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.closingEyebrow}
            </p>
            <h2 className="font-display mb-4 text-[32px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[38px]">
              {t.closingTitle}
            </h2>
            <p className="mx-auto mb-8 max-w-[52ch] text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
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
