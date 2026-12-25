import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import type {Metadata} from 'next'
import {getArticle as fetchArticle, getArticleSlugs, getArticlesPage} from '@/cms/queries'
import {imageSrc} from '@/cms/image'
import {longDate} from '@/lib/format'
import {SITE_URL, jsonLd, social} from '@/lib/seo'
import {RichText, headingIds} from '@/components/RichText'
import {searchCopy} from '@/lib/seo-copy'
import {getArticles} from '@/lib/data'
import {RelatedLinks} from '@/components/RelatedLinks'
import {ShareArticle, TableOfContents} from '@/components/ArticleAside'

type Props = {params: Promise<{slug: string}>}

const getArticle = (slug: string) => fetchArticle(slug)

/** The service each article leads to. */
const SERVICE_FOR: [RegExp, {title: string; href: string; text: string}][] = [
  [/ppf/, {title: 'Paint protection film in Ahmedabad and Kochi', href: '/services/paint-protection-film', text: 'Packages, starting prices and how we fit GlanzPro PPF.'}],
  [/ceramic|ppf-vs-ceramic-coating/, {title: 'Ceramic coating in Ahmedabad and Kochi', href: '/services/ceramic-coating', text: 'Packages, starting prices and how the coating is applied.'}],
  [/leather/, {title: 'Leather restoration in Ahmedabad and Kochi', href: '/services/leather-restoration', text: 'How worn, faded and cracked leather is repaired.'}],
  [/water|monsoon|automatic-car-wash-damage/, {title: 'Paint correction in Ahmedabad and Kochi', href: '/services/paint-correction', text: 'How swirl marks, spots and dull paint are removed.'}],
]

export async function generateStaticParams() {
  const items = await getArticleSlugs()
  return items.map((a) => ({slug: a.slug}))
}
export const dynamicParams = false

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const a = await getArticle(slug)
  if (!a) return {}
  const seo = searchCopy(`/articles/${slug}`, a.title, a.description)
  return {
    title: seo.title,
    description: seo.description,
    alternates: {canonical: `/articles/${slug}`},
    ...(await social({
      path: `/articles/${slug}`,
      title: seo.title,
      description: seo.description,
      type: 'article',
      publishedTime: a.date,
      authors: a.author ? [a.author] : [],
    })),
  }
}

export default async function ArticlePage({params}: Props) {
  const {slug} = await params
  const [a, page, all] = await Promise.all([getArticle(slug), getArticlesPage(), getArticles()])
  if (!a) notFound()
  // Guides on the same subject first (shared words in the address), then the newest ones.
  const words = new Set(slug.split('-').filter((w) => w.length > 2))
  const shared = (s?: string | null) => (s ?? '').split('-').filter((w) => words.has(w)).length
  const related = all
    .filter((x) => x.slug && x.slug !== slug)
    .sort((x, y) => shared(y.slug) - shared(x.slug))
    .slice(0, 3)
  const service = SERVICE_FOR.find(([re]) => re.test(slug))?.[1] ?? SERVICE_FOR[0][1]
  const body = (a.body ?? []) as Parameters<typeof RichText>[0]['value']
  const {toc} = headingIds(body)
  const cover = imageSrc(a.coverImage, a.legacyCoverImageUrl, 2400)
  const url = `${SITE_URL}/articles/${slug}`
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: a.title,
    description: a.description ?? undefined,
    datePublished: a.date ?? undefined,
    dateModified: a.date ?? undefined,
    image: cover ? (cover.startsWith('http') ? cover : `${SITE_URL}${cover}`) : undefined,
    author: a.author ? {'@type': 'Person', name: a.author} : {'@type': 'Organization', name: 'AutoGlow'},
    publisher: {'@type': 'Organization', name: 'AutoGlow', logo: {'@type': 'ImageObject', url: `${SITE_URL}/apple-icon.png`}},
    mainEntityOfPage: {'@type': 'WebPage', '@id': url},
    articleSection: a.category ?? undefined,
  }
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL},
      {'@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/articles`},
      {'@type': 'ListItem', position: 3, name: a.title, item: url},
    ],
  }

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs)} />
      <header className="wrap pt-[clamp(48px,6vw,88px)]">
        <Link href="/articles" className="text-[15px] text-muted hover:text-ink">
          {page?.backLabel}
        </Link>
        <h1 className="display mt-10 max-w-[1180px] text-[clamp(36px,4.8vw,68px)] leading-[1.04]">{a.title}</h1>
        <p className="mt-6 max-w-[720px] text-[18px] leading-relaxed text-body md:text-[22px]">{a.description}</p>
        <p className="mt-8 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted">
          {a.category && <span className="font-medium text-ink">{a.category}</span>}
          <time dateTime={a.date ?? undefined}>{longDate(a.date)}</time>
          <span>{a.readingTime}</span>
        </p>
        {a.author && (
          <div className="mt-8 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mist text-[15px] font-medium" aria-hidden="true">
              {a.author.charAt(0)}
            </span>
            <span className="text-[15px] leading-tight">
              <span className="block font-medium">{a.author}</span>
              <span className="text-muted">{page?.authorLabel}</span>
            </span>
          </div>
        )}
      </header>

      {cover && (
        <div className="wrap mt-[clamp(40px,5vw,72px)]">
          <div className="relative h-[clamp(260px,42vw,620px)] overflow-hidden rounded-sm bg-mist">
            <div data-parallax="0.1" className="absolute inset-0 will-change-transform">
              <Image src={cover} alt={a.coverImage?.alt || a.title || ''} fill priority sizes="100vw" className="object-cover" />
            </div>
          </div>
        </div>
      )}

      <div className="wrap grid gap-12 pt-[clamp(48px,6vw,88px)] pb-[clamp(80px,10vw,140px)] lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-10">
            <TableOfContents items={toc} label={page?.tocLabel ?? ''} />
          </div>
        </aside>
        <div className="min-w-0 lg:col-span-6">
          <RichText value={body} />
        </div>
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-10 lg:flex lg:justify-end">
            <ShareArticle title={a.title ?? ''} url={`${SITE_URL}/articles/${a.slug}`} label={page?.shareLabel ?? ''} />
          </div>
        </aside>
      </div>
      <RelatedLinks
        heading="Keep reading"
        links={[service, ...related.map((r) => ({title: r.title ?? '', href: `/articles/${r.slug}`, text: r.description}))].slice(0, 3)}
      />
    </article>
  )
}
