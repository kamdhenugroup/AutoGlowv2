import type { ArrayField, Field, GroupField, TextField, TextareaField } from 'payload'

/**
 * Field builders that mirror the content model the site used on Sanity, so every field keeps
 * the same name and the site reads the same shape as before.
 */

export const str = (name: string, label?: string, extra: Partial<TextField> = {}): TextField =>
  ({ name, label, type: 'text', ...extra }) as TextField

export const txt = (
  name: string,
  label?: string,
  extra: Partial<TextareaField> = {},
): TextareaField => ({ name, label, type: 'textarea', ...extra }) as TextareaField

/** A list of plain strings (Sanity: array of string, text or url). */
export const strings = (
  name: string,
  label?: string,
  kind: 'text' | 'textarea' = 'text',
  description?: string,
): ArrayField => ({
  name,
  label,
  type: 'array',
  admin: { description },
  labels: { singular: 'Item', plural: 'Items' },
  fields: [
    kind === 'textarea'
      ? { name: 'value', label: 'Text', type: 'textarea', required: true }
      : { name: 'value', label: 'Text', type: 'text', required: true },
  ],
})

export const link = (name: string, label?: string, required = false): GroupField => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'label', type: 'text', required },
    {
      name: 'href',
      label: 'URL or path',
      type: 'text',
      required,
      admin: {
        description: 'A site path such as /book-inspection, or a full URL, mailto: or tel: link.',
      },
    },
  ],
})

export const links = (name: string, label?: string): ArrayField => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Link', plural: 'Links' },
  fields: [
    { name: 'label', type: 'text', required: true },
    { name: 'href', label: 'URL or path', type: 'text', required: true },
  ],
})

/** Sanity "imageWithAlt": the picture plus alternative text for this place it is used. */
export const image = (name: string, label?: string, description?: string): GroupField => ({
  name,
  label,
  type: 'group',
  admin: { description },
  fields: [
    { name: 'asset', label: 'Image', type: 'upload', relationTo: 'media' },
    {
      name: 'alt',
      label: 'Alternative text',
      type: 'text',
      admin: { description: 'Describe the image for people who cannot see it.' },
    },
  ],
})

export const features = (name: string, label?: string): ArrayField => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Item', plural: 'Items' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
  ],
})

export const faqs = (name: string, label?: string): ArrayField => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Question', plural: 'Questions' },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
})

export const stats = (name: string, label?: string): ArrayField => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Statistic', plural: 'Statistics' },
  fields: [
    {
      name: 'value',
      type: 'text',
      required: true,
      admin: { description: 'For example 2500 or 4.8' },
    },
    { name: 'suffix', type: 'text', admin: { description: 'For example + or ★ or Yrs' } },
    { name: 'label', type: 'text', required: true },
  ],
})

export const group = (name: string, label: string, fields: Field[]): GroupField => ({
  name,
  label,
  type: 'group',
  fields,
})

/** Page metadata. Empty title/description fall back to the defaults in Site settings. */
export const seo: GroupField = {
  name: 'seo',
  label: 'SEO',
  type: 'group',
  fields: [
    {
      name: 'title',
      label: 'Meta title',
      type: 'text',
      admin: {
        description:
          'Leave empty to use the site default title. Search engines cut titles after about 60 characters.',
      },
    },
    {
      name: 'description',
      label: 'Meta description',
      type: 'textarea',
      admin: { description: 'Keep it under about 160 characters where possible.' },
    },
    {
      name: 'canonical',
      label: 'Emit canonical URL and og:url for this page',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'twitter',
      label: 'Emit Twitter title and description',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'noindex',
      label: 'Hide from search engines (noindex)',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}

export const slug = (url: string): TextField => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: `Forms the URL: ${url}. Changing it breaks existing links and search rankings.`,
  },
})

export const orderRank: Field = {
  name: 'orderRank',
  label: 'Display order',
  type: 'number',
  required: true,
  admin: { position: 'sidebar', step: 1 },
}
