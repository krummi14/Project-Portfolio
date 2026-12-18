import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { Language, TRANSLATIONS, TranslationKey } from './translations';

const LANGUAGE_STORAGE_KEY = 'portfolio-language';
const DEFAULT_LANGUAGE: Language = 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);

  readonly activeLanguage = signal<Language>(this.readStoredLanguage());
  readonly isEnglishActive = computed(() => this.activeLanguage() == 'en');

  constructor() {
    effect(() => this.applyLanguage(this.activeLanguage()));
  }

  setLanguage(language: Language): void {
    this.activeLanguage.set(language);
  }

  toggleLanguage(): void {
    this.setLanguage(this.isEnglishActive() ? 'de' : 'en');
  }

  translate(key: TranslationKey): string {
    return TRANSLATIONS[this.activeLanguage()][key];
  }

  private applyLanguage(language: Language): void {
    this.document.documentElement.lang = language;
    if (typeof localStorage != 'undefined') {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    }
  }

  private readStoredLanguage(): Language {
    if (typeof localStorage == 'undefined') return DEFAULT_LANGUAGE;
    const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return storedLanguage == 'de' || storedLanguage == 'en' ? storedLanguage : DEFAULT_LANGUAGE;
  }
}
