export const PHONE_DISPLAY = '(11) 97873-6608'
export const PHONE_WA = '5511978736608'
export const INSTAGRAM = 'https://www.instagram.com/seuap_facilitado/'
export const INSTAGRAM_HANDLE = '@seuap_facilitado'
export const CRECI = 'CRECI 052457-J'
export const REGIOES = 'Osasco • Barueri • Alphaville'

export const VIDEOS = [
  {
    src: '/videos/historia.mp4',
    poster: '/videos/historia.jpg',
    title: 'Nossa história',
    text: 'Conheça quem está por trás da Seu AP Facilitado.',
  },
  {
    src: '/videos/porque-contratar.mp4',
    poster: '/videos/porque-contratar.jpg',
    title: 'Por que contratar a Seu AP',
    text: 'O que muda quando você compra com consultoria do início ao fim.',
  },
  {
    src: '/videos/jornada-do-cliente.mp4',
    poster: '/videos/jornada-do-cliente.jpg',
    title: 'Jornada do cliente',
    text: 'Como é o caminho do cliente, da primeira conversa até a chave.',
  },
]
export const ADDRESS = 'R. Sensitiva, 53 - Jardim das Flores, Osasco - SP, 06120-320'
export const MAPS_EMBED =
  'https://www.google.com/maps?q=R.+Sensitiva,+53+-+Jardim+das+Flores,+Osasco+-+SP,+06120-320&output=embed'
export const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=R.+Sensitiva,+53+-+Jardim+das+Flores,+Osasco+-+SP'

export const waLink = (text = 'Olá! Vim pelo site e quero ajuda para encontrar o meu AP.') =>
  `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`

export const NAV = [
  { label: 'A imobiliária', href: '#imobiliaria' },
  { label: 'Apartamentos', href: '#apartamentos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
]
