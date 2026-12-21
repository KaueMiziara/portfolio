import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('routes', () => {
  it('redirects /competitions to /challenges', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    await RouterTestingHarness.create('/competitions');
    expect(TestBed.inject(Router).url).toBe('/challenges');
  });

  it('shows the not found page for unknown urls', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create('/no-such-page');
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
  });
});
