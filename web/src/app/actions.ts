'use server'

/**
 * Form submissions. Each one is emailed to the AutoGlow inbox through Resend (see lib/forms.ts);
 * every secret comes from the environment.
 */

import {after} from 'next/server'
import {getLocations, getSettings, type Settings} from '@/lib/data'
import type {EmailFooter} from '@/lib/email-template'
import {fill, isEmail, nowIST, prettyDate, reference, sendConfirmation, sendEmail} from '@/lib/forms'

export type FormResult = {success: boolean; error?: string}

const val = (f: FormData, k: string) => String(f.get(k) ?? '').trim()

const SITE = 'https://autoglowcare.in'
const firstName = (n: string) => n.trim().split(/\s+/)[0] ?? ''
const digits = (v?: string | null) => (v ?? '').replace(/\D/g, '')

/** Footer links shared by every customer email. */
function footer(s: Settings, reason: string): EmailFooter {
  const instagram = s.sameAs?.find((u) => u?.includes('instagram.com'))
  return {
    links: [
      {label: 'autoglowcare.in', href: SITE},
      {label: 'Services', href: `${SITE}/services`},
      ...(instagram ? [{label: 'Instagram', href: instagram}] : []),
    ],
    companyLine: s.companyLine ?? undefined,
    reason,
  }
}

export async function submitBooking(formData: FormData): Promise<FormResult> {
  if (formData.get('bot_field')) return {success: true}
  const name = val(formData, 'name')
  const phone = val(formData, 'phone')
  const city = val(formData, 'city')
  const email = val(formData, 'email')
  const customer = isEmail(email) ? email : ''
  const service = val(formData, 'service')
  const date = val(formData, 'date')
  const ref = reference()
  const ok = await sendEmail(
    `🚗 New Inspection Booking: ${name} (${city || 'Studio'}) · ${ref}`,
    [
      ['Reference', ref],
      ['Name', name],
      ['Phone', phone],
      ['Email', customer || 'N/A'],
      ['City / Studio', city || 'N/A'],
      ['Service', service || 'N/A'],
      ['Preferred Date', date ? prettyDate(date) : 'N/A'],
      ['Message', val(formData, 'message') || 'N/A'],
      ['Time', nowIST()],
    ],
    'New Inspection Booking Request',
    customer || undefined,
  )
  if (!ok) return {success: false, error: 'Failed to submit form'}
  // Sent after the reply, so the customer never waits on it.
  if (customer) {
    after(async () => {
      try {
        const [s, locations] = await Promise.all([getSettings(), getLocations()])
        const t = s.autoReplies
        const studio = locations.find((l) => l.city === city)
        const wa = digits(studio?.whatsapp)
        const waText = `Hi AutoGlow, I just booked a free inspection for ${service || 'my car'} (ref ${ref}).`
        const values = {name: firstName(name), phone, city, service, date: prettyDate(date)}
        const heading = name ? `Thank you, ${firstName(name)}.` : 'Thank you.'
        await sendConfirmation({
          to: customer,
          fromName: t?.fromName ?? '',
          replyTo: t?.replyTo ?? '',
          subject: `${fill(t?.bookingSubject ?? '', values)} · ${ref}`,
          preheader: `Your free inspection request for ${service || 'your car'} is with our ${city || ''} studio team.`.replace(
            /\s+/g,
            ' ',
          ),
          heading,
          blocks: [
            {kind: 'paragraphs', text: fill(t?.bookingBody ?? '', values)},
            {
              kind: 'details',
              title: 'Your request',
              rows: [
                ['Reference', ref],
                ['Service', service],
                ['Studio', city],
                ['Preferred date', date ? prettyDate(date) : ''],
                ['Phone', phone],
              ],
            },
            {
              kind: 'steps',
              title: 'What happens next',
              steps: [
                'Our studio team calls you to confirm a time that suits you.',
                'You bring your car in. We inspect the paint, glass and interior under studio lighting.',
                'You get honest advice and a clear quote. No pressure to book.',
              ],
            },
            {
              kind: 'button',
              label: t?.buttonLabel || 'Chat on WhatsApp',
              href: wa ? `https://wa.me/91${wa.slice(-10)}?text=${encodeURIComponent(waText)}` : `${SITE}/whatsapp`,
              note: 'Quickest way to reach the studio, or simply reply to this email.',
            },
            ...(studio
              ? [
                  {
                    kind: 'studio' as const,
                    title: 'Your studio',
                    name: studio.title ?? `AutoGlow ${studio.city}`,
                    address: studio.address ?? undefined,
                    hours: studio.hours ?? undefined,
                    phone: digits(studio.phone)
                      ? `+91 ${digits(studio.phone)
                          .slice(-10)
                          .replace(/(\d{5})(\d{5})/, '$1 $2')}`
                      : undefined,
                    mapUrl: studio.mapUrl ?? undefined,
                  },
                ]
              : []),
          ],
          signOff: t?.signOff || 'Team AutoGlow India',
          footer: footer(s, 'You are receiving this because you booked an inspection on autoglowcare.in.'),
        })
      } catch (e) {
        console.error('Booking confirmation email failed:', e)
      }
    })
  }
  return {success: true}
}

export async function submitNewsletter(formData: FormData): Promise<FormResult> {
  if (formData.get('bot_field')) return {success: true}
  const email = val(formData, 'email')
  const name = val(formData, 'name')
  const ok = await sendEmail(
    `📩 New Newsletter Signup: ${email}`,
    [
      ['Name', name || 'N/A'],
      ['Email', email],
      ['Phone', val(formData, 'phone') || 'N/A'],
      ['Time', nowIST()],
    ],
    'New Newsletter Signup (Footer)',
    email || undefined,
  )
  if (!ok) return {success: false, error: 'Failed to submit newsletter'}
  if (isEmail(email)) {
    after(async () => {
      try {
        const s = await getSettings()
        const t = s.autoReplies
        const values = {name: firstName(name)}
        await sendConfirmation({
          to: email,
          fromName: t?.fromName ?? '',
          replyTo: t?.replyTo ?? '',
          subject: fill(t?.newsletterSubject ?? '', values),
          preheader: 'Car-care guides and studio news from AutoGlow, now and then. Never spam.',
          heading: name ? `Welcome to AutoGlow, ${firstName(name)}.` : 'Welcome to AutoGlow.',
          blocks: [
            {kind: 'paragraphs', text: fill(t?.newsletterBody ?? '', values)},
            {kind: 'button', label: 'Read our car-care guides', href: `${SITE}/articles`},
          ],
          signOff: t?.signOff || 'Team AutoGlow India',
          footer: footer(s, 'You are receiving this because you subscribed on autoglowcare.in. Reply "unsubscribe" any time.'),
        })
      } catch (e) {
        console.error('Newsletter welcome email failed:', e)
      }
    })
  }
  return {success: true}
}
