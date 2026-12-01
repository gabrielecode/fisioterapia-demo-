import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TranslationBundle } from '../i18n/translations';
import { BotanicalCornerBranch } from './BotanicalIcons';
import { OrganicReveal, PREMIUM_EASE } from './MotionPrimitives';

interface FirstVisitSectionProps {
  t: TranslationBundle['firstVisitSection'];
}

export const FirstVisitSection: React.FC<FirstVisitSectionProps> = ({ t }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStep = t.steps[activeStepIndex] ?? t.steps[0];

  return (
    <section
      id="first-visit"
      className="relative overflow-hidden bg-[#fdebd3]/70 dark:bg-[#332417] mt-6 pt-16 pb-20 lg:pt-20 lg:pb-24 transition-colors duration-300"
    >
      <BotanicalCornerBranch className="animate-ambient pointer-events-none absolute -right-10 bottom-8 h-44 w-44 rotate-180 text-[#c8956c]/25 hidden lg:block" />

      <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
        {/* Centered Header */}
        <OrganicReveal className="mx-auto mb-16 max-w-[560px] text-center">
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

        {/* Two-Column Sequential Flow */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive 01 / 02 / 03 Editorial Step List */}
          <div className="divide-y divide-[#ddc3b0] dark:divide-[#5c4331] border-y border-[#ddc3b0] dark:border-[#5c4331] lg:col-span-6">
            {t.steps.map((step, index) => {
              const isSelected = index === activeStepIndex;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  aria-expanded={isSelected}
                  className="group flex w-full items-start gap-5 py-6 text-left transition-colors cursor-pointer"
                >
                  <span
                    className={`font-display text-[32px] font-normal leading-none tabular-nums transition-colors duration-200 ${
                      isSelected
                        ? 'text-[#c8956c]'
                        : 'text-[#b79279]/75 group-hover:text-[#c8956c]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3
                        className={`text-[17px] font-semibold transition-colors duration-200 ${
                          isSelected
                            ? 'text-[#322113] dark:text-[#f9f1e8]'
                            : 'text-[#322113]/80 dark:text-[#f9f1e8]/80 group-hover:text-[#322113] dark:group-hover:text-[#f9f1e8]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <span className="text-[12px] font-medium text-[#888888] dark:text-[#b79279] tabular-nums">
                        {step.duration}
                      </span>
                    </div>

                    <p className="mt-2 text-[14px] leading-[1.65] text-[#745844] dark:text-[#ddc3b0]">
                      {step.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Step Details & Practical Preparation */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeStep.stepNumber}-${activeStep.title}`}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: PREMIUM_EASE }}
                className="rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7 sm:p-9"
              >
                <div className="mb-3 flex items-center gap-2 text-[12px] text-[#888888] dark:text-[#b79279] tabular-nums">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
                    {t.stepPrefix} {activeStep.stepNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStep.duration}</span>
                </div>

                <h3 className="font-display mb-4 text-[28px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8]">
                  {activeStep.title}
                </h3>

                <p className="mb-6 text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                  {activeStep.details}
                </p>

                <div className="border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-5">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
                    {t.goodToKnowLabel}
                  </p>
                  <ul className="space-y-3">
                    {activeStep.preparation.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#322113] dark:text-[#f9f1e8]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pre-Visit Practical Checklist */}
        <div className="mt-20 border-t border-[#ddc3b0] dark:border-[#5c4331] pt-16">
          <OrganicReveal className="mx-auto mb-10 max-w-[580px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.checklistEyebrow}
            </p>
            <h3 className="font-display mb-3 text-[30px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[34px] text-balance">
              {t.checklistTitle}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.checklistDescription}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {t.checklistGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7"
              >
                <h4 className="font-display mb-4 text-[24px] font-normal text-[#322113] dark:text-[#f9f1e8]">
                  {group.title}
                </h4>
                <ul className="space-y-3 border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#745844] dark:text-[#ddc3b0]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 6-Week Recovery Milestones */}
        <div className="mt-20 border-t border-[#ddc3b0] dark:border-[#5c4331] pt-16">
          <OrganicReveal className="mx-auto mb-10 max-w-[540px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.timelineEyebrow}
            </p>
            <h3 className="font-display text-[28px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[34px] text-balance">
              {t.timelineTitle}
            </h3>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.timelineMilestones.map((milestone) => (
              <div
                key={milestone.phase}
                className="border-t border-[#ddc3b0] dark:border-[#5c4331] pt-5"
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
                  {milestone.phase}
                </p>
                <h4 className="font-display mb-2.5 text-[22px] font-normal leading-[1.25] text-[#322113] dark:text-[#f9f1e8]">
                  {milestone.title}
                </h4>
                <p className="text-[14px] leading-[1.68] text-[#745844] dark:text-[#ddc3b0]">
                  {milestone.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
