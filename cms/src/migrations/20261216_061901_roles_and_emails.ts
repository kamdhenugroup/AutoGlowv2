import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`users\` ADD \`role\` text DEFAULT 'editor' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`auto_replies_from_name\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`auto_replies_reply_to\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`auto_replies_booking_subject\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`auto_replies_booking_body\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`auto_replies_newsletter_subject\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`auto_replies_newsletter_body\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`auto_replies_button_label\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`auto_replies_sign_off\` text;`)
  await db.run(sql`ALTER TABLE \`book_inspection_page\` ADD \`fields_email\` text;`)
  await db.run(sql`ALTER TABLE \`book_inspection_page\` ADD \`fields_email_placeholder\` text;`)

  // People who signed up before roles existed keep full access.
  await db.run(sql`UPDATE \`users\` SET \`role\` = 'admin';`)

  // Starting texts for the new fields; editable in the CMS.
  const booking = [
    'Hi {name},',
    "Thank you for booking a free inspection with AutoGlow. We've received your request for {service} at our {city} studio.",
    'Our team will call you on {phone} to confirm a time that suits you. The inspection and consultation are free, with no obligation.',
    "If you'd like to talk sooner, reply to this email or message us on WhatsApp.",
  ].join('\n')
  const newsletter = [
    'Hi {name},',
    "Thank you for subscribing to AutoGlow. We'll send you the occasional car-care guide and studio offer, never spam.",
    'Have a question about your car? Just reply to this email.',
  ].join('\n')
  await db.run(sql`UPDATE \`site_settings\` SET
    \`auto_replies_from_name\` = 'AutoGlow India',
    \`auto_replies_reply_to\` = 'info@autoglowcare.in',
    \`auto_replies_booking_subject\` = ${"We've received your inspection request"},
    \`auto_replies_booking_body\` = ${booking},
    \`auto_replies_newsletter_subject\` = 'Welcome to AutoGlow',
    \`auto_replies_newsletter_body\` = ${newsletter},
    \`auto_replies_button_label\` = 'Chat on WhatsApp',
    \`auto_replies_sign_off\` = 'Team AutoGlow India';`)
  await db.run(sql`UPDATE \`book_inspection_page\` SET
    \`fields_email\` = 'Email (optional)',
    \`fields_email_placeholder\` = 'For your confirmation email';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`users\` DROP COLUMN \`role\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`auto_replies_from_name\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`auto_replies_reply_to\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`auto_replies_booking_subject\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`auto_replies_booking_body\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`auto_replies_newsletter_subject\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`auto_replies_newsletter_body\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`auto_replies_button_label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`auto_replies_sign_off\`;`)
  await db.run(sql`ALTER TABLE \`book_inspection_page\` DROP COLUMN \`fields_email\`;`)
  await db.run(sql`ALTER TABLE \`book_inspection_page\` DROP COLUMN \`fields_email_placeholder\`;`)
}
