import type { CollectionConfig } from 'payload'
import { faqs, image, orderRank, slug, strings } from '../fields/shared'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  defaultSort: 'orderRank',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'slug', 'orderRank', 'updatedAt'],
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateDoc('service')], afterDelete: [revalidateDelete('service')] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slug('/services/<slug>'),
    orderRank,
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            { name: 'oneLiner', label: 'One-liner', type: 'textarea', required: true },
            {
              name: 'isGlanzPro',
              label: 'Powered by GlanzPro',
              type: 'checkbox',
              defaultValue: false,
            },
            { name: 'warranty', type: 'text' },
            strings('body', 'The Protocol', 'textarea', 'One entry per paragraph.'),
            faqs('faqs', 'FAQs'),
          ],
        },
        {
          label: 'Media',
          fields: [
            image('image', 'Photo', 'Used on the service card and at the top of the service page.'),
            {
              name: 'legacyImageUrl',
              label: 'Legacy image URL',
              type: 'text',
              admin: {
                description:
                  'Image from the previous site. Used only when no photo is uploaded above.',
              },
            },
            strings('shortsUrls', 'YouTube Shorts'),
            { name: 'videoUrl', label: 'Featured video URL', type: 'text' },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'seoTitle',
              label: 'Meta title',
              type: 'text',
              admin: {
                description: 'Leave empty to use "<Title> in Ahmedabad & Kochi | AutoGlow".',
              },
            },
            {
              name: 'description',
              label: 'Meta description',
              type: 'textarea',
              required: true,
              admin: { description: 'Also used in the Service structured data.' },
            },
            { name: 'ogImageUrl', label: 'Social share image URL', type: 'text' },
          ],
        },
      ],
    },
  ],
}
