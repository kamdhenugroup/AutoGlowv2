import {ArrowRight} from './icons'
import {SiteLink} from './ui'

export type RelatedLink = {title: string; href: string; text?: string | null}

/** Closing block that points to the pages a visitor is likely to need next. */
export function RelatedLinks({heading, intro, links}: {heading: string; intro?: string; links: RelatedLink[]}) {
  if (!links.length) return null
  return (
    <section className="wrap pb-[clamp(72px,10vw,144px)]">
      <h2 className="display text-[clamp(24px,2.6vw,34px)]">{heading}</h2>
      {intro && <p className="mt-4 max-w-[760px] text-[18px] leading-[1.7] text-body">{intro}</p>}
      <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href}>
            <SiteLink href={l.href} className="group flex h-full flex-col rounded-sm bg-mist p-7 transition-colors hover:bg-[#e4e7eb]">
              <span className="text-[20px] leading-snug font-medium">{l.title}</span>
              {l.text && <span className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-body">{l.text}</span>}
              <ArrowRight size={18} aria-hidden="true" className="mt-6 transition-transform group-hover:translate-x-0.5" />
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
