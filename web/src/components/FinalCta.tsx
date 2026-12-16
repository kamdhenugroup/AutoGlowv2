import {getSettings} from '@/lib/data'
import {Button, SmartLink} from './ui'

/**
 * The one closing band every page ends with: book or message the studio, call, or ask an AI
 * assistant about AutoGlow. (These used to be three separate sections.)
 */
export async function FinalCta() {
  const {finalCta: c, contactPrompt, askAi} = await getSettings()
  if (!c?.heading) return null
  const used = new Set([c.primary?.href, c.secondary?.href].filter(Boolean))
  const extra = (contactPrompt?.links ?? []).filter((l) => l.href && !used.has(l.href))
  return (
    <section className="bg-ink text-paper" aria-labelledby="final-cta-heading">
      <div className="wrap grid gap-14 py-[clamp(80px,10vw,144px)] lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-7">
          <h2 id="final-cta-heading" className="display text-[clamp(36px,4.8vw,68px)]">
            {c.heading}
          </h2>
          <p className="mt-6 max-w-[520px] text-[18px] leading-relaxed text-[#c9d0db]">{c.body}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {c.primary?.href && (
              <Button href={c.primary.href} variant="onImage">
                {c.primary.label}
              </Button>
            )}
            {c.secondary?.href && (
              <Button href={c.secondary.href} variant="onImageGhost">
                {c.secondary.label}
              </Button>
            )}
            {extra.map((l) => (
              <Button key={l._key} href={l.href!} variant="onImageGhost">
                {l.label}
              </Button>
            ))}
          </div>
        </div>
        {askAi?.heading && (
          <div className="border-t border-white/15 pt-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <h3 className="text-[22px] font-medium">{askAi.heading}</h3>
            <p className="mt-3 max-w-[440px] text-[16px] leading-relaxed text-[#c9d0db]">{askAi.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {askAi.providers?.map((p) => (
                <li key={p._key}>
                  <SmartLink
                    href={`${p.urlPrefix}${encodeURIComponent(askAi.prompt ?? '')}`}
                    className="inline-flex h-10 items-center rounded-sm border border-white/25 px-4 text-[14px] text-paper transition-colors hover:bg-white/10"
                  >
                    {p.name}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
