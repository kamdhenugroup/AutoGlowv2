import type { Field, GlobalConfig } from 'payload'
import {
  features,
  group,
  image,
  link,
  links,
  seo,
  stats,
  str,
  strings,
  txt,
} from '../fields/shared'
import { richText } from '../fields/richText'
import { revalidateGlobal } from '../hooks/revalidate'

/** One editable page. The slug matches the cache tag the site uses for it. */
function page(slug: string, label: string, fields: Field[]): GlobalConfig {
  return {
    slug,
    label,
    admin: { group: 'Pages' },
    access: { read: () => true },
    hooks: { afterChange: [revalidateGlobal(slug)] },
    fields: [
      {
        type: 'tabs',
        tabs: [
          { label: 'Content', fields },
          { label: 'SEO', fields: [seo] },
        ],
      },
    ],
  }
}

export const homePage = page('homePage', 'Home', [
  group('hero', 'Hero', [
    strings('headingLines', 'Heading lines'),
    txt('subheading'),
    link('primary', 'Primary button'),
    link('secondary', 'Secondary button'),
    image('image', 'Image'),
    image('mobileImage', 'Image on phones', 'Portrait (9:16). Leave empty to crop the main image.'),
  ]),
  group('standard', 'The AutoGlow Standard', [
    str('eyebrow'),
    txt('statement'),
    txt('tagline'),
    link('link', 'Link'),
  ]),
  str('brandsHeading', 'Brands strip heading'),
  str('servicesHeading', 'Services heading'),
  link('servicesLink', 'Services link'),
  group('glanzPro', 'GlanzPro', [
    str('label'),
    str('heading'),
    str('statement'),
    txt('body'),
    features('features', 'Features'),
    image('image', 'Image'),
  ]),
  stats('stats', 'Stats'),
  str('studiosHeading', 'Studios heading'),
  link('studiosLink', 'Studios link'),
])

export const servicesPage = page('servicesPage', 'Services', [
  str('heading'),
  txt('intro'),
  str('warrantyLabel', 'Warranty label'),
  str('exploreLabel', 'Card link label'),
  str('glanzProBadge', 'GlanzPro badge'),
  group('detail', 'Service page labels', [
    str('breadcrumbHome', 'Breadcrumb: home'),
    str('breadcrumbServices', 'Breadcrumb: services'),
    str('poweredByLabel', 'Powered by label'),
    str('protocolLabel', 'Protocol heading'),
    str('faqHeading', 'FAQ heading'),
    str('ctaHeading', 'Closing box heading'),
    txt('ctaBody', 'Closing box text'),
    str('ctaButtonPrefix', 'Button text before the service name'),
    str('shortsHeading', 'Videos heading'),
  ]),
])

export const aboutPage = page('aboutPage', 'About', [
  str('heading'),
  txt('intro'),
  str('legacyEyebrow', 'Legacy eyebrow'),
  str('legacyHeading', 'Legacy heading'),
  strings('legacyBody', 'Legacy paragraphs', 'textarea'),
  txt('quote'),
  features('pillars', 'Mission and vision'),
  image('image', 'Image'),
])

export const brandsPage = page('brandsPage', 'Brands', [
  str('heading'),
  txt('intro'),
  strings('body', 'Paragraphs', 'textarea'),
])

export const locationsPage = page('locationsPage', 'Locations', [
  str('heading'),
  txt('intro'),
  str('addressLabel'),
  str('hoursLabel'),
  str('contactLabel'),
  str('whatsappLabel'),
  str('directionsLabel'),
])

export const articlesPage = page('articlesPage', 'Articles', [
  str('heading'),
  txt('intro'),
  str('allLabel', 'All categories label'),
  str('readMoreLabel'),
  str('backLabel', 'Back link on articles'),
  str('shareLabel', 'Share label'),
  str('authorLabel', 'Author label'),
  str('tocLabel', 'Table of contents label'),
  str('searchPlaceholder'),
  str('noResultsHeading'),
  txt('noResultsBody'),
])

export const bookInspectionPage = page('bookInspectionPage', 'Book Inspection', [
  str('heading'),
  txt('intro'),
  str('callLabel', 'Call heading'),
  links('callLines', 'Call lines'),
  str('whatsappLabel', 'WhatsApp heading'),
  link('whatsappLink', 'WhatsApp link'),
  str('formHeading'),
  txt('formIntro'),
  group('fields', 'Form labels', [
    str('name'),
    str('phone'),
    str('phonePlaceholder'),
    str('email', 'Email (optional)'),
    str('emailPlaceholder'),
    str('city'),
    str('cityPlaceholder'),
    str('service'),
    str('servicePlaceholder'),
    str('date'),
    str('message'),
    str('submit'),
    str('submitting'),
    str('success'),
  ]),
  str('studiosHeading'),
  str('hoursHeading'),
  str('hoursDays'),
])

export const whatsappPage = page('whatsappPage', 'WhatsApp', [
  str('eyebrow'),
  str('heading'),
  txt('intro'),
  str('studioLabel', 'Label under each city'),
  str('chatLabel', 'Button label'),
  link('backLink', 'Back link'),
])

export const landingPage = page('landingPage', 'Landing (Meta Ads)', [
  str('heading'),
  str('headingHighlight', 'Highlighted part of the heading'),
  txt('intro'),
  stats('stats', 'Stats'),
  features('features', 'Features'),
  str('formEyebrow'),
  str('formHeading'),
  txt('formIntro'),
  strings('formLabels', 'Form step labels (in order)'),
  str('locationOptionSuffix', 'Text after each studio city (e.g. " Studio")'),
  str('carPlaceholder'),
  str('namePlaceholder'),
  str('phonePrefix'),
  str('phonePlaceholder'),
  str('submitLabel'),
  str('errorRequired', 'Error: missing fields'),
  str('errorPhone', 'Error: invalid phone'),
  str('successHeading'),
  txt('successBody'),
  str('successButton'),
  str('leadSource', 'Lead source label'),
  txt('whatsappMessage', 'WhatsApp message template'),
  str('galleryEyebrow'),
  str('galleryHeading'),
  txt('galleryIntro'),
  strings('galleryEmbeds', 'Video embed URLs'),
  str('copyright'),
  links('footerLinks', 'Footer links'),
])

export const privacyPage = page('privacyPage', 'Privacy', [
  str('heading'),
  richText('body', 'Body'),
  link('backLink', 'Back link'),
])

export const termsPage = page('termsPage', 'Terms', [
  str('heading'),
  {
    name: 'updated',
    label: 'Last updated',
    type: 'date',
    admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } },
  },
  richText('body', 'Body'),
  link('backLink', 'Back link'),
])

export const brandkitPage = page('brandkitPage', 'Brand Kit', [
  str('eyebrow'),
  str('heading'),
  txt('intro'),
  features('principles', 'Principles'),
  str('logoEyebrow'),
  str('logoHeading'),
  txt('logoBody'),
  str('logoMinWidth'),
  {
    name: 'logos',
    type: 'array',
    admin: { description: 'Each logo with the job it does. Shown as tiles under the logo text.' },
    fields: [
      { name: 'name', type: 'text' },
      { name: 'usage', type: 'textarea' },
      image('image', 'Image'),
      {
        name: 'tone',
        label: 'Tile colour',
        type: 'radio',
        defaultValue: 'white',
        options: ['white', 'mist', 'ink', 'black'],
        admin: { layout: 'horizontal' },
      },
    ],
  },
  str('paletteHeading'),
  {
    name: 'palette',
    type: 'array',
    fields: [
      { name: 'name', type: 'text' },
      { name: 'hex', type: 'text' },
      { name: 'usage', type: 'text' },
    ],
  },
  {
    name: 'typography',
    type: 'array',
    fields: [
      { name: 'eyebrow', type: 'text' },
      { name: 'name', type: 'text' },
      { name: 'usage', type: 'textarea' },
      { name: 'sample', type: 'textarea' },
      {
        name: 'style',
        type: 'radio',
        options: ['display', 'body', 'label'],
        admin: { layout: 'horizontal', description: 'How the sample is set on the page.' },
      },
    ],
  },
  str('photoHeading'),
  txt('photoIntro'),
  features('photography', 'Photography rules'),
  str('voiceHeading'),
  {
    name: 'voice',
    type: 'array',
    fields: [
      { name: 'title', type: 'text' },
      { name: 'body', type: 'textarea' },
      { name: 'doExample', label: 'Do', type: 'text' },
      { name: 'dontExample', label: "Don't", type: 'text' },
    ],
  },
])

export const pageGlobals = [
  homePage,
  servicesPage,
  aboutPage,
  brandsPage,
  locationsPage,
  articlesPage,
  bookInspectionPage,
  whatsappPage,
  landingPage,
  privacyPage,
  termsPage,
  brandkitPage,
]
