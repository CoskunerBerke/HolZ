import { ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { SITE_INFO } from '../data/siteData'

const FOOTER_LINKS = [
  { label: 'Showroom Odaları', href: '#odalar' },
  { label: 'Katalog Koleksiyonu', href: '#katalog' },
  { label: 'Kişiselleştirme & Proje', href: '#ozel-uretim' },
  { label: 'Atölye & Ustalık', href: '#atolye' },
  { label: 'Google Yorumları', href: '#yorumlar' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'İletişim & Harita', href: '#iletisim' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#100F0E] pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-14 text-zinc-400 sm:pt-16 md:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="min-w-0 sm:col-span-2 lg:col-span-5">
            <a href="#top" aria-label="HOLZ Yukarı Çık" className="inline-flex max-w-full">
              <BrandLogo light showSubtitle size="lg" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              Ankara Siteler showroom’umuzda zamansız mobilya koleksiyonlarımızı sergiliyor;
              dilerseniz ölçü ve malzeme tercihlerinize göre evinize uyarlıyoruz.
            </p>
            <div className="mt-6 flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#C5A072]">
              <span className="h-[1px] w-7 shrink-0 bg-[#B58E63]" aria-hidden="true" />
              <span>İç Mimari · Mobilya · Ankara Siteler</span>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5A072]">
              Keşfet
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="whitespace-nowrap transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5A072]">
              Mağaza, Fabrika &amp; İletişim
            </div>
            <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
              <p>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  Mağaza / Showroom
                </span>
                {SITE_INFO.addressFull}
              </p>
              <p>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  Fabrika
                </span>
                {SITE_INFO.factoryAddressFull}
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={SITE_INFO.mobileHref}
                className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-sans text-sm font-semibold tabular-nums text-white transition-colors hover:text-[#C5A072]"
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
                  <span>{SITE_INFO.mobileDisplay}</span>
                </span>
                <span className="whitespace-nowrap text-[10.5px] font-normal uppercase tracking-[0.14em] text-zinc-500">
                  Cep · WhatsApp
                </span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-sans text-sm font-semibold tabular-nums text-white transition-colors hover:text-[#C5A072]"
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </span>
                <span className="whitespace-nowrap text-[10.5px] font-normal uppercase tracking-[0.14em] text-zinc-500">
                  Showroom
                </span>
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="inline-flex items-center gap-2 whitespace-nowrap font-sans text-sm font-medium text-zinc-200 transition-colors hover:text-[#C5A072]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#C5A072] hover:text-[#C5A072]"
              >
                <Instagram className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" aria-hidden="true" />
                <span>{SITE_INFO.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:text-[#C5A072]"
              >
                <span>Yol Tarifi</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              {SITE_INFO.workingHoursWeekday} · {SITE_INFO.workingHoursSunday}
            </p>
          </div>
        </div>

        {/* Architectural typographic wordmark */}
        <div className="overflow-hidden border-b border-white/10 py-6 sm:py-8">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center font-display text-[clamp(2.25rem,8vw,6.8rem)] font-medium leading-[0.9] tracking-[0.22em] uppercase text-white/[0.07]"
          >
            HOLZ
          </p>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-3 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} HOLZ. Tüm hakları saklıdır.</div>
          <div>İç Mimari · Proje · Mobilya · Üretim — Ankara Siteler</div>
        </div>
      </div>
    </footer>
  )
}
