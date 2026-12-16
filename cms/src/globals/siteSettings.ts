import type { GlobalConfig } from 'payload'
import { features, group, image, link, links, str, strings, txt } from '../fields/shared'
import { isAdmin } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'

export const siteSettings: GlobalConfig = {
  slug: 'siteSettings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal('siteSettings')] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            str('siteName', 'Site name', { required: true }),
            str('siteUrl', 'Site URL', { required: true }),
            str('logoUrl', 'Logo URL', {
              admin: { description: 'Used in structured data and as the favicon.' },
            }),
            image('logo', 'Logo'),
            str('email'),
            str('primaryPhone', 'Primary phone (with country code)'),
            str('parentOrganization'),
            strings('sameAs', 'Social profile URLs'),
            str('businessHoursOpens', 'Opens'),
            str('businessHoursCloses', 'Closes'),
            str('businessHoursDays', 'Days label'),
            group('cookieConsent', 'Cookie banner', [
              str('heading'),
              txt('body'),
              str('learnMore'),
              str('accept'),
              str('manage', 'Manage button'),
              str('prefsHeading'),
              str('prefsBody'),
              features('categories', 'Categories'),
              str('save'),
              str('back'),
            ]),
            group('notFound', 'Page not found', [
              str('heading'),
              txt('body'),
              link('link', 'Link'),
            ]),
            group('formMessages', 'Form messages', [str('newsletterSuccess'), str('genericError')]),
          ],
        },
        {
          label: 'Navigation',
          fields: [links('mainNav', 'Main navigation'), link('headerCta', 'Header button')],
        },
        {
          label: 'Calls to action',
          fields: [
            {
              ...group('finalCta', 'Closing call to action', [
                str('heading'),
                txt('body'),
                link('primary', 'Primary button'),
                link('secondary', 'Secondary button'),
              ]),
              admin: { description: 'Shown near the bottom of most pages.' },
            },
            group('stickyBar', 'Mobile action bar', [
              str('label'),
              str('status'),
              str('callLabel'),
              str('whatsappLabel'),
            ]),
          ],
        },
        {
          label: 'Footer',
          fields: [
            group('askAi', 'Ask AI About Us', [
              str('heading'),
              txt('body'),
              txt('prompt', 'Prompt', { admin: { description: 'Sent to each assistant.' } }),
              {
                name: 'providers',
                type: 'array',
                fields: [
                  { name: 'name', type: 'text' },
                  { name: 'urlPrefix', label: 'URL before the prompt', type: 'text' },
                ],
              },
            ]),
            group('contactPrompt', 'Need more information', [
              str('heading'),
              txt('body'),
              links('links', 'Links'),
            ]),
            group('newsletter', 'Newsletter', [
              str('heading'),
              txt('body'),
              str('placeholder'),
              str('buttonLabel'),
              str('note'),
            ]),
            {
              name: 'footerColumns',
              type: 'array',
              fields: [{ name: 'heading', type: 'text' }, links('links', 'Links')],
            },
            links('legalLinks', 'Legal links'),
            str('manageCookiesLabel'),
            str('copyright'),
            str('companyLine'),
            str('creditText'),
            link('creditLink', 'Credit link'),
            str('statusBadgeUrl', 'Status badge image URL'),
          ],
        },
        {
          label: 'Thank-you emails',
          description:
            'Sent automatically to people who fill in a form and leave their email. You can use {name}, {service}, {city}, {date} and {phone}; empty parts are left out.',
          fields: [
            group('autoReplies', 'Thank-you emails', [
              str('fromName', 'Sender name', {
                admin: { description: 'For example "AutoGlow India".' },
              }),
              str('replyTo', 'Replies go to', {
                admin: {
                  description: 'Where customer replies land, for example info@autoglowcare.in.',
                },
              }),
              str('bookingSubject', 'Booking: subject'),
              txt('bookingBody', 'Booking: message', {
                admin: { description: 'One paragraph per line break.' },
              }),
              str('newsletterSubject', 'Newsletter: subject'),
              txt('newsletterBody', 'Newsletter: message'),
              str('buttonLabel', 'Button label', {
                admin: { description: 'Opens WhatsApp, for example "Chat on WhatsApp".' },
              }),
              str('signOff', 'Sign-off', {
                admin: { description: 'For example "Team AutoGlow India".' },
              }),
            ]),
          ],
        },
        {
          label: 'Default SEO',
          fields: [
            str('defaultTitle'),
            txt('defaultDescription'),
            str('defaultOgImageUrl', 'Default share image URL'),
            str('defaultOgImageAlt', 'Default share image alt'),
            str('locale', 'Locale', { defaultValue: 'en_IN' }),
          ],
        },
      ],
    },
  ],
}
