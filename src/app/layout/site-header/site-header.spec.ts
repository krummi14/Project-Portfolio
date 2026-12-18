import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LanguageService } from '../../core/i18n/language.service';
import { SiteHeader } from './site-header';

describe('SiteHeader', () => {
  let fixture: ComponentFixture<SiteHeader>;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [SiteHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteHeader);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should open and close the mobile menu with the burger button', async () => {
    const burgerButton = element.querySelector<HTMLButtonElement>('.burger-button')!;

    burgerButton.click();
    await fixture.whenStable();
    expect(burgerButton.getAttribute('aria-expanded')).toBe('true');
    expect(element.querySelector('.main-navigation--open')).toBeTruthy();

    burgerButton.click();
    await fixture.whenStable();
    expect(burgerButton.getAttribute('aria-expanded')).toBe('false');
  });

  it('should switch the language and translate the navigation', async () => {
    const languageService = TestBed.inject(LanguageService);
    const firstLink = () => element.querySelector('.main-navigation__link')!.textContent!.trim();

    expect(firstLink()).toBe('About me');

    element.querySelector<HTMLButtonElement>('.language-switch')!.click();
    await fixture.whenStable();

    expect(languageService.activeLanguage()).toBe('de');
    expect(firstLink()).toBe('Über mich');
  });
});
