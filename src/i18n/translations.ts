export {
  CONTACT_EMAIL,
  LANGUAGE_OPTIONS,
  type CareSituation,
  type HomeTopicPreview,
  type LanguageOption,
  type Locale,
  type LocalizedFirstVisitStep,
  type LocalizedService,
  type LocalizedTeamMember,
  type PageRoute,
  type PatientStory,
  type TranslationBundle,
} from './types';

import { de } from './locales/de';
import { en } from './locales/en';
import { fr } from './locales/fr';
import { it } from './locales/it';
import { Locale, TranslationBundle } from './types';

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  it,
  de,
  fr,
  en,
};
