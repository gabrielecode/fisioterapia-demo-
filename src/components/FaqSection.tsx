import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TranslationBundle } from '../i18n/translations';
import { OrganicReveal, PREMIUM_EASE } from './MotionPrimitives';

interface FaqSectionProps {
  t: TranslationBundle['faqSection'];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ t }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-[920px] px-6 lg:px-12">
        <OrganicReveal className="mx-auto mb-12 max-w-[540px] text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
            {t.eyebrow}
          </p>
          <h2 className="font-display mb-4 text-[32px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[38px]">
            {t.title}
          </h2>
          <p className="text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
            {t.description}
          </p>
        </OrganicReveal>

        <div className="divide-y divide-[#ddc3b0] dark:divide-[#5c4331] border-y border-[#ddc3b0] dark:border-[#5c4331]">
          {t.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="py-1">
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#c8956c] cursor-pointer"
                >
                  <span
                    className={`text-[16px] font-semibold leading-[1.45] transition-colors ${
                      isOpen
                        ? 'text-[#c8956c]'
                        : 'text-[#322113] dark:text-[#f9f1e8]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#c8956c] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.24, ease: PREMIUM_EASE }}
                      className="pb-5 pr-8"
                    >
                      <p className="text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
