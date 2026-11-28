export const PHONE_DISPLAY = '(11) 97873-6608'
export const PHONE_WA = '5511978736608'
export const INSTAGRAM = 'https://www.instagram.com/seu_ap_facilitado'
export const ADDRESS = 'R. Sensitiva, 53 - Jardim das Flores, Osasco - SP, 06120-320'
export const MAPS_EMBED =
  'https://www.google.com/maps?q=R.+Sensitiva,+53+-+Jardim+das+Flores,+Osasco+-+SP,+06120-320&output=embed'
export const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=R.+Sensitiva,+53+-+Jardim+das+Flores,+Osasco+-+SP'

export const waLink = (text = 'Olá! Vim pelo site e quero ajuda para encontrar o meu AP.') =>
  `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`

export const NAV = [
  { label: 'A imobiliária', href: '#imobiliaria' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
]
