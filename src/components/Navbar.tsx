import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { ServiceCategory } from '../data/practiceData';
import { LANGUAGE_OPTIONS, Locale, PageRoute, TranslationBundle } from '../i18n/translations';

interface NavbarProps {
  activeRoute: PageRoute;
  isDark: boolean;
  locale: Locale;
  t: TranslationBundle;
  onChangeLocale: (locale: Locale) => void;
  onToggleTheme: () => void;
  onNavigate: (route: PageRoute) => void;
  onSelectCategoryAndNavigate: (category: ServiceCategory) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  isDark,
  locale,
  t,
  onChangeLocale,
  onToggleTheme,
  onNavigate,
  onSelectCategoryAndNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigateTo = (route: PageRoute) => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    onNavigate(route);
  };

  const currentLang = LANGUAGE_OPTIONS.find((opt) => opt.code === locale) ?? LANGUAGE_OPTIONS[0];
  const isSolidHeader = scrolled || activeRoute !== 'home';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolidHeader
          ? 'bg-[#fff8f0]/92 dark:bg-[#3a2a1c]/92 backdrop-blur-md border-b border-[#ddc3b0] dark:border-[#5c4331]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-[1200px] items-center justify-between gap-4 px-5 lg:gap-8 lg:px-12">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[14px] font-semibold tracking-[0.04em] text-[#322113] dark:text-[#f9f1e8] transition-colors"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] text-[#c8956c]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 19V7" strokeLinecap="round" />
              <path d="M12 14C8.5 13 6.5 10.5 7 7.5C9.8 7.8 11.8 10 12 14Z" strokeLinejoin="round" />
              <path d="M12 11.5C15.2 10.5 17 8.2 16.5 5.5C13.8 5.8 12.2 7.8 12 11.5Z" strokeLinejoin="round" />
            </svg>
          </span>
          <span>Studio Remorino</span>
        </a>

        {/* Zone 2: 4 Uppercase Navigation Links (Each leads to its dedicated page) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          <div ref={servicesRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              data-active={activeRoute === 'services'}
              className={`nav-link-underline flex items-center gap-1 whitespace-nowrap shrink-0 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 cursor-pointer ${
                activeRoute === 'services'
                  ? 'text-[#c8956c]'
                  : 'text-[#322113] dark:text-[#f9f1e8] hover:text-[#c8956c]'
              }`}
            >
              <span>{t.nav.services}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.6}
              />
            </button>

            {servicesOpen && (
              <div
                className="absolute left-0 top-full mt-3 w-60 rounded-[16px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-2 shadow-[0_12px_32px_-12px_rgba(50,33,19,0.18)]"
                role="menu"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setServicesOpen(false);
                    onSelectCategoryAndNavigate('physiotherapy');
                  }}
                  className="w-full rounded-[10px] px-3.5 py-2.5 text-left text-[13px] font-medium text-[#322113] dark:text-[#f9f1e8] hover:bg-[#fdebd3]/70 dark:hover:bg-[#2a1d12]/70 hover:text-[#c8956c] transition-colors cursor-pointer"
                >
                  {t.nav.physioCare}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setServicesOpen(false);
                    onSelectCategoryAndNavigate('holistic');
                  }}
                  className="w-full rounded-[10px] px-3.5 py-2.5 text-left text-[13px] font-medium text-[#322113] dark:text-[#f9f1e8] hover:bg-[#fdebd3]/70 dark:hover:bg-[#2a1d12]/70 hover:text-[#c8956c] transition-colors cursor-pointer"
                >
                  {t.nav.holisticCare}
                </button>
              </div>
            )}
          </div>

          <a
            href="#/approach"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('approach');
            }}
            data-active={activeRoute === 'approach'}
            className={`nav-link-underline whitespace-nowrap shrink-0 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${
              activeRoute === 'approach'
                ? 'text-[#c8956c]'
                : 'text-[#322113] dark:text-[#f9f1e8] hover:text-[#c8956c]'
            }`}
          >
            {t.nav.approach}
          </a>

          <a
            href="#/team"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('team');
            }}
            data-active={activeRoute === 'team'}
            className={`nav-link-underline whitespace-nowrap shrink-0 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${
              activeRoute === 'team'
                ? 'text-[#c8956c]'
                : 'text-[#322113] dark:text-[#f9f1e8] hover:text-[#c8956c]'
            }`}
          >
            {t.nav.team}
          </a>

          <a
            href="#/first-visit"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('first-visit');
            }}
            data-active={activeRoute === 'first-visit'}
            className={`nav-link-underline whitespace-nowrap shrink-0 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${
              activeRoute === 'first-visit'
                ? 'text-[#c8956c]'
                : 'text-[#322113] dark:text-[#f9f1e8] hover:text-[#c8956c]'
            }`}
          >
            {t.nav.firstVisit}
          </a>
        </nav>

        {/* Zone 3: Language Dropdown, Pill CTA, Theme Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.nav.languageSelectorLabel}
              className="flex h-10 items-center gap-1.5 rounded-full border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0]/85 dark:bg-[#3a2a1c]/85 px-3 text-[12px] font-semibold tracking-[0.06em] text-[#322113] dark:text-[#f9f1e8] hover:border-[#c8956c] hover:text-[#c8956c] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#c8956c]" strokeWidth={1.6} aria-hidden="true" />
              <span>{currentLang.shortLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  langOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.6}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t.nav.languageSelectorLabel}
                className="absolute right-0 top-full mt-2.5 w-44 rounded-[16px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-1.5 shadow-[0_14px_34px_-12px_rgba(50,33,19,0.2)]"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const isActive = option.code === locale;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        onChangeLocale(option.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#fdebd3] dark:bg-[#493524] font-semibold text-[#322113] dark:text-[#f9f1e8]'
                          : 'font-medium text-[#745844] dark:text-[#ddc3b0] hover:bg-[#fdebd3]/60 dark:hover:bg-[#2a1d12]/60 hover:text-[#322113] dark:hover:text-[#f9f1e8]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-7 text-[11px] font-semibold tracking-[0.06em] text-[#c8956c]">
                          {option.shortLabel}
                        </span>
                        <span>{option.nativeName}</span>
                      </span>
                      {isActive && (
                        <Check
                          className="h-3.5 w-3.5 text-[var(--accent-sage)]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('contact');
            }}
            className="btn-organic-primary hidden sm:inline-flex items-center justify-center rounded-full px-[20px] py-[10px] text-[13px] font-medium whitespace-nowrap shrink-0"
          >
            {t.nav.bookVisit}
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.nav.themeToLight : t.nav.themeToDark}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0]/80 dark:bg-[#3a2a1c]/80 text-[#322113] dark:text-[#f9f1e8] hover:border-[#c8956c] hover:text-[#c8956c] transition-colors duration-200 shrink-0 cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" strokeWidth={1.5} /> : <Moon className="h-4 w-4" strokeWidth={1.5} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0]/80 dark:bg-[#3a2a1c]/80 text-[#322113] dark:text-[#f9f1e8] md:hidden shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-3">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className="py-2 text-[13px] font-medium uppercase tracking-[0.08em] text-[#322113] dark:text-[#f9f1e8]"
            >
              {t.nav.homeLabel}
            </a>
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('services');
              }}
              className="py-2 text-[13px] font-medium uppercase tracking-[0.08em] text-[#322113] dark:text-[#f9f1e8]"
            >
              {t.nav.services}
            </a>
            <a
              href="#/approach"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('approach');
              }}
              className="py-2 text-[13px] font-medium uppercase tracking-[0.08em] text-[#322113] dark:text-[#f9f1e8]"
            >
              {t.nav.approach}
            </a>
            <a
              href="#/team"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('team');
              }}
              className="py-2 text-[13px] font-medium uppercase tracking-[0.08em] text-[#322113] dark:text-[#f9f1e8]"
            >
              {t.nav.team}
            </a>
            <a
              href="#/first-visit"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('first-visit');
              }}
              className="py-2 text-[13px] font-medium uppercase tracking-[0.08em] text-[#322113] dark:text-[#f9f1e8]"
            >
              {t.nav.firstVisit}
            </a>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('contact');
              }}
              className="btn-organic-primary mt-2 inline-flex h-11 items-center justify-center rounded-full px-6 text-[13px] font-medium"
            >
              {t.nav.bookVisit}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
