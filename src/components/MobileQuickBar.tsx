import { Calendar, MapPin, Phone } from 'lucide-react'
import { SITE_INFO } from '../data/siteData'

export function MobileQuickBar() {
  return (
    <div
      aria-label="Hızlı İletişim Çubuğu"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-stone-200">
        <a
          href={SITE_INFO.phoneHref}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-zinc-900 whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5 text-[#8C6740]" />
          <span>Ara</span>
        </a>
        <a
          href={SITE_INFO.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-zinc-900 whitespace-nowrap"
        >
          <MapPin className="h-3.5 w-3.5 text-[#8C6740]" />
          <span>Konum</span>
        </a>
        <a
          href="#iletisim"
          className="flex items-center justify-center gap-1.5 bg-zinc-950 py-3.5 text-xs font-semibold text-white whitespace-nowrap"
        >
          <Calendar className="h-3.5 w-3.5 text-[#C5A072]" />
          <span>Randevu</span>
        </a>
      </div>
    </div>
  )
}
