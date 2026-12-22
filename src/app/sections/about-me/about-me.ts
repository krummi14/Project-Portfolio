import { Component, inject, signal } from '@angular/core';
import { FIRST_NAME, LAST_NAME } from '../../core/config/profile-links';
import { LanguageService } from '../../core/i18n/language.service';
import { TranslationKey } from '../../core/i18n/translations';

interface Highlight {
  iconSrc: string;
  textKey: TranslationKey;
}

const ICON_FOLDER = '/assets/icon/about_me';
const PROFILE_IMAGE_SRC = '/assets/img/about_me/profile.jpg';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {
  protected readonly languageService = inject(LanguageService);

  protected readonly profileImageSrc = PROFILE_IMAGE_SRC;
  protected readonly initials = `${FIRST_NAME[0]}${LAST_NAME[0]}`;
  protected readonly isProfileImageAvailable = signal(true);

  protected readonly highlights: readonly Highlight[] = [
    { iconSrc: `${ICON_FOLDER}/new_releases.svg`, textKey: 'aboutMe.career' },
    { iconSrc: `${ICON_FOLDER}/cognition.svg`, textKey: 'aboutMe.strengths' },
    { iconSrc: `${ICON_FOLDER}/location_on.svg`, textKey: 'aboutMe.location' },
  ];

  hideProfileImage(): void {
    this.isProfileImageAvailable.set(false);
  }
}
