/** Site-wide constants. Change contact details here and nowhere else. */

/** WhatsApp number in international format, digits only (+91 77519 37581). */
export const WHATSAPP_NUMBER = '917751937581'

export const WHATSAPP_MESSAGE =
  'Hi Amit, I’d like to discuss my learning goals for live one-on-one DSA coaching. I am a (student / working professional / parent). Current level: … Goal: …'

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const LINKEDIN_URL = 'https://www.linkedin.com/in/amitkm77'

export const NAV_LINKS = [
  { href: '#who', label: 'Who it’s for' },
  { href: '#intuition', label: 'See the intuition' },
  { href: '#coaching', label: 'Coaching' },
] as const

/** Contact shown in the legal pages. */
export const WHATSAPP_DISPLAY = '+91 77519 37581'
