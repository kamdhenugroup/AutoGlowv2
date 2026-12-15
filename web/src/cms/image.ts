import type {CmsImage} from './normalize'

type MaybeImage = CmsImage | {asset?: {url?: string} | null} | null | undefined

/**
 * Uploaded CMS image if there is one, otherwise the legacy URL carried over from the old site.
 * Returns the original file; next/image resizes it to the size each layout needs, so the
 * width callers pass (kept from the Sanity version) is not used.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function imageSrc(image: MaybeImage, legacyUrl?: string | null, _width?: number): string | null {
  return image?.asset?.url || legacyUrl || null
}

/** The uploaded file exactly as stored. Used for SVG logos, which must not be rasterised. */
export function originalUrl(image: MaybeImage): string | null {
  return image?.asset?.url || null
}
