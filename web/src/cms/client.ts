import 'server-only'
import {normalizeDoc} from './normalize'

/** Payload's REST API. On the server the site talks to the CMS over localhost. */
const API = (process.env.CMS_API_URL || 'http://127.0.0.1:3004/api').replace(/\/$/, '')

/**
 * Cached read from the CMS. Pages are static and refreshed when the CMS posts to
 * /api/revalidate after an edit (by tag). The hourly fallback covers a missed call.
 */
async function cmsFetch(path: string, tags: string[]): Promise<unknown> {
  const url = `${API}${path}${path.includes('?') ? '&' : '?'}depth=1`
  const res = await fetch(url, {next: {revalidate: 3600, tags: ['cms', ...tags]}})
  if (!res.ok) throw new Error(`CMS request failed (${res.status}): ${path}`)
  return res.json()
}

type List = {docs?: unknown[]}

/** A page or settings document (Payload global). */
export const cmsGlobal = async <T>(slug: string, tags: string[] = [slug]) => normalizeDoc<T>(await cmsFetch(`/globals/${slug}`, tags))

/** Every document in a collection, in display order. */
export async function cmsList<T>(collection: string, tag: string, sort: string): Promise<T[]> {
  const r = (await cmsFetch(`/${collection}?pagination=false&sort=${encodeURIComponent(sort)}`, [tag])) as List
  return (r.docs ?? []).map((d) => ({...normalizeDoc<T>(d), _updatedAt: (d as {updatedAt?: string}).updatedAt}))
}

/** One document by slug, or null. */
export async function cmsBySlug<T>(collection: string, tag: string, slug: string): Promise<T | null> {
  const r = (await cmsFetch(`/${collection}?limit=1&where[slug][equals]=${encodeURIComponent(slug)}`, [tag, `${tag}:${slug}`])) as List
  return r.docs?.[0] ? normalizeDoc<T>(r.docs[0]) : null
}
