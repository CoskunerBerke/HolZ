import { useCallback, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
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
    <div className="min-h-screen bg-[#F4F0EA] text-zinc-950">
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-[#B58E63]"
      />
      <Navbar />
      <main>
        <Hero onSelectRoom={handleJumpToRoom} />
        <InteractiveRoomsExplorer
          activeRoomIndex={activeRoomIndex}
          onActiveRoomChange={setActiveRoomIndex}
          onRequestBespoke={handleInquiryToContact}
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
  )
}

export default App
