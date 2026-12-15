import path from 'path'
import { fileURLToPath } from 'url'
import type { CollectionConfig } from 'payload'
import { revalidateAll } from '../hooks/revalidate'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Images' },
  admin: { group: 'Library', defaultColumns: ['filename', 'alt', 'updatedAt'] },
  access: { read: () => true },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    {
      name: 'alt',
      label: 'Alternative text',
      type: 'text',
      admin: {
        description:
          'Used when this image sits inside an article. Pages set their own text next to each image.',
      },
    },
  ],
  upload: {
    // Kept outside the app folder so rebuilds and deploys never touch uploaded files.
    staticDir: process.env.MEDIA_DIR || path.resolve(dirname, '../../media'),
    mimeTypes: ['image/*'],
    focalPoint: true,
    crop: false,
  },
}
