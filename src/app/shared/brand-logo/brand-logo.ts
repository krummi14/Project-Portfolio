import { Component, input } from '@angular/core';
import { FIRST_NAME, LAST_NAME } from '../../core/config/profile-links';

export type BrandLogoSize = 'large' | 'small';

@Component({
  selector: 'app-brand-logo',
  templateUrl: './brand-logo.html',
  styleUrl: './brand-logo.scss',
  host: {
    '[class.brand_logo--small]': 'size() == "small"',
    '[class.brand_logo--name-hidden-on-mobile]': 'hideNameOnMobile()',
  },
})
export class BrandLogo {
  readonly size = input<BrandLogoSize>('large');
  readonly hideNameOnMobile = input(false);

  protected readonly firstName = FIRST_NAME;
  protected readonly lastName = LAST_NAME;
}
