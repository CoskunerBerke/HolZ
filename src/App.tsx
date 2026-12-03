import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { AboutWorkshop } from './components/AboutWorkshop'
import { Services } from './components/Services'
import { ReviewRiver } from './components/ReviewRiver'
import { WorkshopGallery } from './components/WorkshopGallery'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { MobileQuickBar } from './components/MobileQuickBar'

export function App() {
  const [inquiryTopic, setInquiryTopic] = useState('')
  const [studioProductId, setStudioProductId] = useState<string | undefined>(undefined)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-950">
      {/* Hairline Bronze Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-[#C5A072]"
      />
      <Navbar />
      <main>
        <Hero
          onSelectProductForInquiry={setInquiryTopic}
          onOpenProductInStudio={setStudioProductId}
        />
        <AboutWorkshop />
        <Services
          selectedStudioProductId={studioProductId}
          onSelectCollectionForInquiry={setInquiryTopic}
        />
        <ReviewRiver />
        <WorkshopGallery />
        <ContactSection prefilledNote={inquiryTopic} />
      </main>
      <Footer />
      <MobileQuickBar />
    </div>
  )
}

export default App
