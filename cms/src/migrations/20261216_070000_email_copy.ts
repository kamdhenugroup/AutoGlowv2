import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-sqlite'

/**
 * Final wording for the thank-you emails. The email now opens with its own "Thank you, <name>."
 * heading, so the texts drop their greeting line. Only texts nobody has edited yet are replaced.
 */
const OLD_BOOKING = [
  'Hi {name},',
  "Thank you for booking a free inspection with AutoGlow. We've received your request for {service} at our {city} studio.",
  'Our team will call you on {phone} to confirm a time that suits you. The inspection and consultation are free, with no obligation.',
  "If you'd like to talk sooner, reply to this email or message us on WhatsApp.",
].join('\n')
const OLD_NEWSLETTER = [
  'Hi {name},',
  "Thank you for subscribing to AutoGlow. We'll send you the occasional car-care guide and studio offer, never spam.",
  'Have a question about your car? Just reply to this email.',
].join('\n')

const BOOKING = [
  "We've received your request for a free {service} inspection at our {city} studio, and our team is on it.",
  "We'll call you on {phone} shortly to confirm a time that suits you. The inspection and consultation are completely free, with no obligation.",
].join('\n')
const NEWSLETTER = [
  "You're on the list. Every now and then we'll send you a practical car-care guide, new treatments and offers from our studios. Never spam.",
  'Have a question about your car? Reply to this email and our team will help.',
].join('\n')

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(
    sql`UPDATE \`site_settings\` SET \`auto_replies_booking_body\` = ${BOOKING} WHERE \`auto_replies_booking_body\` = ${OLD_BOOKING} OR \`auto_replies_booking_body\` IS NULL;`,
  )
  await db.run(
    sql`UPDATE \`site_settings\` SET \`auto_replies_newsletter_body\` = ${NEWSLETTER} WHERE \`auto_replies_newsletter_body\` = ${OLD_NEWSLETTER} OR \`auto_replies_newsletter_body\` IS NULL;`,
  )
  await db.run(
    sql`UPDATE \`site_settings\` SET \`auto_replies_booking_subject\` = 'Your AutoGlow inspection request' WHERE \`auto_replies_booking_subject\` = ${"We've received your inspection request"};`,
  )
  await db.run(
    sql`UPDATE \`site_settings\` SET \`auto_replies_newsletter_subject\` = 'Welcome to AutoGlow' WHERE \`auto_replies_newsletter_subject\` IS NULL;`,
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(
    sql`UPDATE \`site_settings\` SET \`auto_replies_booking_body\` = ${OLD_BOOKING} WHERE \`auto_replies_booking_body\` = ${BOOKING};`,
  )
  await db.run(
    sql`UPDATE \`site_settings\` SET \`auto_replies_newsletter_body\` = ${OLD_NEWSLETTER} WHERE \`auto_replies_newsletter_body\` = ${NEWSLETTER};`,
  )
}
