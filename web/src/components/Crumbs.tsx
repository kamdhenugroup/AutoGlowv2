import {SITE_URL, jsonLd} from '@/lib/seo'

/** Tells search engines where a page sits in the site. */
export function Crumbs({items}: {items: {name: string; path: string}[]}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{name: 'Home', path: ''}, ...items].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
}
