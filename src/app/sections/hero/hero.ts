import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRST_NAME, LAST_NAME, PROFILE_LINKS } from '../../core/config/profile-links';
import { LanguageService } from '../../core/i18n/language.service';
import { TranslationKey } from '../../core/i18n/translations';

interface SocialLink {
  href: string;
  label: string;
  iconSrc: string;
  hoverIconSrc: string;
}

const ICON_FOLDER = '/assets/icon/general';
const MARQUEE_COPY_COUNT = 4;

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly languageService = inject(LanguageService);

  protected readonly fullName = `${FIRST_NAME} ${LAST_NAME}`;
  protected readonly emailHref = PROFILE_LINKS.email;
  protected readonly emailAddress = PROFILE_LINKS.email.replace('mailto:', '');
  protected readonly mailIconSrc = `${ICON_FOLDER}/mail.svg`;
  protected readonly mailHoverIconSrc = `${ICON_FOLDER}/mail_hover.svg`;
  protected readonly marqueeDotSrc = `${ICON_FOLDER}/green_poit.svg`;

  protected readonly socialLinks: readonly SocialLink[] = [
    {
      href: PROFILE_LINKS.github,
      label: 'GitHub',
      iconSrc: `${ICON_FOLDER}/github_.svg`,
      hoverIconSrc: `${ICON_FOLDER}/github_hover.svg`,
    },
    {
      href: PROFILE_LINKS.linkedIn,
      label: 'LinkedIn',
      iconSrc: `${ICON_FOLDER}/linkedin.svg`,
      hoverIconSrc: `${ICON_FOLDER}/linkedin_hover.svg`,
    },
  ];

  protected readonly marqueeItemKeys: readonly TranslationKey[] = [
    'hero.marquee.remoteWork',
    'hero.marquee.jobTitle',
    'hero.marquee.location',
    'hero.marquee.openToWork',
  ];

  protected readonly marqueeCopies = Array.from({ length: MARQUEE_COPY_COUNT }, (_, index) => index);
}
