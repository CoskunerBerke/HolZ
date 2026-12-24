import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { SITE_INFO } from '../data/siteData'

export function MobileQuickBar() {
  return (
    <div
      aria-label="Hızlı İletişim Çubuğu"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/10 bg-[#FAF8F5]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(16,15,14,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-12 divide-x divide-black/10">
        <a
          href={SITE_INFO.phoneHref}
          className="col-span-3 flex items-center justify-center gap-1.5 py-3 text-[11.5px] font-semibold tracking-[0.04em] text-zinc-900 whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5 text-[#7A5632]" />
          <span>Ara</span>
        </a>
        <a
          href={SITE_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-6 flex items-center justify-center gap-1.5 bg-[#141413] py-3 text-[11.5px] font-semibold tracking-[0.04em] text-white whitespace-nowrap"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#C5A072]" />
          <span>WhatsApp Teklif</span>
        </a>
        <a
          href={SITE_INFO.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-3 flex items-center justify-center gap-1.5 py-3 text-[11.5px] font-semibold tracking-[0.04em] text-zinc-900 whitespace-nowrap"
        >
          <MapPin className="h-3.5 w-3.5 text-[#7A5632]" />
          <span>Konum</span>
        </a>
      </div>
    </div>
  )
}
