import {timingSafeEqual} from 'node:crypto'
import {revalidateTag} from 'next/cache'
import {NextResponse, type NextRequest} from 'next/server'

/**
 * Called by the CMS (cms/src/hooks/revalidate.ts) after every edit, with the cache tags of the
 * changed content. Only requests carrying REVALIDATE_SECRET are accepted.
 */
function authorised(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET
  const given = req.headers.get('x-revalidate-secret')
  if (!secret || !given) return false
  const a = Buffer.from(given)
  const b = Buffer.from(secret)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function POST(req: NextRequest) {
  if (!authorised(req)) return new Response('Unauthorized', {status: 401})
  try {
    const body = (await req.json()) as {tags?: unknown}
    const tags = (Array.isArray(body.tags) ? body.tags : []).filter(
      (t): t is string => typeof t === 'string' && /^[A-Za-z0-9:_-]{1,120}$/.test(t),
    )
    if (!tags.length) return new Response('Missing tags', {status: 400})
    tags.forEach((t) => revalidateTag(t, 'max'))
    return NextResponse.json({revalidated: tags})
  } catch {
    return new Response('Bad request', {status: 400})
  }
}
