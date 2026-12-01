import React from 'react';
import { CONTACT_EMAIL, PageRoute, TranslationBundle } from '../i18n/translations';

interface FooterProps {
  t: TranslationBundle;
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onNavigate }) => {
  return (
    <footer className="border-t border-[#ddc3b0] dark:border-[#5c4331] bg-[#fdebd3]/45 dark:bg-[#2a1d12] py-14 transition-colors duration-300">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-display text-[26px] font-normal text-[#322113] dark:text-[#f9f1e8]">
              Studio Remorino
            </p>
            <p className="mt-2 max-w-[38ch] text-[14px] leading-[1.65] text-[#745844] dark:text-[#ddc3b0]">
              {t.footer.tagline}
            </p>
            <p className="mt-3 text-[12px] text-[#888888] dark:text-[#b79279]">
              {t.footer.portfolioDemoNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
              {t.footer.practiceHeading}
            </p>
            <ul className="space-y-2 text-[13px] text-[#745844] dark:text-[#ddc3b0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#c8956c] transition-colors cursor-pointer"
                >
                  {t.nav.homeLabel}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#c8956c] transition-colors cursor-pointer"
                >
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('approach')}
                  className="hover:text-[#c8956c] transition-colors cursor-pointer"
                >
                  {t.nav.approach}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('team')}
                  className="hover:text-[#c8956c] transition-colors cursor-pointer"
                >
                  {t.nav.team}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('first-visit')}
                  className="hover:text-[#c8956c] transition-colors cursor-pointer"
                >
                  {t.nav.firstVisit}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#c8956c] transition-colors cursor-pointer"
                >
                  {t.nav.bookVisit}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
              {t.footer.locationHeading}
            </p>
            <p className="text-[13px] leading-[1.7] text-[#322113] dark:text-[#f9f1e8]">
              Via Remorino 18, CH-6648 Minusio
            </p>
            <p className="mt-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[13px] font-semibold text-[#c8956c] hover:text-[#b79279] transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-1 text-[13px] text-[#745844] dark:text-[#ddc3b0] tabular-nums">
              {t.footer.hours}
            </p>
            <p className="mt-2 text-[12px] text-[#888888] dark:text-[#b79279]">
              {t.footer.recognition}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-6 text-[12px] text-[#888888] dark:text-[#b79279] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Studio Remorino Sagl · Minusio, Ticino</p>
          <p>{t.footer.legal}</p>
        </div>
      </div>
    </footer>
  );
};
