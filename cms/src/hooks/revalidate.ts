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

/**
 * Hooks run before the save is committed, so a refresh sent straight away makes the site
 * re-read the old content. Send it once the write has landed, and once more as a safety net.
 */
function sendSoon(tags: string[], logger: { error: (msg: string) => void }) {
  for (const ms of [1500, 6000]) setTimeout(() => void send(tags, logger), ms).unref?.()
}

const docTags = (tag: string, doc?: { slug?: string | null } | null) =>
  doc?.slug ? [tag, `${tag}:${doc.slug}`] : [tag]

export const revalidateDoc =
  (tag: string): CollectionAfterChangeHook =>
  async ({ doc, previousDoc, req, context }) => {
    if (context.skipRevalidate) return doc
    const tags = new Set([...docTags(tag, doc), ...docTags(tag, previousDoc)])
    sendSoon([...tags], req.payload.logger)
    return doc
  }

export const revalidateDelete =
  (tag: string): CollectionAfterDeleteHook =>
  async ({ doc, req, context }) => {
    if (!context.skipRevalidate) sendSoon(docTags(tag, doc), req.payload.logger)
    return doc
  }

export const revalidateGlobal =
  (tag: string): GlobalAfterChangeHook =>
  async ({ doc, req, context }) => {
    if (!context.skipRevalidate) sendSoon([tag], req.payload.logger)
    return doc
  }

/** Images can appear on any page, so a changed image refreshes everything the CMS feeds. */
export const revalidateAll: CollectionAfterChangeHook = async ({ doc, req, context }) => {
  if (!context.skipRevalidate) sendSoon(['cms'], req.payload.logger)
  return doc
}
