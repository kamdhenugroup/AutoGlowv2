/**
 * Articles that were published under a placeholder address, and the address they have now. next.config
 * redirects the old ones. This keeps working whether or not the slug has been changed in the CMS too.
 */
export const RENAMED: Record<string, string> = {
  'first-post': 'automatic-car-wash-damage',
  'second-post': 'ppf-vs-ceramic-coating',
}

export const publicSlug = (slug: string) => RENAMED[slug] ?? slug
export const cmsSlugs = (slug: string) => [slug, ...Object.keys(RENAMED).filter((old) => RENAMED[old] === slug)]
