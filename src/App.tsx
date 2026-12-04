import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { AboutWorkshop } from './components/AboutWorkshop'
import { Services } from './components/Services'
import { ReviewRiver } from './components/ReviewRiver'
import { ReelsSection } from './components/ReelsSection'
import { WorkshopGallery } from './components/WorkshopGallery'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { MobileQuickBar } from './components/MobileQuickBar'

export function App() {
  const [inquiryTopic, setInquiryTopic] = useState('')
  const [openProductId, setOpenProductId] = useState<string | null>(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 })

  const openProduct = (id: string) => {
    setOpenProductId(null)
    window.setTimeout(() => setOpenProductId(id), 0)
  }

  return (
    <div className="min-h-screen bg-[#F4F0EA] text-zinc-950">
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-[#B58E63]"
      />
      <Navbar />
      <main>
        <Hero onOpenProduct={openProduct} />
        <AboutWorkshop />
        <Services
          openProductId={openProductId}
          onProductClosed={() => setOpenProductId(null)}
          onInquiry={setInquiryTopic}
        />
        <ReelsSection onOpenProduct={openProduct} />
        <ReviewRiver />
        <WorkshopGallery onOpenProduct={openProduct} />
        <ContactSection prefilledNote={inquiryTopic} />
      </main>
      <Footer />
      <MobileQuickBar />
    </div>
  )
}

export default App
