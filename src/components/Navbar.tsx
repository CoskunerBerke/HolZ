import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { NAV_LINKS, SITE_INFO } from '../data/siteData'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const onDark = !scrolled && !mobileOpen
  const linkTone = onDark ? 'text-white/85 hover:text-white' : 'text-zinc-700 hover:text-zinc-950'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-black/10 bg-[#F4F0EA]/92 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 2xl:max-w-[1560px]">
        <a
          href="#top"
          className="shrink-0"
          aria-label="Holz Concept Ana Sayfa"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo size="md" light={onDark} />
        </a>

        <nav aria-label="Ana Menü" className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap text-[12.5px] font-medium tracking-[0.12em] uppercase transition-colors ${linkTone}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={SITE_INFO.phoneHref}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-[13px] font-medium transition-colors hover:text-[#C5A072] ${onDark ? 'text-white' : 'text-zinc-800'}`}
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#8C6740]" />
            <span>{SITE_INFO.phoneCompact}</span>
          </a>
          <a
            href="#iletisim"
            className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.08em] transition-colors ${onDark ? 'bg-white text-zinc-950 hover:bg-[#C5A072]' : 'bg-zinc-950 text-white hover:bg-[#8C6740]'}`}
          >
            Randevu Al
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={mobileOpen}
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors lg:hidden ${
            onDark
              ? 'border-white/30 bg-white/10 text-white hover:bg-white/20'
              : 'border-black/15 bg-white/75 text-zinc-950 hover:bg-white'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/10 bg-[#F4F0EA] px-4 py-5 sm:px-6 lg:hidden">
          <nav className="flex flex-col divide-y divide-black/10" aria-label="Mobil Menü">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="whitespace-nowrap py-3.5 text-sm font-medium tracking-[0.1em] uppercase text-zinc-800"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-black/10 pt-4">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-black/20 px-3 py-3 text-xs font-medium text-zinc-900"
            >
              <Phone className="h-3.5 w-3.5 text-[#8C6740]" />
              <span>{SITE_INFO.phoneCompact}</span>
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center whitespace-nowrap bg-zinc-950 px-3 py-3 text-xs font-semibold text-white"
            >
              Randevu Al
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
