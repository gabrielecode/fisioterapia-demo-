import { BotanicalEmblemKey, ServiceCategory } from '../data/practiceData';

export type Locale = 'it' | 'de' | 'fr' | 'en';
export type PageRoute = 'home' | 'services' | 'approach' | 'team' | 'first-visit' | 'contact';

export interface LanguageOption {
  code: Locale;
  shortLabel: string;
  nativeName: string;
}

export const CONTACT_EMAIL = 'info@sititicino.ch';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'en', shortLabel: 'ENG', nativeName: 'English' },
];

export interface LocalizedService {
  id: string;
  name: string;
  subLabel: string;
  category: ServiceCategory;
  emblem: BotanicalEmblemKey;
  duration: string;
  coverage: string;
  summary: string;
  sessionFocus: string;
  expectedOutcome: string;
  sessionRhythm: string;
  idealFor: string[];
  leadSpecialist: string;
}

export interface LocalizedTeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  education: string;
  schedule: string;
  languages: string;
  experienceYears: string;
  imageUrl: string;
  imageAlt: string;
  quote: string;
  bio: string;
  bioExtended: string;
  specialties: string[];
  featured?: boolean;
}

export interface LocalizedFirstVisitStep {
  stepNumber: string;
  title: string;
  duration: string;
  summary: string;
  details: string;
  preparation: string[];
}

export interface HomeTopicPreview {
  route: Exclude<PageRoute, 'home' | 'contact'>;
  number: string;
  title: string;
  summary: string;
  highlight: string;
  cta: string;
}

export interface PatientStory {
  name: string;
  context: string;
  therapy: string;
  quote: string;
  outcome: string;
}

export interface CareSituation {
  eyebrow: string;
  title: string;
  description: string;
  recommendedServiceId: string;
  ctaLabel: string;
}

export interface TranslationBundle {
  metaTitle: string;
  nav: {
    services: string;
    physioCare: string;
    holisticCare: string;
    approach: string;
    team: string;
    firstVisit: string;
    bookVisit: string;
    themeToLight: string;
    themeToDark: string;
    openMenu: string;
    closeMenu: string;
    languageSelectorLabel: string;
    backHome: string;
    homeLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    addressTitle: string;
    addressSub: string;
    imageAlt: string;
  };
  homeOverview: {
    trustStrip: { value: string; label: string }[];
    eyebrow: string;
    title: string;
    description: string;
    topics: HomeTopicPreview[];
    situationsEyebrow: string;
    situationsTitle: string;
    situationsDescription: string;
    situations: CareSituation[];
    storiesEyebrow: string;
    storiesTitle: string;
    storiesDescription: string;
    stories: PatientStory[];
    closingEyebrow: string;
    closingTitle: string;
    closingDescription: string;
    closingPrimaryCta: string;
    closingEmailCta: string;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    description: string;
    tabAll: string;
    tabPhysio: string;
    tabHolistic: string;
    categoryPhysio: string;
    categoryHolistic: string;
    oftenChosenFor: string;
    expectedOutcomeLabel: string;
    sessionRhythmLabel: string;
    leadLabel: string;
    requestTherapyCta: string;
    symptomEyebrow: string;
    symptomTitle: string;
    symptomDescription: string;
    symptomMatchPrefix: string;
    symptomGuides: {
      symptom: string;
      explanation: string;
      serviceId: string;
    }[];
    insuranceEyebrow: string;
    insuranceTitle: string;
    insuranceDescription: string;
    insurancePaths: {
      label: string;
      title: string;
      details: string;
      notes: string[];
    }[];
    insuranceActionNote: string;
    items: LocalizedService[];
  };
  approachSection: {
    eyebrow: string;
    title: string;
    description: string;
    band1Eyebrow: string;
    band1Title: string;
    band1Body: string;
    band1BodySecond: string;
    band1Bullet1: string;
    band1Bullet2: string;
    band1ImageAlt: string;
    band2Eyebrow: string;
    band2Title: string;
    band2Body: string;
    band2BodySecond: string;
    band2ImageAlt: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsDescription: string;
    pillars: {
      number: string;
      title: string;
      body: string;
    }[];
    networkEyebrow: string;
    networkTitle: string;
    networkDescription: string;
    networkCards: {
      eyebrow: string;
      title: string;
      body: string;
      points: string[];
    }[];
  };
  teamSection: {
    eyebrow: string;
    title: string;
    description: string;
    focusLabel: string;
    specialtiesLabel: string;
    languagesLabel: string;
    educationLabel: string;
    scheduleLabel: string;
    bookWithPrefix: string;
    collaborationEyebrow: string;
    collaborationTitle: string;
    collaborationDescription: string;
    collaborations: {
      title: string;
      pair: string;
      summary: string;
    }[];
    members: LocalizedTeamMember[];
  };
  firstVisitSection: {
    eyebrow: string;
    title: string;
    description: string;
    stepPrefix: string;
    goodToKnowLabel: string;
    steps: LocalizedFirstVisitStep[];
    checklistEyebrow: string;
    checklistTitle: string;
    checklistDescription: string;
    checklistGroups: {
      title: string;
      items: string[];
    }[];
    timelineEyebrow: string;
    timelineTitle: string;
    timelineMilestones: {
      phase: string;
      title: string;
      body: string;
    }[];
  };
  appointmentSection: {
    eyebrow: string;
    title: string;
    description: string;
    successEyebrow: string;
    successTitlePrefix: string;
    successBodyPart1: string;
    successBodyPart2: string;
    successBodyPart3: string;
    openEmailClientCta: string;
    sendAnother: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    therapyLabel: string;
    therapistLabel: string;
    firstAvailableOption: string;
    timeWindowLabel: string;
    timeWindows: string[];
    prescriptionLegend: string;
    prescriptionOptions: { id: 'yes' | 'no' | 'unsure'; label: string }[];
    notesLabel: string;
    notesPlaceholder: string;
    privacyTitle: string;
    privacyBody: string;
    submitCta: string;
    errors: {
      fullName: string;
      contactMissing: string;
      emailInvalid: string;
      phoneInvalid: string;
      privacy: string;
    };
    directEmailTitle: string;
    directEmailSub: string;
    directHoursTitle: string;
    directHoursSub: string;
    directMapTitle: string;
    directMapSub: string;
    reassuranceEyebrow: string;
    reassuranceTitle: string;
    reassuranceSteps: {
      number: string;
      title: string;
      body: string;
    }[];
  };
  footer: {
    tagline: string;
    practiceHeading: string;
    locationHeading: string;
    hours: string;
    recognition: string;
    legal: string;
    portfolioDemoNote: string;
  };
  faqSection: {
    eyebrow: string;
    title: string;
    description: string;
    items: { question: string; answer: string }[];
  };
  vectorMap: {
    eyebrow: string;
    title: string;
    subtitle: string;
    routes: {
      id: 'locarno' | 'lugano' | 'bus';
      label: string;
      duration: string;
      description: string;
    }[];
    directionsCta: string;
    lakeLabel: string;
    studioMarkerLabel: string;
  };
  portfolioBadge: {
    pillLabel: string;
    popoverTitle: string;
    popoverBody: string;
    cta: string;
    closeLabel: string;
  };
}
