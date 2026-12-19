import type { CollectionConfig } from 'payload'
import { image, slug, strings } from '../fields/shared'
import { richText } from '../fields/richText'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Article', plural: 'Articles' },
  defaultSort: '-date',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'date', 'category', 'updatedAt'],
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateDoc('article')], afterDelete: [revalidateDelete('article')] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slug('/articles/<slug>'),
    {
      name: 'description',
      type: 'textarea',
      required: true,
      admin: { description: 'Shown under the title and used as the meta description.' },
    },
    image('coverImage', 'Cover image'),
    {
      name: 'legacyCoverImageUrl',
      label: 'Legacy cover image URL',
      type: 'text',
      admin: {
        description:
          'Cover from the previous site. Used only when no cover image is uploaded above.',
      },
    },
    richText('body', 'Body'),
    {
      name: 'date',
      label: 'Publish date',
      type: 'date',
      required: true,
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' },
      },
    },
    { name: 'author', type: 'text', admin: { position: 'sidebar' } },
    { name: 'category', type: 'text', admin: { position: 'sidebar' } },
    { ...strings('tags', 'Tags'), admin: { position: 'sidebar' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'readingTime',
      label: 'Reading time',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'For example "8 min read". Leave empty to calculate it from the text.',
      },
    },
  ],
}
