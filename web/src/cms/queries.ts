import {cmsBySlug, cmsGlobal, cmsList} from './client'
import type * as T from './types'
import {cmsSlugs, publicSlug} from '@/lib/renamed'

/**
 * Every read the site makes from the CMS. Names and result shapes match the queries the pages
 * used with Sanity; cache tags too, so revalidation targets the same pages.
 */

export const getSiteSettings = () => cmsGlobal<NonNullable<T.SETTINGS_QUERY_RESULT>>('siteSettings')

export const getServiceList = () => cmsList<T.SERVICES_QUERY_RESULT[number]>('services', 'service', 'orderRank')
export const getServiceSlugs = async (): Promise<T.SERVICE_SLUGS_QUERY_RESULT> => (await getServiceList()).map((s) => s.slug)
export const getService = (slug: string) => cmsBySlug<NonNullable<T.SERVICE_QUERY_RESULT>>('services', 'service', slug)

export const getLocationList = () => cmsList<T.LOCATIONS_QUERY_RESULT[number]>('locations', 'location', 'orderRank')
export const getBrandList = () => cmsList<T.BRANDS_QUERY_RESULT[number]>('brands', 'brand', 'orderRank')

export const getArticleList = async () =>
  (await cmsList<T.ARTICLES_QUERY_RESULT[number]>('articles', 'article', '-date,slug')).map((a) => ({...a, slug: a.slug && publicSlug(a.slug)}))
export const getArticleSlugs = async (): Promise<T.ARTICLE_SLUGS_QUERY_RESULT> =>
  (await getArticleList()).map((a) => ({slug: a.slug, date: a.date}))
export async function getArticle(slug: string) {
  for (const s of cmsSlugs(slug)) {
    const a = await cmsBySlug<NonNullable<T.ARTICLE_QUERY_RESULT>>('articles', 'article', s)
    if (a) return {...a, slug}
  }
  return null
}

export const getHomePage = () => cmsGlobal<T.HOME_QUERY_RESULT>('homePage')
export const getServicesPage = () => cmsGlobal<T.SERVICES_PAGE_QUERY_RESULT>('servicesPage')
export const getAboutPage = () => cmsGlobal<T.ABOUT_QUERY_RESULT>('aboutPage')
export const getBrandsPage = () => cmsGlobal<T.BRANDS_PAGE_QUERY_RESULT>('brandsPage')
export const getLocationsPage = () => cmsGlobal<T.LOCATIONS_PAGE_QUERY_RESULT>('locationsPage')
export const getArticlesPage = () => cmsGlobal<T.ARTICLES_PAGE_QUERY_RESULT>('articlesPage')
export const getBookPage = () => cmsGlobal<T.BOOK_QUERY_RESULT>('bookInspectionPage')
export const getWhatsappPage = () => cmsGlobal<T.WHATSAPP_QUERY_RESULT>('whatsappPage')
export const getLandingPage = () => cmsGlobal<T.LANDING_QUERY_RESULT>('landingPage')
export const getPrivacyPage = () => cmsGlobal<T.PRIVACY_QUERY_RESULT>('privacyPage')
export const getTermsPage = () => cmsGlobal<T.TERMS_QUERY_RESULT>('termsPage')
export const getBrandkitPage = () => cmsGlobal<T.BRANDKIT_QUERY_RESULT>('brandkitPage')

/** Everything the share-image route (app/og) needs. */
export async function getOgPages(): Promise<T.OG_PAGES_QUERY_RESULT> {
  const [home, services, articles, servicesPage, aboutPage, brandsPage, articlesPage, bookPage, whatsappPage, privacyPage, termsPage] =
    await Promise.all([
      getHomePage(),
      getServiceList(),
      getArticleList(),
      getServicesPage(),
      getAboutPage(),
      getBrandsPage(),
      getArticlesPage(),
      getBookPage(),
      getWhatsappPage(),
      getPrivacyPage(),
      getTermsPage(),
    ])
  return {
    home,
    services,
    articles,
    servicesPage,
    aboutPage,
    brandsPage,
    articlesPage,
    bookPage,
    whatsappPage,
    privacyPage,
    termsPage,
  } as T.OG_PAGES_QUERY_RESULT
}
