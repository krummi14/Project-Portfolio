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
  'hero.jobTitle': 'Frontend Developer',
  'hero.checkMyWork': 'Check my work',
  'hero.contactMe': 'Contact me',
  'hero.scrollDown': 'Scroll to About me',
  'hero.email': 'Send an email',
  'hero.marquee.remoteWork': 'Available for remote work',
  'hero.marquee.jobTitle': 'Frontend Developer',
  'hero.marquee.location': 'Based in Germany',
  'hero.marquee.openToWork': 'Open to work',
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
  'hero.jobTitle': 'Frontend Entwickler',
  'hero.checkMyWork': 'Meine Projekte',
  'hero.contactMe': 'Kontakt',
  'hero.scrollDown': 'Zu Über mich scrollen',
  'hero.email': 'E-Mail schreiben',
  'hero.marquee.remoteWork': 'Verfügbar für Remote-Arbeit',
  'hero.marquee.jobTitle': 'Frontend Entwickler',
  'hero.marquee.location': 'Ansässig in Deutschland',
  'hero.marquee.openToWork': 'Offen für neue Projekte',
};

export const TRANSLATIONS: Record<Language, Record<TranslationKey, string>> = {
  en: ENGLISH_TRANSLATIONS,
  de: GERMAN_TRANSLATIONS,
};
