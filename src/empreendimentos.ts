import azzureFachada from './assets/azzure-fachada.jpg'
import azzureSala from './assets/azzure-sala.jpg'
import azzureEstar from './assets/azzure-estar.jpg'
import azzureVaranda from './assets/azzure-varanda.jpg'
import azzure98 from './assets/azzure-planta-98.jpg'
import azzure120 from './assets/azzure-planta-120.jpg'
import borealFachada from './assets/boreal-fachada.jpg'
import borealLojas from './assets/boreal-lojas.jpg'
import maximaPredio from './assets/maxima-predio.jpg'
import maximaFachada from './assets/maxima-fachada.jpg'
import maximaPiscina from './assets/maxima-piscina.jpg'
import maximaQuadra from './assets/maxima-quadra.jpg'
import maximaPlanta from './assets/maxima-planta.jpg'

export type Media =
  | { type: 'image'; src: string; label: string; alt: string; fit?: 'cover' | 'contain' | 'blur' }
  | { type: 'video'; src: string; poster: string; label: string; alt: string }

export type Empreendimento = {
  id: string
  name: string
  place: string
  summary: string
  ficha: { k: string; v: string }[]
  listTitle?: string
  list?: { a: string; b: string }[]
  chipsTitle?: string
  chips?: string[]
  /** Preço ilustrativo (a confirmar). */
  price?: { value: string; note: string }
  media: Media[]
  cta: string
  waMessage: string
}

export const AZZURE: Empreendimento = {
  id: 'azzure',
  name: 'Azzure Resort Life',
  place: 'Avenida Bussocaba, Osasco',
  summary:
    'Empreendimento em frente à Cidade de Deus (Bradesco), em Osasco. É um dos trabalhos reais da Seu AP Facilitado: a gente apresenta as plantas, leva você ao decorado e acompanha a compra.',
  ficha: [
    { k: 'Terreno', v: '+9.500 m²' },
    { k: 'Torres', v: '2 torres' },
    { k: 'Vagas', v: '1 ou 2 vagas' },
  ],
  listTitle: 'Plantas disponíveis',
  list: [
    { a: '63 m²', b: '2 dorms (1 suíte)' },
    { a: '72 m²', b: '2 suítes' },
    { a: '80 m²', b: '3 dorms (1 suíte)' },
    { a: '98 m²', b: '3 dorms + lavabo' },
    { a: '120 m²', b: '3 suítes' },
  ],
  price: { value: 'R$ 640.000', note: 'Unidades de 63 m²' },
  media: [
    { type: 'image', src: azzureFachada, label: 'Fachada', alt: 'Fachada das duas torres do Azzure Resort Life ao entardecer', fit: 'blur' },
    { type: 'video', src: '/videos/azzure-98.mp4', poster: '/videos/azzure-98.jpg', label: 'Vídeo 98 m²', alt: 'Vídeo do apartamento decorado Azzure de 98 metros quadrados' },
    { type: 'video', src: '/videos/azzure-120.mp4', poster: '/videos/azzure-120.jpg', label: 'Vídeo 120 m²', alt: 'Vídeo do apartamento decorado Azzure de 120 metros quadrados' },
    { type: 'image', src: azzureSala, label: 'Sala de jantar', alt: 'Sala de jantar integrada ao estar, com mesa posta e painel de madeira', fit: 'cover' },
    { type: 'image', src: azzureEstar, label: 'Sala e cozinha', alt: 'Sala de estar e jantar integrada à cozinha, com varanda ao fundo', fit: 'cover' },
    { type: 'image', src: azzureVaranda, label: 'Living e varanda', alt: 'Living amplo integrado à cozinha e à varanda gourmet', fit: 'cover' },
    { type: 'image', src: azzure98, label: 'Planta 98 m²', alt: 'Planta do apartamento decorado Azzure de 98 metros quadrados, com 2 suítes e 2 vagas', fit: 'contain' },
    { type: 'image', src: azzure120, label: 'Planta 120 m²', alt: 'Planta do apartamento decorado Azzure de 120 metros quadrados, com 3 suítes e 2 vagas', fit: 'contain' },
  ],
  cta: 'Quero saber mais do Azzure',
  waMessage: 'Olá! Tenho interesse no Azzure Resort Life (Av. Bussocaba, Osasco). Pode me passar as plantas e condições?',
}

export const MAXIMA: Empreendimento = {
  id: 'maxima',
  name: 'Máxima',
  place: 'Presidente Altino, Osasco',
  summary:
    'Apartamento de 59 m² com 2 suítes, em Presidente Altino, Osasco. Outro trabalho real da Seu AP Facilitado, com entrega prevista para junho de 2029.',
  ficha: [
    { k: 'Metragem', v: '59 m²' },
    { k: 'Suítes', v: '2 suítes' },
    { k: 'Vaga', v: '1 livre, coberta e demarcada' },
    { k: 'Entrega', v: 'Junho de 2029' },
  ],
  chipsTitle: 'Diferenciais da unidade',
  chips: [
    'Paredes convencionais',
    'Churrasqueira a carvão',
    'Depósito privativo',
    '4 pontos para ar-condicionado',
    'Janelas com persianas blackout',
  ],
  price: { value: 'R$ 520.000', note: 'Unidade de 59 m²' },
  media: [
    { type: 'image', src: maximaPredio, label: 'Torre', alt: 'Torre do empreendimento Máxima ao entardecer', fit: 'cover' },
    { type: 'video', src: '/videos/maxima.mp4', poster: '/videos/maxima.jpg', label: 'Vídeo', alt: 'Vídeo de apresentação da planta de 59 metros do Máxima' },
    { type: 'image', src: maximaFachada, label: 'Fachada', alt: 'Fachada e térreo do Máxima com paisagismo', fit: 'cover' },
    { type: 'image', src: maximaPiscina, label: 'Piscina', alt: 'Piscina com espreguiçadeiras e área de lazer', fit: 'cover' },
    { type: 'image', src: maximaQuadra, label: 'Quadra', alt: 'Quadra de areia com pergolado e área de descanso', fit: 'cover' },
    { type: 'image', src: maximaPlanta, label: 'Planta 59 m²', alt: 'Planta do apartamento decorado Máxima de 59 metros quadrados, com 2 suítes e 1 vaga', fit: 'contain' },
  ],
  cta: 'Quero saber mais do Máxima',
  waMessage: 'Olá! Tenho interesse no Máxima (Presidente Altino, Osasco), apartamento de 59 m². Pode me passar valores e condições?',
}

export const BOREAL: Empreendimento = {
  id: 'boreal',
  name: 'Boreal',
  place: 'Vila Osasco, Osasco',
  summary:
    'Apartamentos de 41 ou 72 m² em Vila Osasco, com lojas comerciais na Av. Visconde de Nova Granada. Mais um trabalho real da Seu AP Facilitado, com entrega prevista para outubro de 2028.',
  ficha: [
    { k: 'Metragem', v: '41 ou 72 m²' },
    { k: 'Plantas', v: '2 suítes ou 3 dormitórios' },
    { k: 'Vagas', v: '1 ou 2, livres, cobertas e demarcadas' },
    { k: 'Entrega', v: 'Outubro de 2028' },
  ],
  chipsTitle: 'Diferenciais da unidade',
  chips: [
    'Paredes convencionais',
    'Churrasqueira a carvão',
    'Depósito privativo no andar',
    '4 pontos para ar-condicionado',
    'Janelas com persianas blackout',
    'Fechadura com biometria',
  ],
  price: { value: 'R$ 389.000', note: 'Unidades de 41 m²' },
  media: [
    { type: 'image', src: borealFachada, label: 'Fachada', alt: 'Fachada da torre do Boreal ao entardecer', fit: 'cover' },
    { type: 'video', src: '/videos/boreal-1.mp4', poster: '/videos/boreal-1.jpg', label: 'Vídeo 72 m²', alt: 'Vídeo do apartamento decorado Boreal de 72 metros quadrados' },
    { type: 'video', src: '/videos/boreal-2.mp4', poster: '/videos/boreal-2.jpg', label: 'Vídeo 41 m²', alt: 'Vídeo do apartamento decorado Boreal de 41 metros quadrados' },
    { type: 'image', src: borealLojas, label: 'Lojas', alt: 'Lojas comerciais do Boreal na Av. Visconde de Nova Granada', fit: 'blur' },
  ],
  cta: 'Quero saber mais do Boreal',
  waMessage: 'Olá! Tenho interesse no Boreal (Vila Osasco, Osasco), apartamentos de 41 ou 72 m². Pode me passar valores e condições?',
}
