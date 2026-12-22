export type Language = 'de' | 'en';

const ENGLISH_TRANSLATIONS = {
  'navigation.aboutMe': 'About me',
  'navigation.skills': 'Skills',
  'navigation.projects': 'Projects',
  'navigation.openMenu': 'Open menu',
  'navigation.closeMenu': 'Close menu',
  'navigation.switchLanguage': 'Switch language to German',
  'footer.jobTitle': 'Application Engineer',
  'footer.location': 'Germany',
  'footer.email': 'Email',
  'footer.legalNotice': 'Legal notice',
  'hero.jobTitle': 'Application Engineer',
  'hero.checkMyWork': 'Check my work',
  'hero.contactMe': 'Contact me',
  'hero.scrollDown': 'Scroll to About me',
  'hero.email': 'Send an email',
  'hero.marquee.remoteWork': 'Hybrid',
  'hero.marquee.jobTitle': 'Application Engineer',
  'hero.marquee.location': 'Based in Germany',
  'hero.marquee.openToWork': 'Working in IT',
  'aboutMe.subtitle': 'Who I am',
  'aboutMe.title': 'About me',
  'aboutMe.profileImageAlt': 'Portrait of Daniel Krummhauer',
  'aboutMe.intro':
    'I bring a combination of hands-on professional experience, analytical thinking and growing technical know-how. My career in the electronic engineer so far has taught me to understand complex relationships, approach challenges in a structured way and work with a focus on solutions.',
  'aboutMe.career':
    'Through my IT training, I have consciously decided to shift my professional focus more towards IT and software development. I am actively expanding my knowledge of modern web technologies, AI integration, and workflow automation. What particularly motivates me is not just writing code, but understanding how applications, interfaces, and backend systems work together to create innovative digital solutions. Through hands-on projects, I am gaining valuable experience in software development, API integration, version control with GitHub, and the development of modern AI-powered applications.',
  'aboutMe.strengths':
    'I see my strength in analysing technical problems systematically, grasping connections quickly and getting to grips with new technologies on my own. I am also willing to keep developing myself and to take on new technical challenges. I want to combine my existing skills with my newly acquired IT knowledge and establish myself as a competent Application Engineer in the long term.',
  'aboutMe.location':
    'Location: Bad Friedrichshall',
} as const;

export type TranslationKey = keyof typeof ENGLISH_TRANSLATIONS;

const GERMAN_TRANSLATIONS: Record<TranslationKey, string> = {
  'navigation.aboutMe': 'Über mich',
  'navigation.skills': 'Skills',
  'navigation.projects': 'Projekte',
  'navigation.openMenu': 'Menü öffnen',
  'navigation.closeMenu': 'Menü schließen',
  'navigation.switchLanguage': 'Sprache auf Englisch umstellen',
  'footer.jobTitle': 'Application Engineer',
  'footer.location': 'Deutschland',
  'footer.email': 'E-Mail',
  'footer.legalNotice': 'Impressum',
  'hero.jobTitle': 'Application Engineer',
  'hero.checkMyWork': 'Meine Projekte',
  'hero.contactMe': 'Kontakt',
  'hero.scrollDown': 'Zu Über mich scrollen',
  'hero.email': 'E-Mail schreiben',
  'hero.marquee.remoteWork': 'Hybrid',
  'hero.marquee.jobTitle': 'Application Engineer',
  'hero.marquee.location': 'Bad Friedrichshall',
  'hero.marquee.openToWork': 'Im IT-Bereich tätig',
  'aboutMe.subtitle': 'Wer ich bin',
  'aboutMe.title': 'Über mich',
  'aboutMe.profileImageAlt': 'Porträt von Daniel Krummhauer',
  'aboutMe.intro':
    'Ich bringe eine Kombination aus beruflicher Praxiserfahrung, analytischem Denkvermögen und wachsendem technischem Know-how mit. Durch meinen bisherigen beruflichen Werdegang in der Elektronikentwicklung habe ich gelernt, komplexe Zusammenhänge zu verstehen, strukturiert an Herausforderungen heranzugehen und lösungsorientiert zu arbeiten.',
  'aboutMe.career':
    'Mit meiner IT-Weiterbildung habe ich mich bewusst dazu entschieden, meinen beruflichen Schwerpunkt stärker in Richtung IT und Softwareentwicklung zu verlagern. Dabei beschäftige ich mich intensiv mit modernen Webtechnologien sowie mit KI-Integration und Workflow-Automatisierung. Besonders reizt mich, nicht nur Code zu schreiben, sondern zu verstehen, wie Anwendungen, Schnittstellen und Backend-Systeme zusammenspielen und wie daraus innovative digitale Lösungen entstehen. Durch praxisorientierte Projekte sammle ich wertvolle Erfahrungen in der Softwareentwicklung, API-Integration, Versionskontrolle mit GitHub und der Entwicklung moderner KI-Anwendungen.',
  'aboutMe.strengths':
    'Ich sehe meine Stärke darin, technische Probleme systematisch zu analysieren, Zusammenhänge schnell zu erfassen und mich eigenständig in neue Technologien einzuarbeiten. Dabei bringe ich auch die Bereitschaft mit, mich kontinuierlich weiterzuentwickeln und neue technische Herausforderungen anzunehmen. Ich möchte meine bisherigen Fähigkeiten mit meinem neu erworbenen IT-Wissen verbinden und mich langfristig zu einem kompetenten Application Engineer festigen.',
  'aboutMe.location':
    'Standort: Bad Friedrichshall',
};

export const TRANSLATIONS: Record<Language, Record<TranslationKey, string>> = {
  en: ENGLISH_TRANSLATIONS,
  de: GERMAN_TRANSLATIONS,
};
