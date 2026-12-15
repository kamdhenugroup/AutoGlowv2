# AutoGlow CMS

Payload CMS for autoglowcare.in. Editors sign in at https://cms.autoglowcare.in.

- **Content**: Services, Articles, Studios, Car brands
- **Pages**: Home, Services, About, Brands, Locations, Articles, Book Inspection, WhatsApp, Landing, Privacy, Terms, Brand Kit, each with its own SEO fields
- **Settings**: navigation, footer, calls to action, cookie banner, default SEO
- **Images**: uploaded once, then picked wherever they are used

Every save refreshes the affected pages on the site within seconds (`src/hooks/revalidate.ts`
posts the changed content's cache tags to the site's `/api/revalidate`).

## Run locally

```bash
cp .env.example .env   # set DATABASE_URL=file:./cms.db, PAYLOAD_SECRET, CMS_URL=http://localhost:3004
npm install
npm run dev            # http://localhost:3004/admin
```

## Server

- App: `npm ci && npm run build && npm start` (listens on 127.0.0.1:3004 only; nginx serves cms.autoglowcare.in)
- Data: SQLite database and uploads in `/www/cms-data/autoglow/` (outside the app, so deploys never touch them).
  Back this folder up.
- Schema changes: edit the collection or global, run `npm run payload migrate:create <name>`, commit the migration.
  The server applies pending migrations on start.

## Moving from Sanity

`scripts/import-sanity.ts` copied every Sanity document and image word for word (December 2026).
It refuses to run on a database that already has content.
