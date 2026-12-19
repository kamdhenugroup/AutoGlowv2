/**
 * One-off copy of every document and image from the Sanity export into Payload, word for word.
 *
 *   npm run payload -- run scripts/import-sanity.ts -- /path/to/export.ndjson
 *
 * Refuses to run when the CMS already holds content, so it can never overwrite edits.
 */
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from '@payload-config'

type Doc = Record<string, any>

const file = process.argv.find((a) => a.endsWith('.ndjson'))
if (!file) throw new Error('Pass the Sanity export (.ndjson) path.')

const docs: Doc[] = fs
  .readFileSync(file, 'utf8')
  .split('\n')
  .filter(Boolean)
  .map((l) => JSON.parse(l))
  .filter((d) => !d._id.startsWith('drafts.'))

const COLLECTIONS: Record<string, string> = {
  service: 'services',
  article: 'articles',
  location: 'locations',
  brand: 'brands',
}
const RICH_TEXT = new Set(['article.body', 'privacyPage.body', 'termsPage.body'])
const DATES = new Set(['article.date', 'termsPage.updated'])

const payload = await getPayload({ config })

for (const slug of ['services', 'articles', 'locations', 'brands', 'media'] as const) {
  const { totalDocs } = await payload.count({ collection: slug })
  if (totalDocs)
    throw new Error(`The CMS already has ${totalDocs} ${slug}. Import only into an empty database.`)
}

// ---- images ----
const media = new Map<string, number>()
const tmp = fs.mkdtempSync('/tmp/sanity-assets-')
for (const a of docs.filter((d) => d._type === 'sanity.imageAsset')) {
  const res = await fetch(a.url)
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${a.url}`)
  const name = (a.originalFilename || `${a.assetId}.${a.extension}`).replace(/\s+/g, '-')
  const p = path.join(tmp, name)
  fs.writeFileSync(p, Buffer.from(await res.arrayBuffer()))
  const created = await payload.create({
    collection: 'media',
    data: { alt: a.altText || '' },
    context: { skipRevalidate: true },
    filePath: p,
  })
  media.set(a._id, created.id as number)
  console.log(`image  ${name} -> media ${created.id}`)
}

// ---- Portable Text -> Lexical ----
const textNode = (text: string, marks: string[] = []) => ({
  type: 'text',
  version: 1,
  text,
  format: (marks.includes('strong') ? 1 : 0) | (marks.includes('em') ? 2 : 0),
  detail: 0,
  mode: 'normal',
  style: '',
})

function inline(block: Doc) {
  const defs = new Map<string, Doc>((block.markDefs ?? []).map((m: Doc) => [m._key, m]))
  const out: Doc[] = []
  for (const span of block.children ?? []) {
    const marks: string[] = span.marks ?? []
    const linkKey = marks.find((m) => defs.get(m)?._type === 'link')
    const unknown = marks.filter((m) => m !== linkKey && m !== 'strong' && m !== 'em')
    if (unknown.length)
      throw new Error(`Unsupported mark ${unknown.join(',')} in block ${block._key}`)
    const t = textNode(span.text ?? '', marks)
    if (linkKey) {
      const href = defs.get(linkKey)!.href ?? ''
      const prev = out[out.length - 1]
      if (prev?.type === 'link' && prev.fields.url === href && prev._key === linkKey)
        prev.children.push(t)
      else
        out.push({
          type: 'link',
          version: 3,
          direction: 'ltr',
          format: '',
          indent: 0,
          _key: linkKey,
          fields: { url: href, newTab: false, linkType: 'custom' },
          children: [t],
        })
    } else out.push(t)
  }
  return out.map(({ _key, ...n }) => n)
}

const element = (type: string, children: Doc[], extra: Doc = {}) => ({
  type,
  version: 1,
  direction: 'ltr',
  format: '',
  indent: 0,
  children,
  ...extra,
})

function toLexical(blocks: Doc[]) {
  const children: Doc[] = []
  for (const b of blocks) {
    if (b._type === 'imageWithAlt' || b._type === 'image') {
      children.push({
        type: 'upload',
        version: 3,
        format: '',
        relationTo: 'media',
        value: media.get(b.asset._ref),
        fields: null,
      })
      continue
    }
    if (b._type !== 'block') throw new Error(`Unsupported rich text block ${b._type}`)
    if (b.listItem) {
      if (b.level && b.level !== 1) throw new Error('Nested lists are not supported')
      const listType = b.listItem === 'number' ? 'number' : 'bullet'
      let list = children[children.length - 1]
      if (list?.type !== 'list' || list.listType !== listType) {
        list = element('list', [], { listType, start: 1, tag: listType === 'number' ? 'ol' : 'ul' })
        children.push(list)
      }
      list.children.push(element('listitem', inline(b), { value: list.children.length + 1 }))
      continue
    }
    const style = b.style ?? 'normal'
    if (/^h[1-6]$/.test(style)) children.push(element('heading', inline(b), { tag: style }))
    else if (style === 'blockquote') children.push(element('quote', inline(b)))
    else if (style === 'normal')
      children.push(element('paragraph', inline(b), { textFormat: 0, textStyle: '' }))
    else throw new Error(`Unsupported block style ${style}`)
  }
  return { root: element('root', children) }
}

// ---- generic value conversion ----
function convert(value: any, where: string): any {
  if (Array.isArray(value)) {
    return value.map((v) =>
      v !== null && typeof v === 'object' ? convert(v, where) : { value: v },
    )
  }
  if (value && typeof value === 'object') {
    if (value._type === 'slug') return value.current
    if (value.asset?._ref) {
      const id = media.get(value.asset._ref)
      if (!id) throw new Error(`Missing image ${value.asset._ref} at ${where}`)
      return { asset: id, alt: value.alt ?? null }
    }
    const out: Doc = {}
    for (const [k, v] of Object.entries(value)) {
      if (k.startsWith('_')) continue
      out[k] = convert(v, `${where}.${k}`)
    }
    return out
  }
  return value
}

function toData(d: Doc) {
  const data: Doc = {}
  for (const [k, v] of Object.entries(d)) {
    if (k.startsWith('_')) continue
    const key = `${d._type}.${k}`
    if (RICH_TEXT.has(key)) data[k] = toLexical(v as Doc[])
    else if (DATES.has(key)) data[k] = `${v}T12:00:00.000Z`
    else if (d._type === 'brand' && k === 'logo') data[k] = convert(v, key).asset
    else data[k] = convert(v, key)
  }
  return data
}

for (const d of docs) {
  if (d._type === 'sanity.imageAsset') continue
  const data = toData(d)
  const collection = COLLECTIONS[d._type]
  if (collection) {
    const created = await payload.create({
      collection: collection as any,
      data,
      context: { skipRevalidate: true },
    })
    console.log(`${collection.padEnd(9)} ${data.slug ?? data.title ?? data.name} -> ${created.id}`)
  } else {
    await payload.updateGlobal({ slug: d._type as any, data, context: { skipRevalidate: true } })
    console.log(`global    ${d._type}`)
  }
}

console.log('Import complete.')
process.exit(0)
