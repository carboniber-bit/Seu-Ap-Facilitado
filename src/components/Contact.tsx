import ScrollFloat from './ScrollFloat'
import { useState } from 'react'
import { ADDRESS, INSTAGRAM, INSTAGRAM_HANDLE, MAPS_EMBED, MAPS_LINK, PHONE_DISPLAY, waLink } from '../lib'
import { Clock, Instagram, Phone, Pin, Whatsapp } from './Icons'
import { Section, Tag } from './ui'

const field =
  'mt-2 w-full rounded-xl border border-line bg-black px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-gold focus:outline-none'

export default function Contact() {
  const [nome, setNome] = useState('')
  const [interesse, setInteresse] = useState('Comprar apartamento na planta')
  const [msg, setMsg] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Olá! Meu nome é ${nome.trim() || 'visitante do site'}. Quero ajuda para: ${interesse.toLowerCase()}.${
      msg.trim() ? ` ${msg.trim()}` : ''
    }`
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <Section id="contato">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <Tag>Contato</Tag>
        <ScrollFloat effect="blur" splitBy="words" containerClassName="mt-5 max-w-3xl text-[clamp(2.2rem,5.5vw,4.4rem)] font-semibold leading-[1.05] tracking-tight">
          <span className="text-gold">Vamos achar o seu AP?</span> Conte o que você procura.
        </ScrollFloat>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <form onSubmit={submit} className="rounded-3xl border border-dashed border-line bg-surface p-7 md:p-9 lg:col-span-5">
            <h3 className="text-xl font-semibold">Receba atendimento pelo WhatsApp</h3>
            <p className="mt-2 text-sm text-white/65">
              Preencha e abrimos a conversa já com a sua mensagem pronta.
            </p>
            <div className="mt-7">
              <label htmlFor="nome" className="text-sm font-medium">Seu nome</label>
              <input id="nome" className={field} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar?" autoComplete="name" />
            </div>
            <div className="mt-5">
              <label htmlFor="interesse" className="text-sm font-medium">Como podemos ajudar</label>
              <select id="interesse" className={field} value={interesse} onChange={(e) => setInteresse(e.target.value)}>
                <option>Comprar apartamento na planta</option>
                <option>Vender um imóvel</option>
                <option>Entender o financiamento</option>
                <option>Tirar uma dúvida</option>
              </select>
            </div>
            <div className="mt-5">
              <label htmlFor="msg" className="text-sm font-medium">Mensagem (opcional)</label>
              <textarea id="msg" rows={3} className={field} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Região, valor, número de quartos…" />
            </div>
            <button
              type="submit"
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-black transition-colors hover:bg-gold-soft"
            >
              <Whatsapp width={18} height={18} />
              Enviar pelo WhatsApp
            </button>
          </form>

          <div className="grid gap-4 lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-3xl border border-dashed border-line bg-line sm:grid-cols-2">
              {[
                { icon: <Pin />, label: 'Endereço', value: ADDRESS, href: MAPS_LINK },
                { icon: <Phone />, label: 'Telefone e WhatsApp', value: PHONE_DISPLAY, href: waLink() },
                { icon: <Clock />, label: 'Horário', value: 'Aberto 24 horas', href: undefined },
                { icon: <Instagram />, label: 'Instagram', value: INSTAGRAM_HANDLE, href: INSTAGRAM },
              ].map((i) => {
                const inner = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-black">{i.icon}</span>
                    <span className="mt-4 block text-xs text-mist">{i.label}</span>
                    <span className="mt-1 block text-sm font-medium leading-snug">{i.value}</span>
                  </>
                )
                return i.href ? (
                  <a key={i.label} href={i.href} target="_blank" rel="noopener noreferrer" className="bg-black p-6 transition-colors hover:bg-surface-2">
                    {inner}
                  </a>
                ) : (
                  <div key={i.label} className="bg-black p-6">{inner}</div>
                )
              })}
            </div>
            <div className="min-h-[280px] flex-1 overflow-hidden rounded-3xl border border-dashed border-line">
              <iframe
                title="Mapa com a localização da Seu Ap Facilitado em Osasco"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full grayscale invert-[.92] contrast-[.9]"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
