/**
 * Turns Payload's REST output into the shapes the pages were written against (the old Sanity
 * query results), so components did not need to change:
 *   - document `id` becomes `_id`; array item `id` becomes `_key`
 *   - lists of `{value}` items become plain string lists
 *   - image groups `{asset: <media doc>, alt}` keep that shape, with `asset` trimmed to what the site uses
 *   - rich text (Lexical) becomes Portable Text blocks
 *   - `YYYY-MM-DD` dates, as Sanity returned them
 *   - empty values (null, {}, []) are dropped, as Sanity omitted them
 */

export type CmsAsset = {
  _id: string
  url: string
  filename: string
  mimeType?: string
  width?: number
  height?: number
  focalX?: number
  focalY?: number
}

export type CmsImage = {asset?: CmsAsset; alt?: string}

type Obj = Record<string, unknown>
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v)

const DATE_FIELDS = new Set(['date', 'updated'])
const DROP = new Set(['createdAt', 'updatedAt', 'globalType', '_status'])

export function mediaUrl(filename: string) {
  const base = (process.env.CMS_MEDIA_URL || 'https://autoglowcare.in/uploads').replace(/\/$/, '')
  return `${base}/${encodeURIComponent(filename)}`
}

function asset(m: Obj): CmsAsset | undefined {
  if (typeof m.filename !== 'string') return undefined
  return {
    _id: String(m.id),
    url: mediaUrl(m.filename),
    filename: m.filename,
    mimeType: m.mimeType as string | undefined,
    width: (m.width as number) ?? undefined,
    height: (m.height as number) ?? undefined,
    focalX: (m.focalX as number) ?? undefined,
    focalY: (m.focalY as number) ?? undefined,
  }
}

const isMediaDoc = (v: unknown): v is Obj => isObj(v) && typeof v.filename === 'string' && typeof v.mimeType === 'string'
const isLexical = (v: unknown): v is {root: Obj} => isObj(v) && isObj(v.root) && v.root.type === 'root'

// ---- Lexical -> Portable Text ----
type Span = {_type: 'span'; _key: string; text: string; marks: string[]}
type MarkDef = {_type: 'link'; _key: string; href: string}
export type PtBlock = {
  _type: string
  _key: string
  style?: string
  listItem?: 'bullet' | 'number'
  level?: number
  children?: Span[]
  markDefs?: MarkDef[]
  asset?: CmsAsset
  alt?: string
}

function spans(nodes: Obj[], key: string, defs: MarkDef[], extra: string[] = []): Span[] {
  const out: Span[] = []
  nodes.forEach((n, i) => {
    if (n.type === 'text') {
      const f = Number(n.format) || 0
      const marks = [...(f & 1 ? ['strong'] : []), ...(f & 2 ? ['em'] : []), ...extra]
      out.push({_type: 'span', _key: `${key}s${out.length}`, text: String(n.text ?? ''), marks})
    } else if (n.type === 'link' || n.type === 'autolink') {
      const fields = (n.fields ?? {}) as Obj
      const def: MarkDef = {_type: 'link', _key: `${key}l${i}`, href: String(fields.url ?? '')}
      defs.push(def)
      out.push(...spans((n.children as Obj[]) ?? [], `${key}l${i}`, defs, [...extra, def._key]))
    } else if (n.type === 'linebreak') {
      out.push({_type: 'span', _key: `${key}s${out.length}`, text: '\n', marks: extra})
    }
  })
  return out
}

export function lexicalToPortableText(value: {root: Obj}): PtBlock[] {
  const blocks: PtBlock[] = []
  const nodes = (value.root.children as Obj[]) ?? []
  nodes.forEach((n, i) => {
    const key = `b${i}`
    if (n.type === 'list') {
      const listItem = n.listType === 'number' ? 'number' : 'bullet'
      ;((n.children as Obj[]) ?? []).forEach((li, j) => {
        const k = `${key}i${j}`
        const defs: MarkDef[] = []
        blocks.push({
          _type: 'block',
          _key: k,
          style: 'normal',
          listItem,
          level: 1,
          children: spans((li.children as Obj[]) ?? [], k, defs),
          markDefs: defs,
        })
      })
      return
    }
    if (n.type === 'upload') {
      const a = isMediaDoc(n.value) ? asset(n.value) : undefined
      if (a) blocks.push({_type: 'imageWithAlt', _key: key, asset: a, alt: ((n.value as Obj).alt as string) || undefined})
      return
    }
    const style = n.type === 'heading' ? String(n.tag) : n.type === 'quote' ? 'blockquote' : 'normal'
    const defs: MarkDef[] = []
    blocks.push({_type: 'block', _key: key, style, children: spans((n.children as Obj[]) ?? [], key, defs), markDefs: defs})
  })
  return blocks
}

const isEmpty = (v: unknown) =>
  v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0) || (isObj(v) && Object.keys(v).length === 0)

export function normalize(value: unknown, field = ''): unknown {
  if (Array.isArray(value)) {
    const items = value.map((item) => {
      if (isObj(item) && 'value' in item && Object.keys(item).every((k) => k === 'id' || k === 'value')) return item.value
      return normalize(item, '[]')
    })
    return items.filter((v) => !isEmpty(v))
  }
  if (!isObj(value)) {
    if (DATE_FIELDS.has(field) && typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)) return value.slice(0, 10)
    return value
  }
  if (isLexical(value)) return lexicalToPortableText(value)
  if (isMediaDoc(value)) return {asset: asset(value)}

  const out: Obj = {}
  for (const [k, v] of Object.entries(value)) {
    if (DROP.has(k)) continue
    if (k === 'id') {
      out[field === '' ? '_id' : '_key'] = String(v)
      continue
    }
    // An image group: {asset: <media doc>, alt}.
    if (k === 'asset' && isMediaDoc(v)) {
      out.asset = asset(v)
      continue
    }
    if (k === 'asset' && !isObj(v)) continue
    const n = normalize(v, k)
    // A brand logo is a bare upload; wrap it like an image.
    if (!isEmpty(n)) out[k] = n
  }
  // Image groups without an image keep nothing but alt text; treat them as absent.
  if ('alt' in out && !('asset' in out) && Object.keys(out).length === 1) return undefined
  return out
}

/** Top-level documents: `id` -> `_id`, then everything else as above. */
export function normalizeDoc<T>(doc: unknown): T {
  return normalize(doc, '') as T
}
