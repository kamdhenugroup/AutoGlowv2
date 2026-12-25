import type {Metadata, Viewport} from 'next'
import {Mona_Sans} from 'next/font/google'
import {Toaster} from 'sonner'
import {getLocations, getServices, getSettings} from '@/lib/data'
import {jsonLd, social} from '@/lib/seo'
import {Header} from '@/components/Header'
import {Footer} from '@/components/Footer'
import {CookieConsent} from '@/components/CookieConsent'
import {Analytics} from '@/components/Analytics'
import {MobileActions} from '@/components/MobileActions'
import {Reveal} from '@/components/Reveal'
import {UiFx} from '@/components/fx/UiFx'
import {ScrollFx} from '@/components/fx/ScrollFx'
import './globals.css'

const mona = Mona_Sans({subsets: ['latin'], variable: '--font-mona', display: 'swap'})

export const viewport: Viewport = {width: 'device-width', initialScale: 1}

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  const title = s.defaultTitle ?? undefined
  const description = s.defaultDescription ?? undefined
  return {
    metadataBase: new URL(s.siteUrl ?? 'https://autoglowcare.in'),
    title,
    description,
    ...(await social({path: '/', title, description})),
    // Tab and home-screen icons come from app/favicon.ico, app/icon.svg and app/apple-icon.png:
    // the steering-wheel mark from the logo, drawn as a vector so it stays sharp at every size.
  }
}

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const [s, locations, services] = await Promise.all([getSettings(), getLocations(), getServices()])
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://autoglowcare.in/#organization',
    name: s.siteName,
    url: s.siteUrl,
    logo: s.logoUrl,
    sameAs: s.sameAs,
    parentOrganization: {'@type': 'Organization', name: s.parentOrganization},
  }
  const phones = locations.filter((l) => l.phone).map((l) => ({city: l.city ?? '', phone: l.phone!}))

  return (
    <html lang="en" className={mona.variable}>
      <body className="min-h-dvh">
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organization)} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-paper focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Header nav={s.mainNav ?? []} cta={s.headerCta} />
        <main id="main">{children}</main>
        <Footer s={s} services={services.map((x) => ({title: x.title ?? '', slug: x.slug ?? ''}))} />
        <MobileActions phones={phones} callLabel={s.stickyBar?.callLabel ?? ''} whatsappLabel={s.stickyBar?.whatsappLabel ?? ''} />
        <CookieConsent c={s.cookieConsent} />
        <Reveal />
        <UiFx />
        <ScrollFx />
        <Toaster position="bottom-right" theme="light" />
      </body>
    </html>
  )
}
