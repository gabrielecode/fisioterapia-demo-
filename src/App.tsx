import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AppointmentSection } from './components/AppointmentSection';
import { ApproachSection } from './components/ApproachSection';
import { FaqSection } from './components/FaqSection';
import { FirstVisitSection } from './components/FirstVisitSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeOverviewSection } from './components/HomeOverviewSection';
import { PREMIUM_EASE } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { PortfolioBadge } from './components/PortfolioBadge';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import { SERVICES, ServiceCategory } from './data/practiceData';
import {
  Locale,
  LocalizedService,
  LocalizedTeamMember,
  PageRoute,
  TRANSLATIONS,
} from './i18n/translations';

const VALID_ROUTES: PageRoute[] = ['home', 'services', 'approach', 'team', 'first-visit', 'contact'];

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if ((VALID_ROUTES as string[]).includes(raw)) {
    return raw as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('it');
  const [isDark, setIsDark] = useState(false);
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategory>('all');
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const [bookingServiceId, setBookingServiceId] = useState<string>(SERVICES[0].id);
  const [bookingTherapist, setBookingTherapist] = useState<string>('');

  const prefersReduced = useReducedMotion();
  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.metaTitle;
  }, [locale, t.metaTitle]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((nextRoute: PageRoute) => {
    const nextHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, [prefersReduced]);

  const handleSelectCategoryAndNavigate = (category: ServiceCategory) => {
    setSelectedCategory(category);
    const firstMatch = t.servicesSection.items.find((s) => s.category === category);
    if (firstMatch) {
      setActiveServiceId(firstMatch.id);
    }
    navigateTo('services');
  };

  const handleSelectCategory = (category: 'all' | ServiceCategory) => {
    setSelectedCategory(category);
    if (category !== 'all') {
      const currentMatches = t.servicesSection.items.find(
        (s) => s.id === activeServiceId && s.category === category,
      );
      if (!currentMatches) {
        const firstInCat = t.servicesSection.items.find((s) => s.category === category);
        if (firstInCat) setActiveServiceId(firstInCat.id);
      }
    }
  };

  const handleRequestService = (service: LocalizedService) => {
    setBookingServiceId(service.id);
    setBookingTherapist(service.leadSpecialist);
    navigateTo('contact');
  };

  const handleSelectTherapist = (member: LocalizedTeamMember) => {
    setBookingTherapist(member.name);
    const matchingService = t.servicesSection.items.find(
      (s) => s.leadSpecialist === member.name,
    );
    if (matchingService) {
      setBookingServiceId(matchingService.id);
    }
    navigateTo('contact');
  };

  const handleOpenService = (serviceId: string) => {
    setSelectedCategory('all');
    setActiveServiceId(serviceId);
    navigateTo('services');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f9f1e8] text-[#745844] dark:bg-[#2a1d12] dark:text-[#ddc3b0] transition-colors duration-300">
      <Navbar
        activeRoute={route}
        isDark={isDark}
        locale={locale}
        t={t}
        onChangeLocale={setLocale}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={navigateTo}
        onSelectCategoryAndNavigate={handleSelectCategoryAndNavigate}
      />

      <main className="flex-1">
        {route !== 'home' && (
          <div className="mx-auto max-w-[1200px] px-6 pt-24 lg:px-12">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#745844] dark:text-[#ddc3b0] hover:text-[#c8956c] transition-colors cursor-pointer"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{t.nav.backHome}</span>
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.42, ease: PREMIUM_EASE }}
          >
            {route === 'home' && (
              <>
                <Hero t={t.hero} onNavigate={navigateTo} />
                <HomeOverviewSection
                  t={t.homeOverview}
                  onNavigate={navigateTo}
                  onOpenService={handleOpenService}
                />
              </>
            )}

            {route === 'services' && (
              <ServicesSection
                t={t.servicesSection}
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
                activeServiceId={activeServiceId}
                onSelectService={setActiveServiceId}
                onRequestService={handleRequestService}
              />
            )}

            {route === 'approach' && <ApproachSection t={t.approachSection} />}

            {route === 'team' && (
              <TeamSection
                t={t.teamSection}
                onSelectTherapist={handleSelectTherapist}
              />
            )}

            {route === 'first-visit' && (
              <>
                <FirstVisitSection t={t.firstVisitSection} />
                <FaqSection t={t.faqSection} />
              </>
            )}

            {route === 'contact' && (
              <AppointmentSection
                t={t.appointmentSection}
                mapTranslations={t.vectorMap}
                services={t.servicesSection.items}
                teamMembers={t.teamSection.members}
                preselectedServiceId={bookingServiceId}
                preselectedTherapist={bookingTherapist}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer t={t} onNavigate={navigateTo} />
      <PortfolioBadge t={t.portfolioBadge} />
    </div>
  );
}
