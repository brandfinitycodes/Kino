import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RouteSeo from '../components/RouteSeo';
import { normalizeCanonicalPath, resolveRouteSeo, SITE_URL } from '../seo/routeSeoConfig';

describe('routeSeoConfig', () => {
  it('normalizes canonical paths consistently without trailing slashes', () => {
    expect(normalizeCanonicalPath('/')).toBe('/');
    expect(normalizeCanonicalPath('/for-creators/')).toBe('/for-creators');
    expect(normalizeCanonicalPath('/campaigns//?page=2')).toBe('/campaigns');
  });

  it('resolves self-referencing canonicals for static, dynamic, and private routes', () => {
    const creators = resolveRouteSeo('/for-creators/');
    expect(creators.canonicalUrl).toBe(`${SITE_URL}/for-creators`);
    expect(creators.robots).toBe('index, follow');

    const detail = resolveRouteSeo('/campaigns/12345/');
    expect(detail.canonicalUrl).toBe(`${SITE_URL}/campaigns/12345`);
    expect(detail.robots).toBe('index, follow');

    const dashboard = resolveRouteSeo('/creator-dashboard');
    expect(dashboard.canonicalUrl).toBe(`${SITE_URL}/creator-dashboard`);
    expect(dashboard.robots).toBe('noindex, nofollow');
  });
});

describe('RouteSeo component', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    document.title = '';
  });

  it('injects and updates canonical, title, meta description, og:url, and robots tags', () => {
    render(
      <MemoryRouter initialEntries={['/for-brands']}>
        <RouteSeo />
      </MemoryRouter>
    );

    const canonical = document.head.querySelector('link[rel="canonical"]');
    const description = document.head.querySelector('meta[name="description"]');
    const ogUrl = document.head.querySelector('meta[property="og:url"]');
    const twitterUrl = document.head.querySelector('meta[name="twitter:url"]');
    const robots = document.head.querySelector('meta[name="robots"]');

    expect(canonical?.getAttribute('href')).toBe(`${SITE_URL}/for-brands`);
    expect(ogUrl?.getAttribute('content')).toBe(`${SITE_URL}/for-brands`);
    expect(twitterUrl?.getAttribute('content')).toBe(`${SITE_URL}/for-brands`);
    expect(robots?.getAttribute('content')).toBe('index, follow');
    expect(document.title).toContain('For Brands');
    expect(description?.getAttribute('content')).toContain('GrowFox');
  });
});
