import About from './components/About'
import Apartamentos from './components/Apartamentos'
import Contact from './components/Contact'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import { Whatsapp } from './components/Icons'
import Marquee from './components/Marquee'
import Process from './components/Process'
import Reviews from './components/Reviews'
import Services from './components/Services'
import { waLink } from './lib'
import { useScrollReveal } from './useScrollReveal'

export default function App() {
  useScrollReveal()
  return (
    <>
      <Header />
      <Hero>
        <main className="mx-auto w-full max-w-[1320px] border-x border-dashed border-line bg-black">
          <Marquee />
          <About />
          <Apartamentos />
          <Services />
          <Process />
          <Reviews />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </Hero>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-black shadow-lg shadow-black/50 transition-transform hover:scale-105"
      >
        <Whatsapp width={26} height={26} />
      </a>
    </>
  )
}
