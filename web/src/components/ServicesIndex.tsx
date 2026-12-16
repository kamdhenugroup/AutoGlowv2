'use client'

import Image from 'next/image'
import Link from 'next/link'
import {useState} from 'react'
import {ArrowUpRight} from './icons'
import {cn} from './ui'

export type IndexService = {id: string; slug: string; title: string; oneLiner: string; src: string | null; alt: string}

/**
 * Our Discipline. Desktop: a numbered list of every service beside one large photo that follows
 * the row you point at or focus. Phones and tablets: a two-column grid of photo cards.
 * Every row is a plain link, so the whole index works without script.
 */
export function ServicesIndex({services}: {services: IndexService[]}) {
  const [active, setActive] = useState(0)
  return (
    <>
      {/* Desktop index */}
      <div className="hidden gap-16 lg:grid lg:grid-cols-12">
        <ol className="border-t border-line lg:col-span-7">
          {services.map((s, i) => {
            const on = i === active
            return (
              <li key={s.id} className="border-b border-line">
                <Link
                  href={`/services/${s.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[56px_1fr_auto] items-baseline gap-4 py-5 outline-offset-4"
                >
                  <span className={cn('text-[14px] tabular-nums transition-colors', on ? 'text-logo-red' : 'text-muted')}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span
                      className={cn(
                        'display block text-[clamp(26px,2.3vw,34px)] leading-[1.1] tracking-[-0.02em] transition-colors duration-300',
                        on ? 'text-ink' : 'text-ink/45 group-hover:text-ink',
                      )}
                    >
                      {s.title}
                    </span>
                    <span
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]',
                        on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <span className="overflow-hidden">
                        <span className="block max-w-[520px] pt-2 text-[16px] leading-relaxed text-body">{s.oneLiner}</span>
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={22}
                    aria-hidden="true"
                    className={cn('self-center transition-[opacity,transform] duration-300', on ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0')}
                  />
                </Link>
              </li>
            )
          })}
        </ol>
        <div className="lg:col-span-5">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-sm bg-mist">
            {services.map((s, i) =>
              s.src ? (
                <Image
                  key={s.id}
                  src={s.src}
                  alt={i === active ? s.alt : ''}
                  aria-hidden={i === active ? undefined : true}
                  fill
                  sizes="(min-width: 1296px) 520px, 40vw"
                  quality={85}
                  className={cn(
                    'object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)]',
                    i === active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0',
                  )}
                />
              ) : null,
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-6 pt-20">
              <p className="text-[13px] tracking-[0.14em] text-paper/80 uppercase">{String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</p>
              <p className="display mt-1 text-[28px] text-paper">{services[active]?.title}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets */}
      <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 lg:hidden">
        {services.map((s) => (
          <li key={s.id}>
            <Link href={`/services/${s.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-mist">
                {s.src && <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 33vw, 50vw" className="object-cover" />}
              </div>
              <h3 className="mt-3 text-[17px] leading-snug font-medium">{s.title}</h3>
              <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-body">{s.oneLiner}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
