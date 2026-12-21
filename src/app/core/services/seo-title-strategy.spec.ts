import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { SeoTitleStrategy } from './seo-title-strategy';

const head = (selector: string, attribute: string) =>
  document.head.querySelector(selector)?.getAttribute(attribute);

describe('SeoTitleStrategy', () => {
  it('updates the tags on navigation and keeps unknown urls out of search', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: TitleStrategy, useClass: SeoTitleStrategy }],
    });

    const harness = await RouterTestingHarness.create('/projects?from=test');
    expect(document.title).toContain('Projects');
    expect(head('meta[name="description"]', 'content')).toBeTruthy();
    expect(head('meta[name="robots"]', 'content')).toBe('index, follow');
    expect(head('link[rel="canonical"]', 'href')).toBe('https://kauemiziara.com/projects');

    await harness.navigateByUrl('/no-such-page');
    expect(head('meta[name="robots"]', 'content')).toBe('noindex');
    expect(head('meta[name="description"]', 'content')).toBeUndefined();
    expect(head('link[rel="canonical"]', 'href')).toBeUndefined();
  });

  it('adds the structured data on the prerendered home page only', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: TitleStrategy, useClass: SeoTitleStrategy },
        { provide: PLATFORM_ID, useValue: 'server' },
      ],
    });
    const scripts = () => document.head.querySelectorAll('script[type="application/ld+json"]');

    const harness = await RouterTestingHarness.create('/');
    expect(scripts().length).toBe(1);
    expect(JSON.parse(scripts()[0].textContent ?? '')['@type']).toBe('Person');

    await harness.navigateByUrl('/projects');
    expect(scripts().length).toBe(0);
  });
});
