import 'server-only'

/** Shared server-side helpers for form submissions. Never exported as server actions. */

export const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** Date and time in India, as the team reads it. */
export const nowIST = () => new Date().toLocaleString('en-IN', {timeZone: 'Asia/Kolkata'})

/**
 * Every form submission arrives as an email (Resend) at LEAD_EMAIL_TO. This is the only copy of
 * the lead, so a failure is reported back to the form instead of being swallowed.
 * LEAD_EMAIL_FROM is the sender, e.g. "AutoGlow Website <leads@autoglowcare.in>" once the domain
 * is verified in Resend (until then Resend's shared address, which only reaches the account owner).
 */
export async function sendEmail(subject: string, rows: [string, unknown][], heading: string, replyTo?: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY
  const to = process.env.LEAD_EMAIL_TO || 'info@autoglowcare.in'
  const from = process.env.LEAD_EMAIL_FROM || 'AutoGlow Website <onboarding@resend.dev>'
  if (!key) {
    console.error('RESEND_API_KEY is not set; the lead could not be delivered.')
    return false
  }
  const html = `<div style="font-family:Arial,sans-serif;color:#031533;max-width:560px">
<h2 style="margin:0 0 16px">${esc(heading)}</h2>
<table cellpadding="8" style="border-collapse:collapse;width:100%;font-size:15px">${rows
    .map(
      ([k, v]) =>
        `<tr style="border-top:1px solid #dde0e5"><td style="color:#556070;width:160px;vertical-align:top">${esc(k)}</td><td>${esc(v)}</td></tr>`,
    )
    .join('')}</table>
<p style="color:#556070;font-size:13px;margin-top:20px">Sent from the autoglowcare.in website.</p></div>`
  return resend(key, {from, to, subject, html, ...(replyTo ? {reply_to: replyTo} : {})})
}

async function resend(key: string, body: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Authorization: `Bearer ${key}`},
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) {
      console.error('Resend error:', res.status, await res.text())
      return false
    }
    return true
  } catch (e) {
    console.error('Resend email error:', e)
    return false
  }
}

export const isEmail = (v: string) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[A-Za-z]{2,24}$/.test(v) && v.length <= 254

/** Fills {name}, {service} … in a CMS text. A missing name reads "there"; other gaps are left blank. */
export function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => values[k] || (k === 'name' ? 'there' : ''))
}

type Confirmation = {
  to: string
  fromName: string
  replyTo: string
  subject: string
  body: string
  details?: [string, string][]
  button?: {label: string; href: string}
  signOff: string
}

/**
 * The thank-you email a customer gets after a form. Texts come from the CMS (Site settings →
 * Thank-you emails). Sent from CUSTOMER_EMAIL_FROM on the verified domain; a failure here never
 * fails the form, because the lead itself already reached the team.
 */
export async function sendConfirmation(c: Confirmation): Promise<boolean> {
  const key = process.env.RESEND_API_KEY
  const address = process.env.CUSTOMER_EMAIL_FROM || 'hello@autoglowcare.in'
  if (!key || !c.subject || !c.body) return false
  const paragraphs = c.body
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#18243a">${esc(p)}</p>`)
    .join('')
  const details = (c.details ?? []).filter(([, v]) => v)
  const table = details.length
    ? `<table cellpadding="0" cellspacing="0" style="width:100%;margin:8px 0 24px;border-top:1px solid #dde0e5;font-size:15px">${details
        .map(
          ([k, v]) =>
            `<tr><td style="padding:10px 0;color:#556070;width:150px;border-bottom:1px solid #dde0e5">${esc(k)}</td><td style="padding:10px 0;color:#031533;border-bottom:1px solid #dde0e5">${esc(v)}</td></tr>`,
        )
        .join('')}</table>`
    : ''
  const button = c.button?.href
    ? `<p style="margin:8px 0 24px"><a href="${esc(c.button.href)}" style="display:inline-block;background:#031533;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:14px 24px;border-radius:2px">${esc(c.button.label)}</a></p>`
    : ''
  const html = `<!doctype html><html><body style="margin:0;background:#f2f3f5;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f3f5;padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff">
<tr><td style="background:#031533;padding:24px 32px"><img src="https://autoglowcare.in/autoglow-logo.png" width="180" alt="AutoGlow" style="display:block;border:0;height:auto"></td></tr>
<tr><td style="padding:32px">${paragraphs}${table}${button}<p style="margin:24px 0 0;font-size:16px;color:#031533;font-weight:600">${esc(c.signOff)}</p></td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #dde0e5;font-size:13px;color:#556070">AutoGlow · <a href="https://autoglowcare.in" style="color:#556070">autoglowcare.in</a><br>You are receiving this because you contacted us through our website.</td></tr>
</table></td></tr></table></body></html>`
  const text = [c.body, ...details.map(([k, v]) => `${k}: ${v}`), c.button?.href ? `${c.button.label}: ${c.button.href}` : '', c.signOff]
    .filter(Boolean)
    .join('\n\n')
  return resend(key, {
    from: `${c.fromName || 'AutoGlow India'} <${address}>`,
    to: c.to,
    subject: c.subject,
    html,
    text,
    ...(c.replyTo ? {reply_to: c.replyTo} : {}),
  })
}
