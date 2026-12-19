import type { CollectionConfig } from 'payload'
import { orderRank, slug } from '../fields/shared'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'

export const Brands: CollectionConfig = {
  slug: 'brands',
  labels: { singular: 'Car brand', plural: 'Car brands' },
  defaultSort: 'orderRank',
  admin: { useAsTitle: 'name', group: 'Content', defaultColumns: ['name', 'orderRank'] },
  access: { read: () => true },
  hooks: { afterChange: [revalidateDoc('brand')], afterDelete: [revalidateDelete('brand')] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { ...slug('the brand list'), admin: { position: 'sidebar' } },
    orderRank,
    {
      name: 'icon',
      label: 'Icon key',
      type: 'text',
      admin: { description: 'Simple Icons key, for example "mercedes".' },
    },
    {
      name: 'logo',
      label: 'Logo (optional)',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Overrides the icon when set.' },
    },
  ],
}
