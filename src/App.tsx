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
import ShapeGrid from './components/ShapeGrid'
import Services from './components/Services'
import { waLink } from './lib'
import { useScrollReveal } from './useScrollReveal'

export default function App() {
  useScrollReveal()
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <ShapeGrid
          shape="square"
          direction="diagonal"
          lineColor="#1a160d"
          hoverColor="#f6b646"
          hoverFillColor="#f6b646"
          glow={0.1}
          radius={1}
          opacity={0.7}
          clickCascade={false}
          fillOpacity={0.04}
          cellSize={48}
          speed={0.2}
          fade={0}
          twinkle={0}
        />
      </div>
      <Header />
      <Hero>
        <main className="mx-auto w-full max-w-[1320px] border-x border-dashed border-line">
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
