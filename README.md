# AutoGlow v2

autoglowcare.in on Next.js and Payload CMS, self-hosted. Studio Light design.

```
cms/      Payload CMS (content model and editors' UI at cms.autoglowcare.in), SQLite + local uploads
web/      Next.js site: reads published content from the CMS over localhost
studio/   Former Sanity Studio, kept until the move to Payload is signed off
```

## Run locally

```bash
cd cms && cp .env.example .env && npm install && npm run dev   # http://localhost:3004/admin
cd web && npm install && npm run dev                            # http://localhost:3000
```

The site reads the CMS at `CMS_API_URL` (default `http://127.0.0.1:3004/api`) and images from
`CMS_MEDIA_URL` (default `https://autoglowcare.in/uploads`, served by nginx from the CMS media folder).
`REVALIDATE_SECRET` must match the CMS so edits refresh pages instantly. Customers who leave an email get
a thank-you email from `CUSTOMER_EMAIL_FROM` (default `hello@autoglowcare.in`); its texts are in the CMS. Form submissions need
`GOOGLE_SHEETS_WEBHOOK_URL` and `RESEND_API_KEY` in `web/.env.local` (never commit them).

## Content

Everything visible on the site is edited in the CMS:

- **Pages**: Home, Services, About, Brands, Locations, Articles, Book Inspection, WhatsApp, Landing, Privacy, Brand Kit, each with its own SEO fields
- **Services**, **Articles**, **Studios**, **Car brands**
- **Site settings**: navigation, footer, calls to action, cookie banner, default SEO

Slugs form the URLs (`/services/<slug>`, `/articles/<slug>`). Changing one breaks existing links and rankings.

`cms/scripts/import-sanity.ts` copied every Sanity document and image word for word into the CMS
(December 2026). It refuses to run on a database that already has content.

## Content types

`web/src/cms/types.ts` holds the shapes the pages read; `web/src/cms/normalize.ts` turns the
CMS's output into them. Change both together with the fields in `cms/src`.

## Deploy

- **CMS**: `cd cms && npm ci && npm run build && npm start` (127.0.0.1:3004). Data lives in
  `/www/cms-data/autoglow/` (database and uploads); back it up.
- **Site**: `cd web && npm ci && npm run build && npm start`, with the CMS running (pages are
  generated from it at build time). Hosts other than autoglowcare.in send `noindex` and a
  blocking robots.txt automatically.

## URL parity

All 31 live pages, the 5 existing redirects (308), `robots.txt`, `sitemap.xml`, `llms.txt`,
`llms-full.txt`, `/brands/*.svg` and `/api/lead` are kept at their exact paths, with the same
titles, descriptions, canonicals, Open Graph, Twitter and JSON-LD.
