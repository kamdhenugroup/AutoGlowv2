import type {MetadataRoute} from 'next'
import {getArticleSlugs, getServiceSlugs} from '@/cms/queries'
import {SITE_URL} from '@/lib/seo'
import {PACKAGES} from '@/lib/packages'

// The previous sitemap's URLs, priorities and change frequencies, plus the package pages under /packages
// (static pages served next to this app on the same domain).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, articles] = await Promise.all([
    getServiceSlugs(),
    getArticleSlugs(),
  ])
  const now = new Date()
  return [
    {url: SITE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1},
    {url: `${SITE_URL}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.8},
    {url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'yearly', priority: 0.8},
    {url: `${SITE_URL}/brands`, lastModified: now, changeFrequency: 'monthly', priority: 0.7},
    {url: `${SITE_URL}/locations`, lastModified: now, changeFrequency: 'yearly', priority: 0.7},
    {url: `${SITE_URL}/book-inspection`, lastModified: now, changeFrequency: 'yearly', priority: 0.8},
    {url: `${SITE_URL}/articles`, lastModified: now, changeFrequency: 'monthly', priority: 0.9},
    {url: `${SITE_URL}/packages/`, lastModified: now, changeFrequency: 'monthly', priority: 0.9},
    {url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3},
    {url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3},
    ...PACKAGES.map((p) => ({
      url: `${SITE_URL}/packages/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...services.map((slug) => ({
      url: `${SITE_URL}/services/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...articles
      .slice()
      .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || (a.slug ?? '').localeCompare(b.slug ?? ''))
      .map((a) => ({
        url: `${SITE_URL}/articles/${a.slug}`,
        lastModified: new Date(a.date ?? now),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
  ]
}
