import type {Metadata} from 'next'
import {getPrivacyPage} from '@/cms/queries'
import {pageMetadata} from '@/lib/seo'
import {Crumbs} from '@/components/Crumbs'
import {RichText} from '@/components/RichText'
import {TextLink} from '@/components/ui'

const getPage = () => getPrivacyPage()

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getPage())?.seo, '/privacy')
}

export default async function PrivacyPage() {
  const p = await getPage()
  return (
    <section className="wrap py-[clamp(56px,8vw,112px)]">
      <Crumbs items={[{name: 'Privacy Policy', path: '/privacy'}]} />
      <div className="mx-auto max-w-[760px]">
        <h1 className="display text-[clamp(36px,4.8vw,68px)]">{p?.heading}</h1>
        <div className="mt-12">
          <RichText value={(p?.body ?? []) as Parameters<typeof RichText>[0]['value']} variant="legal" />
        </div>
        {p?.backLink?.href && (
          <TextLink href={p.backLink.href} className="mt-14 inline-block">
            {p.backLink.label}
          </TextLink>
        )}
      </div>
    </section>
  )
}
