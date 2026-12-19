import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LanguageService } from '../../core/i18n/language.service';
import { Hero } from './hero';

describe('Hero', () => {
  let fixture: ComponentFixture<Hero>;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Hero);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should show the full name', () => {
    expect(element.querySelector('.hero_name')!.textContent!.trim()).toBe('Daniel Krummhauer');
  });

  it('should translate the job title when the language changes', async () => {
    const jobTitle = () => element.querySelector('.hero_job_title')!.textContent!.trim();
    expect(jobTitle()).toBe('Frontend Developer');

    TestBed.inject(LanguageService).setLanguage('de');
    await fixture.whenStable();

    expect(jobTitle()).toBe('Frontend Entwickler');
  });

  it('should hide every marquee copy except the first from screen readers', () => {
    const lists = element.querySelectorAll('.hero_marquee_list');
    expect(lists[0].hasAttribute('aria-hidden')).toBe(false);
    expect(lists[1].getAttribute('aria-hidden')).toBe('true');
  });
});
