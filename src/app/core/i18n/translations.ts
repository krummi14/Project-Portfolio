export type Language = 'de' | 'en';

const ENGLISH_TRANSLATIONS = {
  'navigation.aboutMe': 'About me',
  'navigation.skills': 'Skills',
  'navigation.projects': 'Projects',
  'navigation.openMenu': 'Open menu',
  'navigation.closeMenu': 'Close menu',
  'navigation.switchLanguage': 'Switch language to German',
  'footer.jobTitle': 'Frontend Developer',
  'footer.location': 'Germany',
  'footer.email': 'Email',
  'footer.legalNotice': 'Legal notice',
} as const;

export type TranslationKey = keyof typeof ENGLISH_TRANSLATIONS;

const GERMAN_TRANSLATIONS: Record<TranslationKey, string> = {
  'navigation.aboutMe': 'Über mich',
  'navigation.skills': 'Skills',
  'navigation.projects': 'Projekte',
  'navigation.openMenu': 'Menü öffnen',
  'navigation.closeMenu': 'Menü schließen',
  'navigation.switchLanguage': 'Sprache auf Englisch umstellen',
  'footer.jobTitle': 'Frontend Entwickler',
  'footer.location': 'Deutschland',
  'footer.email': 'E-Mail',
  'footer.legalNotice': 'Impressum',
};

export const TRANSLATIONS: Record<Language, Record<TranslationKey, string>> = {
  en: ENGLISH_TRANSLATIONS,
  de: GERMAN_TRANSLATIONS,
};
