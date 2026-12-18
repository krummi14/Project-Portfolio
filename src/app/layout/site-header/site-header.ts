import { Component, DOCUMENT, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/i18n/language.service';
import { TranslationKey } from '../../core/i18n/translations';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';

interface SectionLink {
  fragment: string;
  labelKey: TranslationKey;
}

const LANGUAGE_ICON_FOLDER = '/assets/icon/header';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, BrandLogo],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  host: {
    '(document:keydown.escape)': 'closeMobileMenu()',
  },
})
export class SiteHeader {
  protected readonly languageService = inject(LanguageService);
  private readonly document = inject(DOCUMENT);

  protected readonly isMobileMenuOpen = signal(false);

  protected readonly sectionLinks: readonly SectionLink[] = [
    { fragment: 'about-me', labelKey: 'navigation.aboutMe' },
    { fragment: 'skills', labelKey: 'navigation.skills' },
    { fragment: 'projects', labelKey: 'navigation.projects' },
  ];

  protected readonly languageIconSrc = computed(
    () => `${LANGUAGE_ICON_FOLDER}/${this.languageService.activeLanguage()}_default.svg`,
  );
  protected readonly languageIconHoverSrc = computed(
    () => `${LANGUAGE_ICON_FOLDER}/${this.languageService.activeLanguage()}_default_hover.svg`,
  );

  protected readonly burgerButtonLabelKey = computed<TranslationKey>(() =>
    this.isMobileMenuOpen() ? 'navigation.closeMenu' : 'navigation.openMenu',
  );

  constructor() {
    effect(() => {
      this.document.body.style.overflow = this.isMobileMenuOpen() ? 'hidden' : '';
    });
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((isOpen) => !isOpen);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  switchLanguage(): void {
    this.languageService.toggleLanguage();
  }
}
