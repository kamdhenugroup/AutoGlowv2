import type {Metadata} from 'next'
import {getLocationsPage} from '@/cms/queries'
import {getLocations, getSettings} from '@/lib/data'
import {SITE_URL, jsonLd, pageMetadata} from '@/lib/seo'
import {Clock, Globe, MapPin, Navigation, Phone, WhatsAppIcon} from '@/components/icons'
import {MapEmbed} from '@/components/MapEmbed'
import {buttonClass} from '@/components/ui'
import {whatsappUrl} from '@/lib/whatsapp'
import {Crumbs} from '@/components/Crumbs'
import {RelatedLinks} from '@/components/RelatedLinks'

const getPage = () => getLocationsPage()

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getPage())?.seo, '/locations')
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default async function LocationsPage() {
  const [p, locations, s] = await Promise.all([getPage(), getLocations(), getSettings()])
  const locationsWithWhatsApp = locations.map((l) => ({
    ...l,
    whatsappHref: l.whatsapp ? whatsappUrl(l.whatsapp) : null,
  }))
  const ld = locationsWithWhatsApp.map((l) => ({
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: l.title,
    address: {
      '@type': 'PostalAddress',
      addressLocality: l.city,
      ...(l.city === 'Kochi' ? {addressRegion: 'Kerala', postalCode: '682019'} : {}),
      addressCountry: l.country === 'India' ? 'IN' : l.country === 'UAE' ? 'AE' : l.country,
      streetAddress: l.address,
    },
    ...(l.phone ? {telephone: `+91${l.phone}`} : {}),
    url: l.website ?? `${SITE_URL}/locations`,
    hasMap: l.mapUrl,
    ...(l.phone
      ? {
          openingHoursSpecification: [
            {'@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: s.businessHoursOpens, closes: s.businessHoursCloses},
          ],
        }
      : {}),
  }))

  return (
    <>
      <Crumbs items={[{name: 'Locations', path: '/locations'}]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <section className="wrap pt-[clamp(56px,8vw,112px)] pb-[clamp(48px,6vw,80px)]">
        <h1 className="display text-[clamp(46px,7.6vw,112px)]">{p?.heading}</h1>
        <p className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-body">{p?.intro}</p>
      </section>

      <section className="wrap pb-[clamp(72px,10vw,144px)]">
        <ul className="space-y-3">
          {locationsWithWhatsApp.map((l) => (
            <li key={l._id} className="grid gap-8 rounded-sm bg-mist p-[clamp(24px,3.4vw,48px)] lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h2 className="display text-[clamp(24px,2.6vw,34px)]">{l.title}</h2>
                <p className="mt-2 text-[15px] text-muted">
                  {l.city}, {l.country}
                </p>
                <dl className="mt-8 grid gap-6 text-[18px] sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <dt className="flex items-center gap-2 text-[15px] text-muted">
                      <MapPin size={15} aria-hidden="true" />
                      {p?.addressLabel}
                    </dt>
                    <dd className="mt-1 leading-relaxed">{l.address}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-[15px] text-muted">
                      <Clock size={15} aria-hidden="true" />
                      {p?.hoursLabel}
                    </dt>
                    <dd className="mt-1">{l.hours}</dd>
                  </div>
                  {l.phone && (
                    <div>
                      <dt className="flex items-center gap-2 text-[15px] text-muted">
                        <Phone size={15} aria-hidden="true" />
                        {p?.contactLabel}
                      </dt>
                      <dd className="mt-1">
                        <a href={`tel:+91${l.phone}`} className="link-underline">
                          {l.phone}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
                <div className="btn-row mt-8">
                  {l.whatsappHref && (
                    <a
                      href={l.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClass('primary', 'h-11 px-5')}
                    >
                      <WhatsAppIcon size={16} />
                      {p?.whatsappLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  {l.website && (
                    <a
                      href={l.website}
                      target="_blank"
                      rel="noopener"
                      className={buttonClass(l.whatsappHref ? 'quiet' : 'primary', 'h-11 px-5')}
                    >
                      <Globe size={16} aria-hidden="true" />
                      {new URL(l.website).hostname.replace(/^www\./, '')}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  {l.mapUrl && (
                    <a href={l.mapUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('quiet', 'h-11 px-5')}>
                      <Navigation size={16} aria-hidden="true" />
                      {p?.directionsLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
              <div className="max-md:hidden lg:col-span-7">{l.embedUrl && <MapEmbed src={l.embedUrl} title={l.title ?? ''} />}</div>
            </li>
          ))}
        </ul>
      </section>
      <RelatedLinks
        heading="Before you visit"
        intro="The Ahmedabad and Kochi studios are open every day, 10:00 to 19:00. Book ahead so a specialist is free to inspect your car and go through the options with you."
        links={[
          {title: 'Book an inspection', href: '/book-inspection', text: 'Pick a studio, a service and a date.'},
          {title: 'All services', href: '/services', text: 'What each service does, and which one your car needs.'},
          {title: 'Packages and starting prices', href: '/packages/', text: 'Ten packages at the Ahmedabad studio.'},
        ]}
      />
    </>
  )
}
