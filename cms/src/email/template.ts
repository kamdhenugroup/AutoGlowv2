/** AutoGlow email layout for CMS emails; the same design the website uses for customers. */
const INK = '#031533'
const BODY = '#18243a'
const MUTED = '#556070'
const LINE = '#dde0e5'
const MIST = '#f2f3f5'
const RED = '#cd2b34'
const FONT = "'Mona Sans','Helvetica Neue',Helvetica,Arial,sans-serif"

const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export function cmsEmail({
  heading,
  paragraphs,
  button,
  note,
}: {
  heading: string
  paragraphs: string[]
  button: { label: string; href: string }
  note: string
}) {
  const ps = paragraphs
    .map(
      (p) =>
        `<p style="margin:0 0 16px;font-family:${FONT};font-size:16px;line-height:1.65;color:${BODY}">${esc(p)}</p>`,
    )
    .join('')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:${MIST}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${MIST}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff">
<tr><td style="background:${INK};padding:24px 32px"><img src="https://autoglowcare.in/autoglow-logo.png" width="150" alt="AutoGlow" style="display:block;border:0;width:150px;height:auto"></td></tr>
<tr><td style="height:3px;background:${RED};font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:32px">
<p style="margin:0 0 10px;font-family:${FONT};font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${MUTED};font-weight:600">AutoGlow CMS</p>
<h1 style="margin:0 0 20px;font-family:${FONT};font-size:24px;line-height:1.25;color:${INK};font-weight:700">${esc(heading)}</h1>
${ps}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px"><tr><td style="background:${INK};border-radius:2px"><a href="${esc(button.href)}" style="display:inline-block;padding:15px 28px;font-family:${FONT};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none">${esc(button.label)}&nbsp;&rarr;</a></td></tr></table>
<p style="margin:0;font-family:${FONT};font-size:13px;line-height:1.55;color:${MUTED}">${esc(note)}</p>
</td></tr>
<tr><td style="padding:18px 32px 24px;border-top:1px solid ${LINE};font-family:${FONT};font-size:12px;color:${MUTED}">AutoGlow CMS · <a href="https://cms.autoglowcare.in" style="color:${MUTED}">cms.autoglowcare.in</a> · A Kamdhenu Group company</td></tr>
</table></td></tr></table></body></html>`
}
