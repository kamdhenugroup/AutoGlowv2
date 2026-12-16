/**
 * Sends a conversion event to Tag Manager through the gtag queue set up in Analytics.tsx.
 * Tag Manager handles gtag events like its own: GA4 records the event, and the Meta tag
 * maps the GA4 names (generate_lead to Lead, sign_up to CompleteRegistration).
 * If Tag Manager hasn't loaded yet, the event waits in the dataLayer until it does.
 */
export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as {gtag?: (...args: unknown[]) => void; dataLayer?: unknown[]}
  try {
    if (typeof w.gtag === 'function') w.gtag('event', name, params)
    else (w.dataLayer = w.dataLayer || []).push({event: name, ...params})
  } catch {
    // tracking must never block the form
  }
}
