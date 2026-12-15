import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * Tells the website which cached pages to rebuild. The site caches every CMS response under
 * these tags (the same names it used with Sanity), so an edit shows up on the next visit.
 */
async function send(tags: string[], logger: { error: (msg: string) => void }) {
  const url = process.env.WEB_REVALIDATE_URL
  const secret = process.env.REVALIDATE_SECRET
  if (!url || !secret) return
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-revalidate-secret': secret },
      body: JSON.stringify({ tags }),
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) logger.error(`Site revalidation failed (${res.status}) for ${tags.join(', ')}`)
  } catch (err) {
    logger.error(`Site revalidation failed for ${tags.join(', ')}: ${(err as Error).message}`)
  }
}

const docTags = (tag: string, doc?: { slug?: string | null } | null) =>
  doc?.slug ? [tag, `${tag}:${doc.slug}`] : [tag]

export const revalidateDoc =
  (tag: string): CollectionAfterChangeHook =>
  async ({ doc, previousDoc, req, context }) => {
    if (context.skipRevalidate) return doc
    const tags = new Set([...docTags(tag, doc), ...docTags(tag, previousDoc)])
    await send([...tags], req.payload.logger)
    return doc
  }

export const revalidateDelete =
  (tag: string): CollectionAfterDeleteHook =>
  async ({ doc, req, context }) => {
    if (!context.skipRevalidate) await send(docTags(tag, doc), req.payload.logger)
    return doc
  }

export const revalidateGlobal =
  (tag: string): GlobalAfterChangeHook =>
  async ({ doc, req, context }) => {
    if (!context.skipRevalidate) await send([tag], req.payload.logger)
    return doc
  }

/** Images can appear on any page, so a changed image refreshes everything the CMS feeds. */
export const revalidateAll: CollectionAfterChangeHook = async ({ doc, req, context }) => {
  if (!context.skipRevalidate) await send(['cms'], req.payload.logger)
  return doc
}
