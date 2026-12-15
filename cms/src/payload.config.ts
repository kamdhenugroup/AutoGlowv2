import { sqliteAdapter } from '@payloadcms/db-sqlite'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Articles } from './collections/Articles'
import { Brands } from './collections/Brands'
import { Locations } from './collections/Locations'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Users } from './collections/Users'
import { richTextEditor } from './fields/richText'
import { pageGlobals } from './globals/pages'
import { siteSettings } from './globals/siteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.CMS_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' | AutoGlow CMS' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Services, Articles, Locations, Brands, Media, Users],
  globals: [siteSettings, ...pageGlobals],
  editor: richTextEditor,
  secret: process.env.PAYLOAD_SECRET || '',
  // The admin and the site run on different hosts; only these may call the API with cookies.
  cors: [process.env.CMS_URL, process.env.SITE_URL].filter(Boolean) as string[],
  csrf: [process.env.CMS_URL].filter(Boolean) as string[],
  graphQL: { disable: true },
  telemetry: false,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || 'file:./cms.db' },
    // Schema changes go through migrations in production, never automatic pushes.
    push: process.env.NODE_ENV !== 'production',
    // Applied automatically when the production server starts.
    prodMigrations: migrations,
  }),
  sharp,
})
