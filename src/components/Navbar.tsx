import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Mail, Menu, Phone, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { SITE_INFO } from '../data/siteData'

const HOLZ_NAV_LINKS = [
  { no: '01', label: 'Odalar', href: '#odalar', id: 'odalar' },
  { no: '02', label: 'Katalog', href: '#katalog', id: 'katalog' },
  { no: '03', label: 'Tasarım', href: '#ozel-uretim', id: 'ozel-uretim' },
  { no: '04', label: 'Atölye', href: '#atolye', id: 'atolye' },
  { no: '05', label: 'Yorumlar', href: '#yorumlar', id: 'yorumlar' },
  { no: '06', label: 'İletişim', href: '#iletisim', id: 'iletisim' },
] as const

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('odalar')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const sectionEls = HOLZ_NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )
    if (sectionEls.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
    )
    sectionEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [mobileOpen])

  const onDark = !scrolled && !mobileOpen
  const highlightedId = hoveredId ?? activeId

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-black/10 bg-[#F4F0EA]/92 backdrop-blur-md shadow-[0_8px_24px_rgba(20,20,19,0.06)]'
            : 'border-white/10 bg-zinc-950/35 backdrop-blur-xs'
        }`}
      >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 md:h-[92px] lg:px-8 2xl:max-w-[1560px]">
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap"
          aria-label="HOLZ Ana Sayfa"
          onClick={() => setMobileOpen(false)}
        >
          <span className="md:hidden">
            <BrandLogo size="sm" light={onDark} />
          </span>
          <span className="hidden md:inline-flex">
            <BrandLogo size="md" light={onDark} />
          </span>
        </a>

        <nav
          aria-label="Ana Menü"
          onMouseLeave={() => setHoveredId(null)}
          className="hidden lg:flex items-center gap-4 xl:gap-7 2xl:gap-9"
        >
          {HOLZ_NAV_LINKS.map((item) => {
            const isHighlighted = highlightedId === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => setActiveId(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-2 text-[11px] font-medium tracking-[0.11em] uppercase transition-colors xl:text-[12px] xl:tracking-[0.14em] ${
                  isHighlighted
                    ? onDark
                      ? 'text-white'
                      : 'text-zinc-950'
                    : onDark
                    ? 'text-white/80 hover:text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <span>{item.label}</span>
                {isHighlighted && (
                  <motion.span
                    layoutId="holz-nav-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] ${
                      onDark ? 'bg-[#C5A072]' : 'bg-[#8C6740]'
                    }`}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 xl:gap-3 shrink-0">
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${SITE_INFO.instagramHandle}`}
            title={`Instagram ${SITE_INFO.instagramHandle}`}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
              onDark
                ? 'border-white/20 text-white/90 hover:border-[#C5A072] hover:text-[#C5A072]'
                : 'border-black/15 text-zinc-700 hover:border-[#8C6740] hover:text-[#8C6740]'
            }`}
          >
            <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={SITE_INFO.mobileHref}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-2 py-2.5 text-[12.5px] font-medium tabular-nums transition-colors hover:text-[#C5A072] xl:gap-2 xl:px-3 xl:text-[13px] ${
              onDark ? 'text-white/95' : 'text-zinc-800'
            }`}
          >
            <Phone className={`h-3.5 w-3.5 shrink-0 ${onDark ? 'text-[#C5A072]' : 'text-[#8C6740]'}`} />
            <span className="whitespace-nowrap">{SITE_INFO.mobileDisplay}</span>
          </a>
          <a
            href="#iletisim"
            className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.11em] uppercase transition-colors xl:px-5 xl:text-[12px] xl:tracking-[0.12em] ${
              onDark
                ? 'bg-[#F4F0EA] text-[#141413] hover:bg-[#C5A072]'
                : 'bg-[#141413] text-white hover:bg-[#8C6740]'
            }`}
          >
            Teklif Al
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={mobileOpen}
          aria-controls="holz-mobile-menu"
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors lg:hidden cursor-pointer ${
            onDark
              ? 'border-white/30 bg-white/10 text-white hover:bg-white/20'
              : 'border-black/15 bg-white/80 text-zinc-950 hover:bg-white'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      </header>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/45 lg:hidden"
          />
          <div
            id="holz-mobile-menu"
            className="fixed left-0 right-0 top-[calc(4.75rem+env(safe-area-inset-top))] z-50 max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-b border-black/10 bg-[#F4F0EA] px-5 py-5 shadow-2xl sm:px-6 md:top-[calc(5.75rem+env(safe-area-inset-top))] lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-black/10" aria-label="Mobil Menü">
              {HOLZ_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id)
                    setMobileOpen(false)
                  }}
                  className="flex items-center justify-between whitespace-nowrap py-3.5 text-sm font-medium tracking-[0.12em] uppercase text-zinc-800 hover:text-[#8C6740] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-display text-base italic text-[#8C6740]">{item.no}</span>
                    <span>{item.label}</span>
                  </span>
                </a>
              ))}
            </nav>
            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-black/10 pt-4">
              <a
                href={SITE_INFO.mobileHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-black/20 bg-white px-3 py-3 text-xs font-semibold tabular-nums text-zinc-900"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#8C6740]" />
                <span>{SITE_INFO.mobileDisplay}</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-black/20 bg-white px-3 py-3 text-xs font-semibold tabular-nums text-zinc-900"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#8C6740]" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-black/15 bg-white/80 px-3 py-2.5 text-xs font-medium text-zinc-800"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#8C6740]" />
                <span>{SITE_INFO.email}</span>
              </a>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-black/15 bg-white/80 px-3 py-2.5 text-xs font-medium text-zinc-800"
              >
                <Instagram className="h-3.5 w-3.5 shrink-0 text-[#8C6740]" />
                <span>{SITE_INFO.instagramHandle}</span>
              </a>
              <a
                href="#iletisim"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 inline-flex items-center justify-center whitespace-nowrap bg-[#141413] px-3 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white"
              >
                Teklif &amp; Randevu Al
              </a>
            </div>
          </div>
        </>
      )}
    </>
  )
}
