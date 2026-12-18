import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteFooter } from './site-footer';

describe('SiteFooter', () => {
  it('should show the copyright with the current year', async () => {
    await TestBed.configureTestingModule({
      imports: [SiteFooter],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(SiteFooter);
    await fixture.whenStable();
    const copyright = (fixture.nativeElement as HTMLElement).querySelector('.site-footer__copyright');

    expect(copyright?.textContent).toContain(String(new Date().getFullYear()));
  });
});
