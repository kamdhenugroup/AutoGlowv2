import 'server-only'
import {type EmailBlock, type EmailFooter, esc, renderEmail, renderText} from './email-template'

/** Shared server-side helpers for form submissions. Never exported as server actions. */

export {esc}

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

/** "2026-12-20" -> "Sun, 20 Dec 2026"; anything else is returned as typed. */
export function prettyDate(v: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return v
  const d = new Date(`${v}T12:00:00+05:30`)
  return d.toLocaleDateString('en-IN', {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata'})
}

/** Short reference the customer and the team can both quote, e.g. AG-K4F2Q9. */
export function reference() {
  const n =
    Date.now().toString(36).slice(-4) +
    Math.floor(Math.random() * 36 ** 2)
      .toString(36)
      .padStart(2, '0')
  return `AG-${n.toUpperCase()}`
}

/**
 * The thank-you email a customer gets after a form (layout in lib/email-template.ts). Sent from
 * CUSTOMER_EMAIL_FROM on the verified domain; a failure here never fails the form, because the
 * lead itself already reached the team.
 */
export async function sendConfirmation(c: {
  to: string
  fromName: string
  replyTo: string
  subject: string
  preheader: string
  heading: string
  blocks: EmailBlock[]
  signOff: string
  footer: EmailFooter
}): Promise<boolean> {
  const key = process.env.RESEND_API_KEY
  const address = process.env.CUSTOMER_EMAIL_FROM || 'hello@autoglowcare.in'
  if (!key || !c.subject) return false
  return resend(key, {
    from: `${c.fromName || 'AutoGlow India'} <${address}>`,
    to: c.to,
    subject: c.subject,
    html: renderEmail(c),
    text: renderText(c.heading, c.blocks, c.signOff),
    ...(c.replyTo ? {reply_to: c.replyTo} : {}),
  })
}
