import {ArrowRight, Check} from './icons'
import {DENTING, packagesFor} from '@/lib/packages'
import {Button} from './ui'

/**
 * Packages and starting prices for one service, linking to the package landing pages at /packages.
 * Denting and painting shows its price list instead. Nothing renders for a service with neither.
 */
export function ServicePackages({serviceSlug, serviceTitle}: {serviceSlug: string; serviceTitle: string}) {
  const list = packagesFor(serviceSlug)
  const denting = serviceSlug === 'denting-and-painting'
  if (!list.length && !denting) return null
  return (
    <section className="bg-mist py-[clamp(72px,10vw,144px)]" aria-labelledby="service-packages-heading">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium tracking-[0.14em] text-muted uppercase">Packages and prices</p>
            <h2 id="service-packages-heading" className="display mt-3 text-[clamp(32px,3.8vw,52px)]">
              {denting ? 'Clear prices, panel by panel.' : `${serviceTitle}, with a clear price.`}
            </h2>
          </div>
          <p className="max-w-[460px] text-[18px] leading-relaxed text-body lg:col-span-5">
            Every price is a starting price. We confirm the exact figure for your car at the free inspection, before any work.
          </p>
        </div>

        {denting ? (
          <div className="mt-12 grid gap-10 rounded-sm bg-paper p-[clamp(24px,4vw,48px)] lg:grid-cols-12 lg:items-center">
            <ul className="border-t border-line lg:col-span-7">
              {DENTING.map(([name, price]) => (
                <li key={name} className="flex items-baseline justify-between gap-6 border-b border-line py-5 text-[17px]">
                  <span className="text-body">{name}</span>
                  <b className="display text-[24px] font-normal whitespace-nowrap">
                    {price}
                    <span className="align-super text-[13px] text-muted">*</span>
                  </b>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-5">
              <p className="text-[18px] leading-relaxed text-body">
                Send us a photo of the dent and we&apos;ll tell you which fix it needs.
              </p>
              <div className="mt-6">
                <Button href="/whatsapp">Send a photo on WhatsApp</Button>
              </div>
            </div>
          </div>
        ) : (
          <ul className={`mt-12 grid gap-3 ${list.length > 2 ? 'lg:grid-cols-3' : list.length === 2 ? 'md:grid-cols-2' : 'max-w-[560px]'}`}>
            {list.map((p) => (
              <li key={p.slug} className="flex flex-col rounded-sm bg-paper p-7 xl:p-8">
                <p className="text-[13px] font-medium tracking-[0.14em] text-muted uppercase">AutoGlow {p.level}</p>
                <h3 className="display mt-3 text-[26px] leading-[1.12]">{p.name}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-body">{p.benefit}</p>
                <ul className="mt-5 grid gap-2">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15px] text-body">
                      <Check size={16} aria-hidden="true" className="mt-1 shrink-0 text-ink" />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <div className="flex items-end justify-between gap-4 border-t border-line pt-5">
                    <p>
                      <span className="block text-[13px] text-muted">Starting from</span>
                      <span className="display text-[32px] leading-tight tracking-[-0.03em]">
                        {p.price}
                        <span className="align-super text-[14px] text-muted">*</span>
                      </span>
                    </p>
                    {p.warranty && (
                      <p className="pb-1.5 text-right text-[14px] text-muted">
                        Warranty: <span className="text-ink">{p.warranty}</span>
                      </p>
                    )}
                  </div>
                  <a
                    href={`/packages/${p.slug}`}
                    className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-ink text-[15px] font-medium text-paper transition-colors hover:bg-[#0b2550]"
                  >
                    See package and free valuation <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-[13px] text-muted">
          *Starting prices. Your final price depends on your car and the option you choose.{' '}
          <a href="/packages/" className="text-ink underline underline-offset-4">
            See all packages
          </a>
        </p>
      </div>
    </section>
  )
}
