import { useState } from 'react'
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

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-950">
      <Navbar />
      <main>
        <Hero onSelectProductForInquiry={setInquiryTopic} />
        <AboutWorkshop />
        <Services onSelectCollectionForInquiry={setInquiryTopic} />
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
