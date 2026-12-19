import type { CollectionConfig } from 'payload'
import { orderRank } from '../fields/shared'
import { revalidateDelete, revalidateDoc } from '../hooks/revalidate'

export const Locations: CollectionConfig = {
  slug: 'locations',
  labels: { singular: 'Studio', plural: 'Studios' },
  defaultSort: 'orderRank',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'city', 'country', 'orderRank'],
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateDoc('location')], afterDelete: [revalidateDelete('location')] },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'For example "AutoGlow Ahmedabad".' },
    },
    { name: 'city', type: 'text', required: true },
    { name: 'country', type: 'text', required: true },
    orderRank,
    { name: 'address', type: 'textarea', required: true },
    {
      name: 'shortAddress',
      label: 'Short address',
      type: 'text',
      admin: { description: 'Used in the studio list on the booking page.' },
    },
    { name: 'hours', type: 'text' },
    { name: 'phone', type: 'text', admin: { description: 'Digits only, without country code.' } },
    {
      name: 'whatsapp',
      label: 'WhatsApp number',
      type: 'text',
      admin: { description: 'Digits only, without country code.' },
    },
    {
      name: 'website',
      type: 'text',
      admin: {
        description:
          'A separate website for this studio, if it has one (for example https://autoglow.ae for the UAE).',
      },
    },
    { name: 'mapUrl', label: 'Google Maps link', type: 'text' },
    { name: 'embedUrl', label: 'Google Maps embed URL', type: 'text' },
  ],
}
