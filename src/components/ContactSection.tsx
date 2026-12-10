import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, Clock, MapPin, Phone } from 'lucide-react'
import { SITE_INFO } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface ContactSectionProps {
  prefilledNote?: string
  prefillVersion?: number
}

export function ContactSection({
  prefilledNote = '',
  prefillVersion = 0,
}: ContactSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const trimmed = prefilledNote.trim()
    if (!trimmed) return
    const looksComplete = /[.!?]$/.test(trimmed) || trimmed.length > 68 || trimmed.includes('\n')
    setMessage(
      looksComplete
        ? trimmed
        : `${trimmed} hakkında özel ölçü, kumaş seçenekleri ve güncel üretim teklifi almak istiyorum.`
    )
    setSubmitted(false)
  }, [prefilledNote, prefillVersion])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    setSubmitted(true)
  }

  return (
    <section
      id="iletisim"
      ref={ref}
      className="border-t border-black/10 bg-[#FBF9F5] py-24 sm:py-28 lg:py-32 text-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 reveal-fade ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left: Direct Corporate Address, Phone & Hours */}
          <div className="lg:col-span-5">
            <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#8C6740]">
              İletişim &amp; Showroom
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.04] tracking-[-0.01em] text-zinc-950 sm:text-5xl">
              Showroom’umuzu ziyaret edin,{' '}
              <span className="italic text-[#8C6740]">projenizi planlayalım.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              Özel ölçü talepleriniz, kumaş ve ahşap kartela incelemesi veya iç mimari danışmanlık
              için Ankara Siteler’deki showroom’umuzda sizi ağırlamaktan memnuniyet duyarız.
            </p>

            <dl className="mt-9 divide-y divide-stone-200 border-y border-stone-200">
              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6740]" />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                    Showroom Adresi
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-zinc-900">
                    {SITE_INFO.addressFull}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6740]" />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                    Telefon
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-sans text-[15px] font-semibold tracking-tight tabular-nums text-zinc-950 hover:text-[#8C6740] transition-colors"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                    <span className="text-zinc-300" aria-hidden="true">·</span>
                    <a
                      href={SITE_INFO.mobileHref}
                      className="font-sans text-[15px] font-semibold tracking-tight tabular-nums text-zinc-950 hover:text-[#8C6740] transition-colors"
                    >
                      {SITE_INFO.mobileDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6740]" />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                    Çalışma Saatleri
                  </dt>
                  <dd className="mt-1 text-sm text-zinc-800">
                    <div>{SITE_INFO.workingHoursWeekday}</div>
                    <div className="mt-0.5 text-zinc-500">{SITE_INFO.workingHoursSunday}</div>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-7">
              <a
                href={SITE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-950 underline underline-offset-4 hover:text-[#8C6740] transition-colors"
              >
                <span>Google Haritalar ile Yol Tarifi Al</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Clean 3-Field Appointment & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-black/10 bg-[#F4F0EA] p-7 sm:p-10">
              <div className="border-b border-black/10 pb-5">
                <h3 className="font-display text-2xl font-medium tracking-tight text-zinc-950">
                  Özel Üretim &amp; Showroom Randevu Formu
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  İletişim bilgilerinizi ve ölçü/ilham notunuzu bırakın; mimar ekibimiz aynı gün
                  içerisinde sizi arasın.
                </p>
                {prefilledNote.trim() && !submitted && (
                  <p className="mt-3 border-l-2 border-[#B58E63] bg-white/75 px-3.5 py-2 text-xs text-zinc-700">
                    Seçtiğiniz parça / özel üretim talebi aşağıdaki mesaj alanına otomatik
                    aktarıldı.
                  </p>
                )}
              </div>

              {submitted ? (
                <div className="py-10">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6740]" />
                    <div>
                      <h4 className="font-display text-lg font-bold text-zinc-950">
                        Talebiniz Alındı
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                        Teşekkürler <span className="font-medium text-zinc-900">{name}</span>.
                        Holz Concept ekibimiz <span className="font-medium text-zinc-900">{phone}</span>{' '}
                        numarası üzerinden en kısa sürede dönüş yapacaktır.
                      </p>
                    </div>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center gap-2 bg-zinc-950 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-zinc-800"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#C5A072]" />
                      <span>Hemen Ara: {SITE_INFO.phoneCompact}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setName('')
                        setPhone('')
                        setMessage('')
                      }}
                      className="border border-stone-300 bg-white px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-zinc-800 hover:border-zinc-950 cursor-pointer"
                    >
                      Yeni Talep Gönder
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-[0.14em] uppercase text-zinc-700"
                    >
                      Adınız Soyadınız
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Örn. Ahmet Yılmaz"
                      className="mt-2 block w-full border border-stone-300 bg-white px-4 py-3.5 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold tracking-[0.14em] uppercase text-zinc-700"
                    >
                      Telefon Numaranız
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="mt-2 block w-full border border-stone-300 bg-white px-4 py-3.5 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-[0.14em] uppercase text-zinc-700"
                    >
                      Proje veya Ürün Talebiniz
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="İlgilendiğiniz ürün grubunu, yaklaşık ölçüleri veya showroom ziyaret tarihinizi yazabilirsiniz."
                      className="mt-2 block w-full resize-none border border-stone-300 bg-white px-4 py-3.5 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-zinc-950 px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-white transition-colors duration-200 hover:bg-zinc-800 cursor-pointer"
                  >
                    Randevu &amp; Bilgi Talebi Gönder
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-14 border border-stone-200 bg-stone-50">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-[#FAF9F6] px-5 py-3.5 text-xs">
            <span className="font-medium text-zinc-800">{SITE_INFO.addressFull}</span>
            <a
              href={SITE_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] uppercase text-[#8C6740] hover:text-zinc-950 whitespace-nowrap"
            >
              <span>Haritada Aç</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <iframe
            title="Holz Concept Ankara Siteler Konum Haritası"
            src={SITE_INFO.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[340px] w-full border-0 sm:h-[420px]"
          />
        </div>
      </div>
    </section>
  )
}
