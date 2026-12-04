import { BrandLogo } from './BrandLogo'
import { NAV_LINKS, SITE_INFO } from '../data/siteData'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950 pb-20 pt-16 text-zinc-400 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" aria-label="Holz Concept Yukarı Çık">
              <BrandLogo light showSubtitle size="lg" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              Ankara Siteler’de doğal ahşap mobilya, özel ölçü üretim, dekorasyon ve bütüncül iç
              mimari çözümler.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-white">
              Menü
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-white">
              Showroom
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {SITE_INFO.addressFull}
            </p>
            <p className="mt-3">
              <a
                href={SITE_INFO.phoneHref}
                className="font-sans text-sm font-semibold tabular-nums text-white hover:text-[#C5A072] transition-colors"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              <span className="mx-2 text-zinc-600">·</span>
              <a
                href={SITE_INFO.mobileHref}
                className="font-sans text-sm font-semibold tabular-nums text-white hover:text-[#C5A072] transition-colors"
              >
                {SITE_INFO.mobileDisplay}
              </a>
            </p>
            <p className="mt-2">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-300 transition-colors hover:text-[#C5A072]"
              >
                Instagram · {SITE_INFO.instagramHandle}
              </a>
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              {SITE_INFO.workingHoursWeekday} · {SITE_INFO.workingHoursSunday}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Holz Concept. Tüm hakları saklıdır.</div>
          <div>Mimarlık · Üretim · Proje · Tasarım — Ankara Siteler</div>
        </div>
      </div>
    </footer>
  )
}
