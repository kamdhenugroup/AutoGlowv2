import 'server-only'

/**
 * AutoGlow email layout: navy header with the logo, a thin red rule, white card, ink text.
 * Table-based and inline-styled so it renders the same in Gmail, Outlook and Apple Mail,
 * and stays readable on a phone. Every value passed in is escaped here.
 */

const INK = '#031533'
const BODY = '#18243a'
const MUTED = '#556070'
const LINE = '#dde0e5'
const MIST = '#f2f3f5'
const RED = '#cd2b34'
const FONT = "'Mona Sans','Helvetica Neue',Helvetica,Arial,sans-serif"
const SITE = 'https://autoglowcare.in'

export const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export type EmailBlock =
  | {kind: 'paragraphs'; text: string}
  | {kind: 'details'; title: string; rows: [string, string][]}
  | {kind: 'steps'; title: string; steps: string[]}
  | {kind: 'button'; label: string; href: string; note?: string}
  | {kind: 'studio'; title: string; name: string; address?: string; hours?: string; mapUrl?: string; phone?: string}

export type EmailFooter = {links: {label: string; href: string}[]; companyLine?: string; reason: string}

const paragraphs = (text: string) =>
  text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p style="margin:0 0 16px;font-family:${FONT};font-size:16px;line-height:1.65;color:${BODY}">${esc(p)}</p>`)
    .join('')

const eyebrow = (t: string) =>
  `<p style="margin:0 0 12px;font-family:${FONT};font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${MUTED};font-weight:600">${esc(t)}</p>`

function block(b: EmailBlock): string {
  switch (b.kind) {
    case 'paragraphs':
      return paragraphs(b.text)
    case 'details': {
      const rows = b.rows.filter(([, v]) => v)
      if (!rows.length) return ''
      return `<div style="margin:8px 0 28px">${eyebrow(b.title)}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE}">${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:12px 12px 12px 0;border-bottom:1px solid ${LINE};font-family:${FONT};font-size:14px;color:${MUTED};width:38%;vertical-align:top">${esc(k)}</td><td style="padding:12px 0;border-bottom:1px solid ${LINE};font-family:${FONT};font-size:15px;color:${INK};font-weight:600;vertical-align:top">${esc(v)}</td></tr>`,
        )
        .join('')}</table></div>`
    }
    case 'steps':
      return `<div style="margin:8px 0 28px">${eyebrow(b.title)}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${b.steps
        .map(
          (s, i) =>
            `<tr><td style="width:36px;padding:0 0 14px;vertical-align:top"><div style="width:26px;height:26px;border-radius:13px;background:${INK};color:#ffffff;font-family:${FONT};font-size:13px;font-weight:700;line-height:26px;text-align:center">${i + 1}</div></td><td style="padding:3px 0 14px;font-family:${FONT};font-size:15px;line-height:1.55;color:${BODY};vertical-align:top">${esc(s)}</td></tr>`,
        )
        .join('')}</table></div>`
    case 'button':
      return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 ${b.note ? 8 : 28}px"><tr><td style="background:${INK};border-radius:2px"><a href="${esc(b.href)}" style="display:inline-block;padding:15px 28px;font-family:${FONT};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none">${esc(b.label)}&nbsp;&rarr;</a></td></tr></table>${
        b.note ? `<p style="margin:0 0 28px;font-family:${FONT};font-size:13px;color:${MUTED}">${esc(b.note)}</p>` : ''
      }`
    case 'studio':
      return `<div style="margin:8px 0 28px;background:${MIST};padding:20px 22px">${eyebrow(b.title)}<p style="margin:0 0 6px;font-family:${FONT};font-size:17px;font-weight:700;color:${INK}">${esc(b.name)}</p>${
        b.address ? `<p style="margin:0 0 6px;font-family:${FONT};font-size:14px;line-height:1.55;color:${BODY}">${esc(b.address)}</p>` : ''
      }${b.hours ? `<p style="margin:0 0 6px;font-family:${FONT};font-size:14px;color:${BODY}">${esc(b.hours)}</p>` : ''}${
        b.phone || b.mapUrl
          ? `<p style="margin:10px 0 0;font-family:${FONT};font-size:14px">${[
              b.phone ? `<a href="tel:${esc(b.phone.replace(/\s/g, ''))}" style="color:${INK};font-weight:600">${esc(b.phone)}</a>` : '',
              b.mapUrl ? `<a href="${esc(b.mapUrl)}" style="color:${INK};font-weight:600">Get directions</a>` : '',
            ]
              .filter(Boolean)
              .join(`&nbsp;&nbsp;<span style="color:${LINE}">|</span>&nbsp;&nbsp;`)}</p>`
          : ''
      }</div>`
  }
}

export function renderEmail({
  preheader,
  heading,
  blocks,
  signOff,
  footer,
}: {
  preheader: string
  heading: string
  blocks: EmailBlock[]
  signOff: string
  footer: EmailFooter
}) {
  const links = footer.links
    .map((l) => `<a href="${esc(l.href)}" style="color:${MUTED};text-decoration:underline">${esc(l.label)}</a>`)
    .join('&nbsp;&nbsp;·&nbsp;&nbsp;')
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(heading)}</title></head>
<body style="margin:0;padding:0;background:${MIST};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${MIST}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff">
<tr><td style="background:${INK};padding:26px 32px"><a href="${SITE}"><img src="${SITE}/autoglow-logo.png" width="168" alt="AutoGlow Car Care Expert" style="display:block;border:0;width:168px;height:auto"></a></td></tr>
<tr><td style="height:3px;background:${RED};font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:36px 32px 8px">
<h1 style="margin:0 0 20px;font-family:${FONT};font-size:26px;line-height:1.25;letter-spacing:-.02em;color:${INK};font-weight:700">${esc(heading)}</h1>
${blocks.map(block).join('')}
<p style="margin:8px 0 32px;font-family:${FONT};font-size:16px;line-height:1.5;color:${INK}">Warm regards,<br><strong>${esc(signOff)}</strong></p>
</td></tr>
<tr><td style="padding:22px 32px 28px;border-top:1px solid ${LINE}">
<p style="margin:0 0 8px;font-family:${FONT};font-size:13px;color:${MUTED}">${links}</p>
${footer.companyLine ? `<p style="margin:0 0 8px;font-family:${FONT};font-size:12px;color:${MUTED}">${esc(footer.companyLine)}</p>` : ''}
<p style="margin:0;font-family:${FONT};font-size:12px;color:${MUTED}">${esc(footer.reason)}</p>
</td></tr>
</table></td></tr></table></body></html>`
}

/** Plain-text twin of the same email, for clients that block HTML and for spam filters. */
export function renderText(heading: string, blocks: EmailBlock[], signOff: string) {
  const out: string[] = [heading, '']
  for (const b of blocks) {
    if (b.kind === 'paragraphs') out.push(b.text.trim(), '')
    if (b.kind === 'details') {
      const rows = b.rows.filter(([, v]) => v)
      if (rows.length) out.push(b.title.toUpperCase(), ...rows.map(([k, v]) => `${k}: ${v}`), '')
    }
    if (b.kind === 'steps') out.push(b.title.toUpperCase(), ...b.steps.map((s, i) => `${i + 1}. ${s}`), '')
    if (b.kind === 'button') out.push(`${b.label}: ${b.href}`, '')
    if (b.kind === 'studio') out.push(b.title.toUpperCase(), b.name, b.address ?? '', b.hours ?? '', b.phone ?? '', b.mapUrl ?? '', '')
  }
  out.push('Warm regards,', signOff, '', SITE)
  return out.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n')
}
