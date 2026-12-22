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
  'hero.marquee.location': 'Based in Germany/ Heilbronn',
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
    'Location: Heilbronn',
  'skills.subtitle': 'Technologies',
  'skills.title': 'Skill Set',
  'skills.description':
    'For me, technology is a toolkit for understanding complex requirements and turning them into well-thought-out solutions. As part of my IT training, I work with modern frontend technologies and have developed a solid understanding of modern web application development – from user interfaces and APIs to backend structures.',
  'skills.descriptionPractice':
    'In my current role as an Application Engineer, I continue to deepen this knowledge through hands-on experience and broaden my perspective on the interaction between software, data, and infrastructure. I combine software development knowledge with a practical, application-oriented mindset, independently explore new topics, and strive not only to apply technologies but also to truly understand the underlying concepts and technical relationships.',
  'skills.ctaTitle': 'Looking for something',
  'skills.ctaHighlight': 'specific?',
  'skills.ctaText': 'Contact me! I keep expanding my skill set.',
  'skills.ctaButton': "Let's talk",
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
  'hero.marquee.location': 'Heilbronn',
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
    'Standort: Heilbronn',
  'skills.subtitle': 'Technologien',
  'skills.title': 'Fähigkeiten',
  'skills.description':
    'Technologien sind für mich ein Werkzeugkasten, um komplexe Anforderungen zu verstehen und daraus durchdachte Lösungen zu entwickeln. Im Rahmen meiner IT-Weiterbildung arbeite ich mit modernen Frontend-Technologien und habe ein fundiertes Verständnis für die Entwicklung moderner Webanwendungen aufgebaut – von der Benutzeroberfläche über Schnittstellen bis hin zu Backend-Strukturen.',
  'skills.descriptionPractice':
    'In meiner heutigen Tätigkeit als Application Engineer vertiefe ich dieses Wissen in der Praxis und erweitere meinen Blick auf das Zusammenspiel von Software, Daten und Infrastruktur. Dabei verbinde ich Entwicklungsverständnis mit anwendungsorientiertem Denken, arbeite mich eigenständig in neue Themen ein und habe den Anspruch, technische Zusammenhänge nicht nur anzuwenden, sondern wirklich zu verstehen.',
  'skills.ctaTitle': 'Du suchst eine bestimmte',
  'skills.ctaHighlight': 'Technologie?',
  'skills.ctaText': 'Kontaktiere mich! Ich erweitere mein Skillset kontinuierlich.',
  'skills.ctaButton': 'Reden wir',
};

export const TRANSLATIONS: Record<Language, Record<TranslationKey, string>> = {
  en: ENGLISH_TRANSLATIONS,
  de: GERMAN_TRANSLATIONS,
};
