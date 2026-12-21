import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Publication } from '../../core/models/community.model';
import { CommunityService } from '../../core/services/community.service';
import { Community } from './community';

const publication = (title: string, links: Partial<Publication> = {}): Publication => ({
  title,
  authors: ['Author One'],
  venue: 'Venue',
  year: 2026,
  status: 'preprint',
  summary: '',
  keywords: [],
  ...links,
});

async function render(publications: Publication[]): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    providers: [
      {
        provide: CommunityService,
        useValue: {
          publications: signal(publications),
          articles: signal([]),
          events: signal([]),
        },
      },
    ],
  });
  const fixture = TestBed.createComponent(Community);
  await fixture.whenStable();
  return fixture.nativeElement;
}

describe('Community publications', () => {
  it('renders nothing when there are no publications', async () => {
    const page = await render([]);
    const headings = [...page.querySelectorAll('h2')].map((h) => h.textContent?.trim());
    expect(headings).toEqual(['Talks & Mentorship', 'Writing', 'Events']);
  });

  it.skip('links to the url, then to the doi, and leaves entries with neither unlinked', async () => {
    const page = await render([
      publication('both', { url: 'https://example.com/paper', doi: '10.1234/abc' }),
      publication('doi only', { doi: '10.1234/abc' }),
      publication('neither'),
    ]);
    const section = page.querySelector('app-year-section');
    const links = [...section!.querySelectorAll('li')].map((li) =>
      li.querySelector('a')?.getAttribute('href'),
    );
    expect(links).toEqual(['https://example.com/paper', 'https://doi.org/10.1234/abc', undefined]);
  });
});
