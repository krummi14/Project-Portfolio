import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/i18n/language.service';
import { AboutMe } from './about-me';

describe('AboutMe', () => {
  let fixture: ComponentFixture<AboutMe>;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AboutMe],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutMe);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should translate the title when the language changes', async () => {
    const title = () => element.querySelector('.about_me_title')!.textContent!.trim();
    expect(title()).toBe('About me');

    TestBed.inject(LanguageService).setLanguage('de');
    await fixture.whenStable();

    expect(title()).toBe('Über mich');
  });

  it('should show the initials when the profile image cannot be loaded', async () => {
    element.querySelector('img.about_me_image')!.dispatchEvent(new Event('error'));
    await fixture.whenStable();

    expect(element.querySelector('img.about_me_image')).toBeNull();
    expect(element.querySelector('.about_me_image--placeholder')!.textContent!.trim()).toBe('DK');
  });
});
