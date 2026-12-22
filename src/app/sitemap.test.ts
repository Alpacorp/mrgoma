import { describe, expect, it, vi } from 'vitest';

import { guides } from '@/app/(shop)/guides/guidesConfig';
import { locationsConfig } from '@/app/(shop)/locations/locationsConfig';
import { servicesConfig } from '@/app/(shop)/services/servicesConfig';
import { absUrl } from '@/app/utils/seo';

vi.mock('@/repositories/tiresRepository', () => ({
  fetchActiveTireIds: async () => [],
  fetchBrands: async () => [],
  fetchSizes: async () => [],
}));

import sitemap from './sitemap';

/**
 * The sitemap kept its own copy of the guide slugs, so the EV guide (065) was
 * live and linked but never published to Google — and every test passed.
 */
describe('the sitemap publishes every page the configs define', () => {
  it.each([
    ['guides', guides.map(g => g.slug)],
    ['services', servicesConfig.map(s => s.slug)],
    ['locations', locationsConfig.map(l => l.slug)],
  ])('%s', async (section, slugs) => {
    const prefix = absUrl(`/${section}/`);
    const published = (await sitemap())
      .map(route => route.url)
      .filter(url => url.startsWith(prefix));

    expect(published.sort()).toEqual(slugs.map(slug => prefix + slug).sort());
  });
});
