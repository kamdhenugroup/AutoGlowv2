import type {MetadataRoute} from 'next'
import {getArticleList, getServiceList} from '@/cms/queries'
import {SITE_URL} from '@/lib/seo'
import {PACKAGES} from '@/lib/packages'

// The previous sitemap's URLs, priorities and change frequencies, plus the package pages under /packages
// (static pages served next to this app on the same domain).
/** The real date of the last edit in the CMS. Pages without one carry no date, rather than "today" on every visit. */
const changed = (doc: object) => {
  const d = doc as {_updatedAt?: string; date?: string | null}
  const at = d._updatedAt ?? d.date
  return at ? {lastModified: new Date(at)} : {}
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, articles] = await Promise.all([
    getServiceList(),
    getArticleList(),
  ])
  return [
    {url: SITE_URL, changeFrequency: 'monthly', priority: 1},
    {url: `${SITE_URL}/services`, changeFrequency: 'monthly', priority: 0.8},
    {url: `${SITE_URL}/about`, changeFrequency: 'yearly', priority: 0.8},
    {url: `${SITE_URL}/brands`, changeFrequency: 'monthly', priority: 0.7},
    {url: `${SITE_URL}/locations`, changeFrequency: 'yearly', priority: 0.7},
    {url: `${SITE_URL}/book-inspection`, changeFrequency: 'yearly', priority: 0.8},
    {url: `${SITE_URL}/articles`, changeFrequency: 'monthly', priority: 0.9},
    {url: `${SITE_URL}/packages/`, changeFrequency: 'monthly', priority: 0.9},
    {url: `${SITE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3},
    {url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3},
    ...PACKAGES.map((p) => ({
      url: `${SITE_URL}/packages/${p.slug}`,
     
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...services.map((x) => ({
      url: `${SITE_URL}/services/${x.slug}`,
      ...changed(x),
     
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...articles
      .slice()
      .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || (a.slug ?? '').localeCompare(b.slug ?? ''))
      .map((a) => ({
        url: `${SITE_URL}/articles/${a.slug}`,
        ...changed(a),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
  ]
}
