import { Suspense, lazy, useCallback, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { InteractiveRoomsExplorer } from './components/InteractiveRoomsExplorer'
import { Footer } from './components/Footer'
import { MobileQuickBar } from './components/MobileQuickBar'
import {
  MagneticCursor,
  ScrollTextReveal,
  ScrollVelocityRibbon,
} from './components/effects'
import type { SelectedQuoteItem } from './lib/roomImages'

// Below-the-fold sections lazy-loaded for fast initial mobile TTI/LCP
const BespokePinterestStudio = lazy(() =>
  import('./components/BespokePinterestStudio').then((m) => ({
    default: m.BespokePinterestStudio,
  }))
)
const AboutWorkshop = lazy(() =>
  import('./components/AboutWorkshop').then((m) => ({ default: m.AboutWorkshop }))
)
const ReviewRiver = lazy(() =>
  import('./components/ReviewRiver').then((m) => ({ default: m.ReviewRiver }))
)
const WorkshopGallery = lazy(() =>
  import('./components/WorkshopGallery').then((m) => ({ default: m.WorkshopGallery }))
)
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
)

export interface InquiryAttachmentPayload {
  item?: SelectedQuoteItem
  referenceImageDataUrl?: string
  referenceImageName?: string
  pinterestUrl?: string
  scrollToForm?: boolean
}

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
  const [requestedAngleIndex, setRequestedAngleIndex] = useState(0)
  const [requestedAngleVersion, setRequestedAngleVersion] = useState(0)

  const [selectedQuoteItems, setSelectedQuoteItems] = useState<SelectedQuoteItem[]>([])
  const [inquiryTopic, setInquiryTopic] = useState('')
  const [inquiryVersion, setInquiryVersion] = useState(0)
  const [attachedPhoto, setAttachedPhoto] = useState<{ name: string; dataUrl: string } | null>(null)
  const [attachedPinterestUrl, setAttachedPinterestUrl] = useState('')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 })

  const handleJumpToRoom = useCallback((roomIndex: number, angleIndex = 0) => {
    setActiveRoomIndex(roomIndex)
    setRequestedAngleIndex(angleIndex)
    setRequestedAngleVersion((v) => v + 1)
    document.getElementById('odalar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleAddQuoteItem = useCallback((item: SelectedQuoteItem) => {
    setSelectedQuoteItems((prev) => {
      const existsIdx = prev.findIndex((x) => x.id === item.id)
      if (existsIdx >= 0) {
        const next = [...prev]
        next[existsIdx] = item
        return next
      }
      return [...prev, item].slice(-12)
    })
  }, [])

  const handleRemoveQuoteItem = useCallback((id: string) => {
    setSelectedQuoteItems((prev) => prev.filter((x) => x.id !== id))
  }, [])

  const handleInquiryToContact = useCallback(
    (prefillText: string, extra?: InquiryAttachmentPayload) => {
      if (extra?.item) {
        handleAddQuoteItem(extra.item)
      }
      if (extra?.referenceImageDataUrl) {
        setAttachedPhoto({
          name: extra.referenceImageName || 'referans-gorsel.jpg',
          dataUrl: extra.referenceImageDataUrl,
        })
      }
      if (typeof extra?.pinterestUrl === 'string' && extra.pinterestUrl.trim()) {
        setAttachedPinterestUrl(extra.pinterestUrl.trim())
      }
      if (prefillText.trim() && !extra?.item) {
        setInquiryTopic(prefillText.trim())
        setInquiryVersion((v) => v + 1)
      }
      if (extra?.scrollToForm !== false) {
        document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    [handleAddQuoteItem]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F0EA] text-zinc-950">
        <MagneticCursor />
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-[#C5A072]"
        />
        <Navbar />
        <main>
          <Hero onSelectRoom={(idx) => handleJumpToRoom(idx, 0)} />
          <div id="manifesto">
            <ScrollTextReveal
              eyebrow="ÖZEL ÜRETİM MANİFESTOSU"
              text={MANIFESTO_TEXT}
              highlightPhrases={MANIFESTO_HIGHLIGHTS}
            />
          </div>
          <InteractiveRoomsExplorer
            externalRoomIndex={activeRoomIndex}
            externalAngleIndex={requestedAngleIndex}
            externalAngleVersion={requestedAngleVersion}
            onRoomChange={setActiveRoomIndex}
            selectedQuoteItems={selectedQuoteItems}
            onAddQuoteItem={handleAddQuoteItem}
            onRequestBespoke={handleInquiryToContact}
          />
          <ScrollVelocityRibbon
            tone="dark"
            baseVelocity={2.4}
            rows={VELOCITY_RIBBON_ROWS}
          />
          <div id="ozel-uretim" className="min-h-[320px]">
            <Suspense fallback={null}>
              <BespokePinterestStudio onSendToContact={handleInquiryToContact} />
            </Suspense>
          </div>
          <div id="hakkimizda" className="min-h-[240px]">
            <Suspense fallback={null}>
              <AboutWorkshop />
            </Suspense>
          </div>
          <div id="yorumlar" className="min-h-[240px]">
            <Suspense fallback={null}>
              <ReviewRiver />
            </Suspense>
          </div>
          <div id="galeri" className="min-h-[240px]">
            <Suspense fallback={null}>
              <WorkshopGallery onSelectRoom={handleJumpToRoom} />
            </Suspense>
          </div>
          <div id="iletisim" className="min-h-[360px]">
            <Suspense fallback={null}>
              <ContactSection
                prefilledNote={inquiryTopic}
                prefillVersion={inquiryVersion}
                selectedItems={selectedQuoteItems}
                onRemoveItem={handleRemoveQuoteItem}
                attachedPhoto={attachedPhoto}
                onClearAttachedPhoto={() => setAttachedPhoto(null)}
                attachedPinterestUrl={attachedPinterestUrl}
                onClearPinterestUrl={() => setAttachedPinterestUrl('')}
              />
            </Suspense>
          </div>
        </main>
        <Footer />
        <MobileQuickBar />
      </div>
    </MotionConfig>
  )
}

export default App
