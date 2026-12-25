import type {Settings} from '@/lib/data'
import {Logo} from './Logo'
import {NewsletterForm} from './NewsletterForm'
import {ManageCookiesButton} from './CookieConsent'
import {SmartLink} from './ui'
import {AsciiWordmark} from './fx/AsciiWordmark'
import {InstagramIcon, Mail, YouTubeIcon} from './icons'

export function Footer({s, services}: {s: Settings; services: {title: string; slug: string}[]}) {
  return (
    <footer className="bg-paper">
      <div className="wrap pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-11 w-auto" />
            {s.newsletter && (
              <div className="mt-8 max-w-[380px]">
                <h2 className="text-[22px] font-medium">{s.newsletter.heading}</h2>
                <p className="mt-2 text-[18px] leading-relaxed text-body">{s.newsletter.body}</p>
                <NewsletterForm
                  placeholder={s.newsletter.placeholder ?? 'Email'}
                  button={s.newsletter.buttonLabel ?? ''}
                  note={s.newsletter.note ?? ''}
                  success={s.formMessages?.newsletterSuccess ?? ''}
                  error={s.formMessages?.genericError ?? ''}
                />
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {s.footerColumns?.map((col) => (
              <div key={col._key}>
                <h2 className="text-[15px] font-medium text-muted">{col.heading}</h2>
                <ul className="mt-5 space-y-3">
                  {col.links?.map((l) => (
                    <li key={l._key}>
                      <SmartLink
                        href={l.href ?? '/'}
                        data-scramble
                        className="inline-flex items-center gap-2.5 text-[15px] text-ink hover:underline hover:underline-offset-4"
                      >
                        {l.label}
                        <SocialIcon href={l.href ?? ''} />
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <nav aria-label="All services" className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-8 text-[15px] text-muted">
          {services.map((x) => (
            <SmartLink key={x.slug} href={`/services/${x.slug}`} className="hover:text-ink">
              {x.title}
            </SmartLink>
          ))}
        </nav>

        <div className="mt-14 flex flex-col gap-6 text-[15px] text-muted lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-3">
            <span>
              {s.copyright} {s.companyLine}
            </span>
            <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {s.legalLinks?.map((l) => (
                <SmartLink key={l._key} href={l.href ?? '/'} className="hover:text-ink">
                  {l.label}
                </SmartLink>
              ))}
              <ManageCookiesButton label={s.manageCookiesLabel ?? ''} />
            </nav>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {s.stickyBar?.label && (
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#1f9d55]" aria-hidden="true" />
                {s.stickyBar.label}
                {s.stickyBar.status && <span className="text-ink">{s.stickyBar.status}</span>}
              </span>
            )}
            {s.statusBadgeUrl && (
              <iframe
                src={s.statusBadgeUrl}
                width={250}
                height={30}
                title="System Status"
                loading="lazy"
                className="border-0"
                style={{colorScheme: 'normal'}}
              />
            )}
          </div>
        </div>
        {s.creditText && (
          <p className="mt-6 text-[15px] text-muted">
            {s.creditText}{' '}
            {s.creditLink?.href && (
              <SmartLink href={s.creditLink.href} className="text-ink underline underline-offset-4 hover:decoration-2">
                {s.creditLink.label}
              </SmartLink>
            )}
          </p>
        )}
      </div>
      <div className="wrap pb-[max(24px,env(safe-area-inset-bottom))]">
        <AsciiWordmark word={(s.siteName ?? 'AutoGlow').toUpperCase()} />
      </div>
    </footer>
  )
}

function SocialIcon({href}: {href: string}) {
  if (/instagram\.com/.test(href)) return <InstagramIcon size={15} className="order-first" />
  if (/youtube\.com|youtu\.be/.test(href)) return <YouTubeIcon size={16} className="order-first" />
  if (href.startsWith('mailto:')) return <Mail size={15} aria-hidden="true" className="order-first" />
  return null
}
