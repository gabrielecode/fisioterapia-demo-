import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PRACTICE_IMAGES } from '../data/practiceData';
import { CONTACT_EMAIL, PageRoute, TranslationBundle } from '../i18n/translations';
import { BotanicalCornerBranch } from './BotanicalIcons';
import { PREMIUM_EASE } from './MotionPrimitives';

interface HeroProps {
  t: TranslationBundle['hero'];
  onNavigate: (route: PageRoute) => void;
}

export const Hero: React.FC<HeroProps> = ({ t, onNavigate }) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle botanical corner line art */}
      <BotanicalCornerBranch className="animate-ambient pointer-events-none absolute right-2 top-20 h-44 w-44 text-[#c8956c]/30 dark:text-[#c8956c]/25 hidden lg:block" />

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Column (~45%): Amorphous organic-blob masked hero image + layered painted shapes */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -16, y: 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.7, ease: PREMIUM_EASE }}
          className="relative flex justify-center lg:col-span-5 lg:justify-start"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:ml-2">
            <svg
              viewBox="0 0 420 500"
              fill="none"
              aria-hidden="true"
              className="animate-ambient-reverse pointer-events-none absolute -left-8 -top-6 h-[108%] w-[108%]"
            >
              <path
                d="M202 32C289 19 367 73 391 154C415 235 397 346 332 414C267 482 153 490 88 432C23 374 17 254 44 166C71 78 115 45 202 32Z"
                fill="var(--accent-soft)"
                opacity="0.48"
              />
              <path
                d="M242 56C317 65 376 127 386 211C396 295 344 398 267 438C190 478 88 449 54 374C20 299 54 185 104 119C154 53 167 47 242 56Z"
                fill="var(--accent-mid)"
                opacity="0.22"
              />
              <path
                d="M174 88C252 62 346 112 361 196C376 280 318 372 238 408C158 444 76 410 49 326C22 242 96 114 174 88Z"
                fill="#c8956c"
                opacity="0.14"
              />
            </svg>

            <BotanicalCornerBranch className="animate-ambient pointer-events-none absolute -bottom-8 -left-10 h-36 w-36 rotate-180 text-[#c8956c]/40" />

            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id="hero-organic-blob" clipPathUnits="objectBoundingBox">
                  <path d="M0.49,0.03 C0.73,0.01 0.93,0.14 0.97,0.35 C1.01,0.56 0.93,0.82 0.74,0.93 C0.55,1.03 0.28,0.99 0.13,0.84 C-0.02,0.69 -0.02,0.41 0.08,0.22 C0.18,0.06 0.30,0.05 0.49,0.03 Z" />
                </clipPath>
              </defs>
            </svg>

            <div
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#fdebd3] dark:bg-[#3a2a1c] shadow-[0_24px_48px_-20px_rgba(50,33,19,0.22)]"
              style={{ clipPath: 'url(#hero-organic-blob)' }}
            >
              <img
                src={PRACTICE_IMAGES.heroStudio}
                alt={t.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column (~55%): Vertically centered copy */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: PREMIUM_EASE }}
          className="flex flex-col items-start lg:col-span-7 lg:pl-4"
        >
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
            {t.eyebrow}
          </p>

          <h1 className="font-display mb-6 text-[42px] font-normal leading-[1.15] tracking-[-0.015em] text-[#322113] dark:text-[#f9f1e8] sm:text-[50px] lg:text-[56px]">
            {t.title}
          </h1>

          <p className="mb-8 max-w-[54ch] text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
            {t.description}
          </p>

          <div className="mb-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="btn-organic-primary group inline-flex items-center gap-2.5 rounded-[7px] px-[26px] py-[13px] text-[14px] font-medium tracking-[0.02em] cursor-pointer"
            >
              <span>{t.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('first-visit')}
              className="btn-organic-ghost inline-flex items-center rounded-[7px] px-[22px] py-[12px] text-[14px] font-medium cursor-pointer"
            >
              {t.secondaryCta}
            </button>
          </div>

          {/* Contact / Location Detail Block with sage-green pin + info@sititicino.ch link */}
          <div className="flex items-start gap-2.5 pt-1">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div>
              <p className="text-[14px] font-semibold text-[#322113] dark:text-[#f9f1e8]">
                {t.addressTitle}
              </p>
              <p className="mt-0.5 text-[12px] text-[#888888] dark:text-[#b79279]">
                {t.addressSub.replace(CONTACT_EMAIL, '')}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-[#c8956c] underline decoration-[#c8956c]/40 underline-offset-2 hover:text-[#b79279]"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
