import React, { useEffect, useRef, useState } from 'react';
import { Compass, Mail, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CONTACT_EMAIL, TranslationBundle } from '../i18n/translations';
import { PREMIUM_EASE } from './MotionPrimitives';

interface PortfolioBadgeProps {
  t: TranslationBundle['portfolioBadge'];
}

export const PortfolioBadge: React.FC<PortfolioBadgeProps> = ({ t }) => {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 hidden sm:flex flex-col items-end"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: PREMIUM_EASE }}
            role="dialog"
            aria-label={t.popoverTitle}
            className="mb-3 w-80 rounded-[18px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-5 shadow-[0_18px_40px_-16px_rgba(50,33,19,0.24)]"
          >
            <div className="mb-2.5 flex items-start justify-between gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c8956c]">
                sititicino.ch
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.closeLabel}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#745844] dark:text-[#ddc3b0] hover:bg-[#fdebd3] dark:hover:bg-[#2a1d12] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            <p className="font-display mb-2 text-[22px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8]">
              {t.popoverTitle}
            </p>
            <p className="mb-4 text-[13px] leading-[1.6] text-[#745844] dark:text-[#ddc3b0]">
              {t.popoverBody}
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="btn-organic-primary inline-flex w-full items-center justify-center gap-2 rounded-[7px] px-4 py-2.5 text-[13px] font-medium"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>{t.cta}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0]/95 dark:bg-[#3a2a1c]/95 px-4 text-[12px] font-medium text-[#322113] dark:text-[#f9f1e8] shadow-[0_8px_22px_-10px_rgba(50,33,19,0.2)] backdrop-blur-sm hover:border-[#c8956c] hover:text-[#c8956c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Compass className="h-3.5 w-3.5 text-[#c8956c]" strokeWidth={1.6} aria-hidden="true" />
        <span>{t.pillLabel}</span>
      </button>
    </div>
  );
};
