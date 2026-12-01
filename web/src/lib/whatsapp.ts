/** Build a WhatsApp click-to-chat URL from the phone formats used in Sanity. */
export function whatsappUrl(rawPhone: string, message?: string): string | null {
  const digits = rawPhone.replace(/\D/g, '')
  if (!digits) return null

  // Studio records usually contain a 10-digit Indian number without its country code.
  const internationalNumber = digits.length === 10 ? `91${digits}` : digits
  if (!/^\d{11,15}$/.test(internationalNumber)) return null

  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${internationalNumber}${query}`
}
