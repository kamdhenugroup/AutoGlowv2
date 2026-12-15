import {cache} from 'react'
import {
  getArticleList,
  getBrandList,
  getLocationList,
  getServiceList,
  getServicesPage as fetchServicesPage,
  getSiteSettings,
} from '@/cms/queries'

// Shared lookups used by the layout and several pages; React's cache dedupes them per request.
export const getSettings = cache(async () => {
  const s = await getSiteSettings()
  if (!s?.siteName) throw new Error('Site settings are missing in the CMS.')
  return s
})
export const getServices = cache(() => getServiceList())
export const getServicesPage = cache(() => fetchServicesPage())
export const getLocations = cache(() => getLocationList())
export const getBrands = cache(() => getBrandList())
export const getArticles = cache(() => getArticleList())

export type Settings = Awaited<ReturnType<typeof getSettings>>
export type ServiceCard = Awaited<ReturnType<typeof getServices>>[number]
export type Location = Awaited<ReturnType<typeof getLocations>>[number]
export type ArticleCard = Awaited<ReturnType<typeof getArticles>>[number]
