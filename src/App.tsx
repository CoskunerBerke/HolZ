import { useCallback, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { InteractiveRoomsExplorer } from './components/InteractiveRoomsExplorer'
import { BespokePinterestStudio } from './components/BespokePinterestStudio'
import { AboutWorkshop } from './components/AboutWorkshop'
import { ReviewRiver } from './components/ReviewRiver'
import { WorkshopGallery } from './components/WorkshopGallery'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { MobileQuickBar } from './components/MobileQuickBar'
import {
  MagneticCursor,
  ScrollTextReveal,
  ScrollVelocityRibbon,
} from './components/effects'

const MANIFESTO_TEXT =
  'Sabit bir katalog satmıyoruz. Showroom’daki konsept odalarımız yalnızca işçilik örneklerimizdir. Pinterest’ten beğendiğiniz tasarımı getirin ya da hayalinizdeki odayı tarif edin — Ankara Siteler atölyemizde evinizin ölçüsüne göre sıfırdan üretelim.'

const MANIFESTO_HIGHLIGHTS = [
  'Sabit bir katalog',
  'konsept odalarımız',
  'Pinterest’ten beğendiğiniz tasarımı',
  'sıfırdan üretelim.',
] as const

const VELOCITY_RIBBON_ROWS = [
  'Mimarlık · Üretim · Proje · Tasarım · Özel Ölçü Mobilya',
  'Showroom Konsept Seçkisi · Pinterest’ten Birebir Üretim · Ankara Siteler',
] as const

export function App() {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0)
  const [inquiryTopic, setInquiryTopic] = useState('')
  const [inquiryVersion, setInquiryVersion] = useState(0)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 })

  const handleJumpToRoom = useCallback((roomIndex: number) => {
    setActiveRoomIndex(roomIndex)
    document.getElementById('odalar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleInquiryToContact = useCallback((prefillText: string) => {
    setInquiryTopic(prefillText)
    setInquiryVersion((v) => v + 1)
    document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <MotionConfig reducedMotion="never">
      <div className="min-h-screen bg-[#F4F0EA] text-zinc-950">
        <MagneticCursor />
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-[#C5A072]"
        />
        <Navbar />
        <main>
          <Hero onSelectRoom={handleJumpToRoom} />
          <div id="manifesto">
            <ScrollTextReveal
              eyebrow="ÖZEL ÜRETİM MANİFESTOSU"
              text={MANIFESTO_TEXT}
              highlightPhrases={MANIFESTO_HIGHLIGHTS}
            />
          </div>
          <InteractiveRoomsExplorer
            externalRoomIndex={activeRoomIndex}
            onRoomChange={setActiveRoomIndex}
            onRequestBespoke={handleInquiryToContact}
          />
          <ScrollVelocityRibbon
            tone="dark"
            baseVelocity={2.4}
            rows={VELOCITY_RIBBON_ROWS}
          />
          <BespokePinterestStudio onSendToContact={handleInquiryToContact} />
          <AboutWorkshop />
          <ReviewRiver />
          <WorkshopGallery onSelectRoom={handleJumpToRoom} />
          <ContactSection prefilledNote={inquiryTopic} prefillVersion={inquiryVersion} />
        </main>
        <Footer />
        <MobileQuickBar />
      </div>
    </MotionConfig>
  )
}

export default App
