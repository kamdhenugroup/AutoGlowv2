import {ArrowRight} from './icons'
import {LEVELS as LEVEL_INFO, PACKAGES, fromPrice} from '@/lib/packages'

/** Home-page summary of the AutoGlow packages at /packages (plain links: those pages are not app routes). */
const LEVELS = LEVEL_INFO.map((l) => ({
  ...l,
  from: fromPrice(l.name),
  items: PACKAGES.filter((p) => p.level === l.name).map((p) => [p.slug, p.name] as const),
}))

export function PackagesBand() {
  return (
    <section className="bg-mist py-[clamp(72px,10vw,144px)]" aria-labelledby="packages-heading">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium tracking-[0.14em] text-muted uppercase">Packages</p>
            <h2 id="packages-heading" className="display mt-3 text-[clamp(36px,4.8vw,68px)]">
              Clear prices. Five levels.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[460px] text-[18px] leading-relaxed text-body">
              From a quick shine to full paint protection film, with a free inspection and consultation before any work.
            </p>
            <a href="/packages/" className="link-underline mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-ink">
              See all packages <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <ol className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto [margin-inline:calc(-1*clamp(20px,5.5vw,80px))] [padding-inline:clamp(20px,5.5vw,80px)] [scroll-padding-inline:clamp(20px,5.5vw,80px)] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:mt-14 lg:grid-cols-5">
          {LEVELS.map((l, i) => (
            <li
              key={l.key}
              className="flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col rounded-sm bg-paper p-6 sm:w-auto sm:max-w-none xl:p-7"
            >
              <p className="text-[13px] tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="display mt-4 text-[28px] leading-none">{l.name}</h3>
              <p className="mt-2 min-h-[2.6em] text-[15px] leading-snug text-muted">{l.blurb}</p>
              <p className="mt-6 text-[13px] text-muted">Starting from</p>
              <p className="display text-[30px] leading-tight tracking-[-0.03em]">
                {l.from}
                <span className="align-super text-[14px] text-muted">*</span>
              </p>
              <ul className="mt-5 grid gap-2 border-t border-line pt-5">
                {l.items.map(([slug, name]) => (
                  <li key={slug}>
                    <a
                      href={`/packages/${slug}`}
                      className="text-[15px] leading-snug text-ink decoration-1 underline-offset-4 hover:underline"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={`/packages/#${l.key}`}
                className="mt-auto inline-flex items-center gap-2 pt-6 text-[14px] font-medium text-ink decoration-1 underline-offset-6 hover:underline"
              >
                Compare {l.name} <ArrowRight size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[13px] text-muted">
          *Starting prices. Your final price depends on your car and the warranty option, confirmed at the free inspection.
        </p>
      </div>
    </section>
  )
}
