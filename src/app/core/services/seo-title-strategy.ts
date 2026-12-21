import { isPlatformServer } from '@angular/common';
import { DOCUMENT, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const SITE_URL = 'https://kauemiziara.com';

@Injectable()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));

  override updateTitle(snapshot: RouterStateSnapshot) {
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const title = this.buildTitle(snapshot) ?? '';
    const description: string | undefined = route.data['description'];
    const url = description ? SITE_URL + snapshot.url.split(/[?#]/)[0] : undefined;

    this.title.setTitle(title);
    this.setTag('name', 'robots', url ? 'index, follow' : 'noindex');
    this.setTag('name', 'description', description);
    this.setTag('property', 'og:title', title);
    this.setTag('property', 'og:description', description);
    this.setTag('property', 'og:url', url);
    this.setTag('name', 'twitter:title', title);
    this.setTag('name', 'twitter:description', description);
    this.setCanonical(url);
    this.setStructuredData(route.data['structuredData']);
  }

  private setTag(attribute: 'name' | 'property', key: string, content: string | undefined) {
    if (content) {
      this.meta.updateTag({ [attribute]: key, content });
    } else {
      this.meta.removeTag(`${attribute}="${key}"`);
    }
  }

  private setCanonical(url: string | undefined) {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setStructuredData(data: object | undefined) {
    const existing = this.document.head.querySelector('script[type="application/ld+json"]');
    if (!data) {
      existing?.remove();
      return;
    }
    if (existing || !this.isServer) return;

    const script = this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.document.head.appendChild(script);
  }
}
