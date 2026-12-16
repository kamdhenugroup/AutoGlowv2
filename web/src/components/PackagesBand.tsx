import {ArrowRight} from './icons'

/**
 * Home-page summary of the AutoGlow packages, which live at /packages (a separate set of landing
 * pages served by the web server, so these are plain links, not app routes).
 * Keep the prices in step with the package pages.
 */
const LEVELS = [
  {
    key: 'essential',
    name: 'Essential',
    blurb: 'Everyday care and detailing',
    from: '₹4,999',
    items: [
      ['insta-shine', 'Insta Shine Car Care'],
      ['complete-detailing', 'Complete Detailing & Paint Protection'],
    ],
  },
  {
    key: 'plus',
    name: 'Plus',
    blurb: 'Enhanced surface protection',
    from: '₹12,999',
    items: [
      ['ceramic-coating', 'Ceramic Coating'],
      ['window-tinting', 'Premium Window Tinting'],
      ['graphene-coating', 'Graphene Paint Protection'],
    ],
  },
  {
    key: 'premium',
    name: 'Premium',
    blurb: 'Premium care and styling',
    from: '₹34,999',
    items: [
      ['luxury-express-service', 'Luxury Car Express Service'],
      ['vinyl-wrap', 'Vinyl Wrap Styling'],
    ],
  },
  {
    key: 'elite',
    name: 'Elite',
    blurb: 'Advanced paint protection film',
    from: '₹74,999',
    items: [
      ['ppf', 'Paint Protection Film'],
      ['colour-ppf', 'Colour PPF Protection'],
    ],
  },
  {
    key: 'supreme',
    name: 'Supreme',
    blurb: 'Our flagship SUV experience',
    from: '₹1,24,999',
    items: [['supreme', 'Flagship SUV PPF Experience']],
  },
] as const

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
            <li key={l.key} className="flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col rounded-sm bg-paper p-6 sm:w-auto sm:max-w-none xl:p-7">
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
                    <a href={`/packages/${slug}`} className="text-[15px] leading-snug text-ink decoration-1 underline-offset-4 hover:underline">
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
