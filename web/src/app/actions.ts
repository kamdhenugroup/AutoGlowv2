'use server'

/**
 * Form submissions. Each one is emailed to the AutoGlow inbox through Resend (see lib/forms.ts);
 * every secret comes from the environment.
 */

import {after} from 'next/server'
import {getBookPage} from '@/cms/queries'
import {getSettings} from '@/lib/data'
import {fill, isEmail, nowIST, sendConfirmation, sendEmail} from '@/lib/forms'

export type FormResult = {success: boolean; error?: string}

const val = (f: FormData, k: string) => String(f.get(k) ?? '').trim()

export async function submitBooking(formData: FormData): Promise<FormResult> {
  if (formData.get('bot_field')) return {success: true}
  const name = val(formData, 'name')
  const phone = val(formData, 'phone')
  const city = val(formData, 'city')
  const email = val(formData, 'email')
  const customer = isEmail(email) ? email : ''
  const service = val(formData, 'service')
  const date = val(formData, 'date')
  const ok = await sendEmail(
    `🚗 New Inspection Booking: ${name} (${city || 'Studio'})`,
    [
      ['Name', name],
      ['Phone', phone],
      ['Email', customer || 'N/A'],
      ['City / Studio', city || 'N/A'],
      ['Service', service || 'N/A'],
      ['Preferred Date', date || 'N/A'],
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
        const [s, page] = await Promise.all([getSettings(), getBookPage()])
        const t = s.autoReplies
        const values = {name, phone, city, service, date}
        await sendConfirmation({
          to: customer,
          fromName: t?.fromName ?? '',
          replyTo: t?.replyTo ?? '',
          subject: fill(t?.bookingSubject ?? '', values),
          body: fill(t?.bookingBody ?? '', values),
          details: [
            ['Service', service],
            ['Studio', city],
            ['Preferred date', date],
            ['Phone', phone],
          ],
          button: page?.whatsappLink?.href ? {label: t?.buttonLabel || 'Chat on WhatsApp', href: page.whatsappLink.href} : undefined,
          signOff: t?.signOff ?? '',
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
  const ok = await sendEmail(
    `📩 New Newsletter Signup: ${email}`,
    [
      ['Name', val(formData, 'name') || 'N/A'],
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
        const t = (await getSettings()).autoReplies
        const values = {name: val(formData, 'name')}
        await sendConfirmation({
          to: email,
          fromName: t?.fromName ?? '',
          replyTo: t?.replyTo ?? '',
          subject: fill(t?.newsletterSubject ?? '', values),
          body: fill(t?.newsletterBody ?? '', values),
          signOff: t?.signOff ?? '',
        })
      } catch (e) {
        console.error('Newsletter welcome email failed:', e)
      }
    })
  }
  return {success: true}
}
