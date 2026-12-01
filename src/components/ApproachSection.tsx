import React from 'react';
import { Check } from 'lucide-react';
import { PRACTICE_IMAGES } from '../data/practiceData';
import { TranslationBundle } from '../i18n/translations';
import { BotanicalCornerBranch } from './BotanicalIcons';
import { OrganicReveal } from './MotionPrimitives';

interface ApproachSectionProps {
  t: TranslationBundle['approachSection'];
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({ t }) => {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-[#fdebd3]/70 dark:bg-[#332417] mt-6 pt-16 pb-24 lg:pt-20 lg:pb-28 transition-colors duration-300"
    >
      <BotanicalCornerBranch className="animate-ambient-reverse pointer-events-none absolute -left-8 top-10 h-44 w-44 text-[#c8956c]/25 hidden lg:block" />

      <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
        {/* Centered Header */}
        <OrganicReveal className="mx-auto mb-16 max-w-[600px] text-center lg:mb-20">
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

        {/* Zig-Zag Band 1: Image Left, Copy Right */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <OrganicReveal className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[520px]">
              <div
                aria-hidden="true"
                className="animate-ambient absolute -bottom-4 -left-4 h-full w-full rounded-[24px] bg-[#ddc3b0]/55 dark:bg-[#5c4331]/50"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c]">
                <img
                  src={PRACTICE_IMAGES.manualSession}
                  alt={t.band1ImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </OrganicReveal>

          <OrganicReveal delay={0.08} className="lg:col-span-6 lg:pl-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
              {t.band1Eyebrow}
            </p>
            <h3 className="font-display mb-4 text-[28px] font-normal leading-[1.22] text-[#322113] dark:text-[#f9f1e8] sm:text-[32px]">
              {t.band1Title}
            </h3>
            <p className="mb-4 text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.band1Body}
            </p>
            <p className="mb-6 text-[15px] leading-[1.7] text-[#745844]/95 dark:text-[#ddc3b0]/95">
              {t.band1BodySecond}
            </p>

            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#322113] dark:text-[#f9f1e8]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-sage)]" strokeWidth={1.75} />
                <span>{t.band1Bullet1}</span>
              </li>
              <li className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#322113] dark:text-[#f9f1e8]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-sage)]" strokeWidth={1.75} />
                <span>{t.band1Bullet2}</span>
              </li>
            </ul>
          </OrganicReveal>
        </div>

        {/* Zig-Zag Band 2: Copy Left, Image Right */}
        <div className="mt-20 grid grid-cols-1 items-center gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          <OrganicReveal className="order-2 lg:order-1 lg:col-span-6 lg:pr-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
              {t.band2Eyebrow}
            </p>
            <h3 className="font-display mb-4 text-[28px] font-normal leading-[1.22] text-[#322113] dark:text-[#f9f1e8] sm:text-[32px]">
              {t.band2Title}
            </h3>
            <p className="mb-4 text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.band2Body}
            </p>
            <p className="mb-8 text-[15px] leading-[1.7] text-[#745844]/95 dark:text-[#ddc3b0]/95">
              {t.band2BodySecond}
            </p>

            {/* Grounded Organic Proof Figures */}
            <div className="grid grid-cols-2 gap-6 border-t border-[#ddc3b0] dark:border-[#5c4331] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-[32px] font-normal leading-none text-[#322113] dark:text-[#f9f1e8] tabular-nums">
                  93.4%
                </p>
                <p className="mt-2 text-[12px] leading-snug text-[#745844] dark:text-[#ddc3b0]">
                  {t.stat1Label}
                </p>
              </div>
              <div>
                <p className="font-display text-[32px] font-normal leading-none text-[#322113] dark:text-[#f9f1e8] tabular-nums">
                  1,420+
                </p>
                <p className="mt-2 text-[12px] leading-snug text-[#745844] dark:text-[#ddc3b0]">
                  {t.stat2Label}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-[32px] font-normal leading-none text-[#322113] dark:text-[#f9f1e8] tabular-nums">
                  50 min
                </p>
                <p className="mt-2 text-[12px] leading-snug text-[#745844] dark:text-[#ddc3b0]">
                  {t.stat3Label}
                </p>
              </div>
            </div>
          </OrganicReveal>

          <OrganicReveal delay={0.08} className="order-1 relative lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-[520px]">
              <div
                aria-hidden="true"
                className="animate-ambient-reverse absolute -bottom-4 -right-4 h-full w-full rounded-[24px] bg-[#b79279]/30 dark:bg-[#5c4331]/50"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c]">
                <img
                  src={PRACTICE_IMAGES.seniorMobility}
                  alt={t.band2ImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </OrganicReveal>
        </div>

        {/* Three Clinical Pillars (Frameless Editorial Columns) */}
        <div className="mt-24 border-t border-[#ddc3b0] dark:border-[#5c4331] pt-20">
          <OrganicReveal className="mx-auto mb-14 max-w-[580px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.pillarsEyebrow}
            </p>
            <h3 className="font-display mb-4 text-[30px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[36px] text-balance">
              {t.pillarsTitle}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.pillarsDescription}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.pillars.map((pillar, idx) => (
              <OrganicReveal
                key={pillar.number}
                delay={idx * 0.06}
                className="border-t border-[#ddc3b0] dark:border-[#5c4331] pt-6"
              >
                <span className="font-display mb-3 block text-[30px] font-normal leading-none text-[#c8956c] tabular-nums">
                  {pillar.number}
                </span>
                <h4 className="font-display mb-3 text-[23px] font-normal leading-[1.25] text-[#322113] dark:text-[#f9f1e8]">
                  {pillar.title}
                </h4>
                <p className="text-[14px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                  {pillar.body}
                </p>
              </OrganicReveal>
            ))}
          </div>
        </div>

        {/* Ticino Medical Network & Practice Environment */}
        <div className="mt-24 border-t border-[#ddc3b0] dark:border-[#5c4331] pt-20">
          <OrganicReveal className="mx-auto mb-12 max-w-[580px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.networkEyebrow}
            </p>
            <h3 className="font-display mb-4 text-[30px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[36px] text-balance">
              {t.networkTitle}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.networkDescription}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {t.networkCards.map((card, idx) => (
              <OrganicReveal key={card.title} delay={idx * 0.07}>
                <div className="h-full rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7 sm:p-9">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
                    {card.eyebrow}
                  </p>
                  <h4 className="font-display mb-3 text-[25px] font-normal leading-[1.24] text-[#322113] dark:text-[#f9f1e8]">
                    {card.title}
                  </h4>
                  <p className="mb-6 text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                    {card.body}
                  </p>
                  <ul className="space-y-2.5 border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-5">
                    {card.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#322113] dark:text-[#f9f1e8]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </OrganicReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
