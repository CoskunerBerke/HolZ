import { ArrowUpRight, Star } from 'lucide-react'
import { GOOGLE_REVIEWS, SITE_INFO } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { NumberTicker } from './effects'

export function ReviewRiver() {
  const { ref, visible } = useScrollReveal<HTMLElement>()
  const riverItems = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS]

  return (
    <section
      ref={ref}
      className="bg-[#100F0E] py-16 text-white overflow-hidden sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between reveal-fade ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B58E63]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#C5A072]">
                Doğrulanmış Google Haritalar Yorumları
              </p>
            </div>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.06] tracking-[-0.01em] text-white sm:text-5xl">
              Müşterilerimizin gerçek{' '}
              <span className="italic text-[#C5A072]">Google değerlendirmeleri.</span>
            </h2>
          </div>

          {/* Crisp Editorial Google Score Lockup */}
          <div className="flex flex-wrap items-center gap-6 border-l border-white/15 pl-5">
            <div className="flex items-center gap-4">
              <div className="font-sans text-3xl font-semibold tracking-tight tabular-nums text-white">
                <NumberTicker value={Number(SITE_INFO.googleRating)} decimals={1} />
              </div>
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#C5A072]"
                  aria-label={`5 üzerinden ${SITE_INFO.googleRating} yıldız`}
                >
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <div className="mt-1 text-xs tracking-wide text-zinc-400">
                  Google Haritalar ·{' '}
                  <NumberTicker value={SITE_INFO.googleReviewCount} /> gerçek yorum
                </div>
              </div>
            </div>

            <a
              href={SITE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/20 px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:border-[#C5A072] hover:text-[#C5A072] whitespace-nowrap"
            >
              <span>Google’da Gör</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Continuous Right-to-Left Flowing Review River */}
      <div className="relative mt-10 sm:mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#100F0E] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-[#100F0E] to-transparent sm:w-28" />

        <div className="animate-river-continuous gap-4 px-3 sm:gap-6">
          {riverItems.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              aria-hidden={index >= GOOGLE_REVIEWS.length ? true : undefined}
              className="flex w-[296px] shrink-0 flex-col justify-between border border-white/10 bg-[#1B1A18] p-5 min-[375px]:w-[324px] sm:w-[400px] sm:p-7"
            >
              <div>
                <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <div className="flex items-center gap-0.5 text-[#C5A072]">
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star key={starIdx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="whitespace-nowrap text-[10px] font-medium tracking-[0.12em] uppercase text-zinc-400 sm:text-[10.5px]">
                    {review.date}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-100 line-clamp-6">
                  “{review.text}”
                </p>

                {review.translation && (
                  <p className="mt-2.5 border-l border-[#C5A072]/50 pl-3 text-xs italic leading-relaxed text-zinc-400">
                    {review.translation}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="font-display text-sm font-semibold text-white">
                  {review.author}
                </div>
                <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#C5A072]">
                  Google Yorumu
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
