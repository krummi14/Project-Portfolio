import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LanguageService } from '../../core/i18n/language.service';
import { Skills } from './skills';

describe('Skills', () => {
  let fixture: ComponentFixture<Skills>;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Skills],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should show every skill with its name', () => {
    const names = [...element.querySelectorAll('.skills_name')].map((name) => name.textContent!.trim());
    expect(names).toContain('Angular');
    expect(names.length).toBe(16);
  });

  it('should translate the title when the language changes', async () => {
    const title = () => element.querySelector('.skills_title')!.textContent!.trim();
    expect(title()).toBe('Skill Set');

    TestBed.inject(LanguageService).setLanguage('de');
    await fixture.whenStable();

    expect(title()).toBe('Fähigkeiten');
  });
});
