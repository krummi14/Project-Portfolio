import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRST_NAME, LAST_NAME, PROFILE_LINKS } from '../../core/config/profile-links';
import { LanguageService } from '../../core/i18n/language.service';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, BrandLogo],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly languageService = inject(LanguageService);
  protected readonly profileLinks = PROFILE_LINKS;
  protected readonly fullName = `${FIRST_NAME} ${LAST_NAME}`;
  protected readonly currentYear = new Date().getFullYear();
}
