import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { NAV_LINKS, SITE_INFO } from '../data/siteData'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('top')
      if (!heroEl) {
        setScrolled(window.scrollY > 40)
        return
      }
      const heroBottom = heroEl.offsetTop + heroEl.offsetHeight - 84
      setScrolled(window.scrollY >= heroBottom)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const isLightMode = scrolled || mobileOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isLightMode
          ? 'bg-white/95 text-zinc-950 border-b border-stone-200 backdrop-blur-md'
          : 'bg-zinc-950/75 text-white border-b border-white/15 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo (strictly shrink-0) */}
        <a
          href="#top"
          className="shrink-0 focus:outline-none"
          aria-label="Holz Concept Ana Sayfa"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo light={!isLightMode} size="md" />
        </a>

        {/* Center: Single-word Nav Links (strictly whitespace-nowrap) */}
        <nav
          aria-label="Ana Menü"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap text-[13px] font-medium tracking-[0.06em] uppercase transition-colors duration-200 ${
                isLightMode
                  ? 'text-zinc-700 hover:text-zinc-950'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Phone + Single-Action CTA (strictly shrink-0 whitespace-nowrap) */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={SITE_INFO.phoneHref}
            className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-3.5 py-2.5 text-[13px] font-medium tracking-wide transition-colors duration-200 border ${
              isLightMode
                ? 'border-stone-200 text-zinc-800 hover:border-zinc-950 hover:text-zinc-950'
                : 'border-white/20 text-white/90 hover:border-white/60 hover:text-white'
            }`}
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#B58E63]" />
            <span>{SITE_INFO.phoneCompact}</span>
          </a>

          <a
            href="#iletisim"
            className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 px-5 py-2.5 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
              isLightMode
                ? 'bg-zinc-950 text-white hover:bg-zinc-800'
                : 'bg-white text-zinc-950 hover:bg-stone-200'
            }`}
          >
            Randevu Al
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={mobileOpen}
          className={`inline-flex lg:hidden shrink-0 items-center justify-center h-10 w-10 border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58E63] ${
            isLightMode
              ? 'border-stone-300 bg-stone-100 text-zinc-950 hover:bg-stone-200'
              : 'border-white/30 bg-zinc-950/60 text-white hover:bg-zinc-900/80'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5 stroke-[2.2]" /> : <Menu className="h-5 w-5 stroke-[2.2]" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-5 sm:px-6">
          <nav className="flex flex-col divide-y divide-stone-100" aria-label="Mobil Menü">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-sm font-medium tracking-[0.06em] uppercase text-zinc-800 hover:text-zinc-950 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-stone-200">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-stone-300 px-3 py-3 text-xs font-medium text-zinc-900 whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#8C6740]" />
              <span>{SITE_INFO.phoneCompact}</span>
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center bg-zinc-950 px-3 py-3 text-xs font-semibold text-white whitespace-nowrap"
            >
              Randevu Al
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
