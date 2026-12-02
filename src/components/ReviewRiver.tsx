import { Star } from 'lucide-react'
import { REVIEWS, SITE_INFO } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function ReviewRiver() {
  const { ref, visible } = useScrollReveal<HTMLElement>()
  const doubledReviews = [...REVIEWS, ...REVIEWS]

  return (
    <section
      id="yorumlar"
      ref={ref}
      className="bg-zinc-950 py-24 sm:py-28 text-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between reveal-fade ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-[#C5A072]">
              Müşteri &amp; Mimar Değerlendirmeleri
            </p>
            <h2 className="mt-3.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Teslim edilen projelerden gerçek deneyimler.
            </h2>
          </div>

          {/* Crisp Editorial Google Score Lockup */}
          <div className="flex items-center gap-5 border-l border-white/15 pl-5">
            <div className="font-display text-4xl font-bold tracking-tight text-white">
              {SITE_INFO.googleRating}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-[#C5A072]" aria-label="5 üzerinden 4.8 yıldız">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-xs tracking-wide text-zinc-400">
                Google Haritalar · {SITE_INFO.googleReviewCount} değerlendirme
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Right-to-Left River */}
      <div className="relative mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-zinc-950 to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-zinc-950 to-transparent sm:w-28" />

        <div className="animate-river-continuous gap-6 px-3">
          {doubledReviews.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              className="flex w-[320px] shrink-0 flex-col justify-between border border-white/10 bg-zinc-900/65 p-7 sm:w-[390px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-0.5 text-[#C5A072]">
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star key={starIdx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-zinc-400">
                    {review.project}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-200">
                  “{review.text}”
                </p>
              </div>

              <div className="mt-7 border-t border-white/10 pt-4">
                <div className="font-display text-sm font-semibold text-white">
                  {review.author}
                </div>
                <div className="mt-0.5 text-xs text-zinc-400">{review.role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
