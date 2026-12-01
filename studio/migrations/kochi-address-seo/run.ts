/**
 * Update the published Kochi studio address and locations-page SEO in Sanity.
 *
 *   npx tsx migrations/kochi-address-seo/run.ts --dry
 *   SANITY_API_WRITE_TOKEN=... npx tsx migrations/kochi-address-seo/run.ts
 */
import {createClient} from '@sanity/client'

const DRY = process.argv.includes('--dry')
const token = process.env.SANITY_API_WRITE_TOKEN
if (!token && !DRY) {
  console.error('SANITY_API_WRITE_TOKEN is not set.')
  process.exit(1)
}

const client = createClient({
  projectId: '6qzta0cg',
  dataset: 'production',
  apiVersion: '2026-10-23',
  token,
  useCdn: false,
})

const ADDRESS = 'NH Bypass, Kamadhenu Cars, 49/270, Thykoodam, Vyttila, Kochi, Ernakulam, Keralam 682019'
const SHORT_ADDRESS = 'Kamadhenu Cars, Thykoodam, Vyttila'
const SEO_TITLE = 'AutoGlow Kochi | Car Detailing, PPF & Ceramic Coating'
const SEO_DESCRIPTION =
  'Find AutoGlow Kochi at Kamadhenu Cars, NH Bypass, Vyttila. Explore PPF, ceramic coating, window tint and car detailing. Call or WhatsApp +91 90727 38000.'

async function main() {
  const location = await client.fetch<{_id: string; address?: string; shortAddress?: string} | null>(
    `*[_type == "location" && city == "Kochi" && !(_id in path("drafts.**"))][0]{_id, address, shortAddress}`,
  )
  if (!location) throw new Error('Published Kochi studio record was not found.')

  const page = await client.getDocument<{_id: string; seo?: Record<string, unknown>}>('locationsPage')
  if (!page) throw new Error('Published locations page record was not found.')

  if (DRY) {
    console.log('Kochi studio:', {...location, address: ADDRESS, shortAddress: SHORT_ADDRESS})
    console.log('Locations page SEO:', {...page.seo, title: SEO_TITLE, description: SEO_DESCRIPTION, canonical: true})
    return
  }

  await client.patch(location._id).set({address: ADDRESS, shortAddress: SHORT_ADDRESS}).commit()
  await client
    .patch(page._id)
    .set({
      seo: {
        ...page.seo,
        _type: 'seo',
        title: SEO_TITLE,
        description: SEO_DESCRIPTION,
        canonical: true,
      },
    })
    .commit()

  console.log('Updated the Kochi studio address and locations-page SEO.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
