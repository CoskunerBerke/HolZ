import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import { SITE_INFO } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  buildWhatsAppUrl,
  formatQuoteItemLine,
  validateTurkishPhone,
  type SelectedQuoteItem,
} from '../lib/roomImages'

interface ContactSectionProps {
  prefilledNote?: string
  prefillVersion?: number
  selectedItems?: SelectedQuoteItem[]
  onRemoveItem?: (id: string) => void
  attachedPhoto?: { name: string; dataUrl: string } | null
  onClearAttachedPhoto?: () => void
  attachedPinterestUrl?: string
  onClearPinterestUrl?: () => void
}

interface SubmitResultState {
  inquiryId: string
  delivered: boolean
  photoDelivered: boolean
  whatsappUrl: string
}

export function ContactSection({
  prefilledNote = '',
  prefillVersion = 0,
  selectedItems = [],
  onRemoveItem,
  attachedPhoto = null,
  onClearAttachedPhoto,
  attachedPinterestUrl = '',
  onClearPinterestUrl,
}: ContactSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState<SubmitResultState | null>(null)

  // Kullanıcının elle yazdığı metni ASLA ezme — yalnızca boşsa doldur veya yeni notu ekle
  useEffect(() => {
    const trimmed = prefilledNote.trim()
    if (!trimmed) return
    setMessage((prev) => {
      const cleanPrev = prev.trim()
      if (!cleanPrev) return trimmed
      if (cleanPrev.includes(trimmed)) return prev
      return `${cleanPrev}\n\n${trimmed}`
    })
    setSubmitResult(null)
  }, [prefilledNote, prefillVersion])

  const buildCurrentWhatsAppUrl = (inquiryId?: string, formattedPhone?: string) => {
    const lines: string[] = [
      inquiryId
        ? `Merhaba Holz Concept, özel üretim / randevu talebim (${inquiryId}):`
        : 'Merhaba Holz Concept, özel üretim / showroom randevusu hakkında bilgi almak istiyorum.',
    ]
    if (name.trim()) lines.push(`Ad Soyad: ${name.trim()}`)
    if (formattedPhone || phone.trim()) lines.push(`Telefon: ${formattedPhone || phone.trim()}`)
    if (selectedItems.length > 0) {
      lines.push('')
      lines.push(`Seçilen Parçalar (${selectedItems.length}):`)
      selectedItems.forEach((it, idx) => {
        lines.push(`${idx + 1}) ${formatQuoteItemLine(it)}`)
      })
    }
    if (attachedPinterestUrl.trim()) {
      lines.push(`İlham Linki: ${attachedPinterestUrl.trim()}`)
    }
    if (attachedPhoto) {
      lines.push(`Referans Fotoğraf: "${attachedPhoto.name}"`)
    }
    if (message.trim()) {
      lines.push(`Ölçü & Proje Notu: ${message.trim()}`)
    }
    return buildWhatsAppUrl(lines.join('\n'))
  }

  const directWhatsAppUrl = useMemo(
    () => buildCurrentWhatsAppUrl(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [name, phone, message, selectedItems, attachedPhoto, attachedPinterestUrl]
  )

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError(null)

    const cleanName = name.trim()
    if (cleanName.length < 2) {
      setFormError('Lütfen adınızı ve soyadınızı yazın.')
      return
    }

    const phoneCheck = validateTurkishPhone(phone)
    if (!phoneCheck.valid) {
      setFormError(phoneCheck.error || 'Lütfen geçerli bir Türkiye telefon numarası girin.')
      return
    }

    setSubmitting(true)
    try {
      const resp = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: phoneCheck.formatted,
          message: message.trim(),
          items: selectedItems.map(formatQuoteItemLine),
          pinterestUrl: attachedPinterestUrl.trim(),
          referenceImageDataUrl: attachedPhoto?.dataUrl || '',
          website: honeypot,
        }),
      })
      const data = await resp.json().catch(() => null)

      if (!resp.ok || !data?.ok) {
        // Yerel önizleme (404) durumunda sahte onay göstermek yerine dürüst WhatsApp aktarımı sun
        if (resp.status === 404) {
          const fallbackId = `HLZ-${Date.now().toString(36).slice(-5).toUpperCase()}`
          setSubmitResult({
            inquiryId: fallbackId,
            delivered: false,
            photoDelivered: false,
            whatsappUrl: buildCurrentWhatsAppUrl(fallbackId, phoneCheck.formatted),
          })
          return
        }
        setFormError(data?.error || 'Talep gönderilirken bir sorun oluştu. Lütfen tekrar deneyin.')
        return
      }

      const id = String(data.inquiryId || '')
      setPhone(phoneCheck.formatted)
      setSubmitResult({
        inquiryId: id,
        delivered: Boolean(data.delivered),
        photoDelivered: Boolean(data.photoDelivered),
        whatsappUrl: buildCurrentWhatsAppUrl(id, phoneCheck.formatted),
      })
    } catch {
      const fallbackId = `HLZ-${Date.now().toString(36).slice(-5).toUpperCase()}`
      setSubmitResult({
        inquiryId: fallbackId,
        delivered: false,
        photoDelivered: false,
        whatsappUrl: buildCurrentWhatsAppUrl(fallbackId, phoneCheck.formatted),
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      ref={ref}
      className="border-t border-black/10 bg-[#FBF9F5] py-16 text-zinc-950 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 reveal-fade ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left: Direct Corporate Address, Phone & Hours */}
          <div className="lg:col-span-5">
            <p className="text-[11.5px] font-medium tracking-[0.26em] uppercase text-[#7A5632]">
              İletişim &amp; Showroom
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.04] tracking-[-0.01em] text-zinc-950 sm:text-5xl">
              Showroom’umuzu ziyaret edin,{' '}
              <span className="italic text-[#7A5632]">projenizi planlayalım.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              Özel ölçü talepleriniz, kumaş ve ahşap kartela incelemesi veya iç mimari danışmanlık
              için Ankara Siteler’deki showroom’umuzda sizi ağırlamaktan memnuniyet duyarız.
            </p>

            <dl className="mt-9 divide-y divide-stone-200 border-y border-stone-200">
              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5632]" />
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
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5632]" />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                    Telefon &amp; WhatsApp
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-sans text-[15px] font-semibold tracking-tight tabular-nums text-zinc-950 hover:text-[#7A5632] transition-colors"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                    <span className="text-zinc-300" aria-hidden="true">·</span>
                    <a
                      href={SITE_INFO.mobileHref}
                      className="font-sans text-[15px] font-semibold tracking-tight tabular-nums text-zinc-950 hover:text-[#7A5632] transition-colors"
                    >
                      {SITE_INFO.mobileDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5632]" />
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

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href={SITE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-950 underline underline-offset-4 hover:text-[#7A5632] transition-colors"
              >
                <span>Google Haritalar Yol Tarifi</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#7A5632] underline underline-offset-4 hover:text-zinc-950 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp’tan Yaz</span>
              </a>
            </div>
          </div>

          {/* Right: Real Validated Inquiry Form + Multi-Piece Selection List */}
          <div className="lg:col-span-7">
            <div className="border border-black/10 bg-[#F4F0EA] p-5 sm:p-10">
              <div className="border-b border-black/10 pb-5">
                <h3 className="font-display text-2xl font-medium tracking-tight text-zinc-950">
                  Özel Üretim &amp; Showroom Randevu Formu
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  İletişim bilgilerinizi ve ölçü/ilham notunuzu bırakın; mimar ekibimiz size aynı gün
                  dönüş yapsın.
                </p>
              </div>

              {/* "Hayalimdeki Oda" Seçilen Parçalar Listesi (birden fazla parça bir arada!) */}
              {selectedItems.length > 0 && !submitResult && (
                <div className="mt-5 border border-stone-300 bg-white p-4">
                  <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7A5632]">
                      Teklif Listeniz ({selectedItems.length} Parça)
                    </span>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-900 underline underline-offset-4 hover:text-[#7A5632]"
                    >
                      <span>Tümünü WhatsApp’tan Gönder</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                  <ul className="mt-2.5 divide-y divide-stone-100">
                    {selectedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start justify-between gap-3 py-2 text-xs text-zinc-800"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-zinc-950">
                            Oda {item.roomNumber} · {item.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-zinc-500">
                            {item.dimensionsCm}
                            {item.swatchName ? ` · ${item.swatchName}` : ' · Fotoğraftaki malzeme'}
                          </p>
                        </div>
                        {onRemoveItem && (
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`${item.name} parçasını listeden çıkar`}
                            className="p-1 text-zinc-400 hover:text-zinc-900 cursor-pointer shrink-0"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ekli Referans Fotoğraf / Pinterest Link Önizlemesi */}
              {(attachedPhoto || attachedPinterestUrl) && !submitResult && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-stone-300 bg-white px-4 py-3 text-xs">
                  <div className="flex min-w-0 items-center gap-3">
                    {attachedPhoto ? (
                      <>
                        <img
                          src={attachedPhoto.dataUrl}
                          alt="Ekli referans fotoğraf"
                          className="h-11 w-14 shrink-0 border border-stone-200 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 font-medium text-zinc-900 truncate">
                            <ImageIcon className="h-3.5 w-3.5 text-[#7A5632] shrink-0" />
                            <span className="truncate">{attachedPhoto.name}</span>
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            Referans görseliniz taleple birlikte iletilecek.
                          </p>
                        </div>
                      </>
                    ) : (
                      <p className="truncate text-zinc-700">
                        <span className="font-semibold text-zinc-900">İlham Linki:</span>{' '}
                        {attachedPinterestUrl}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {attachedPhoto && onClearAttachedPhoto && (
                      <button
                        type="button"
                        onClick={onClearAttachedPhoto}
                        className="text-[11px] font-medium text-zinc-500 underline hover:text-zinc-950 cursor-pointer"
                      >
                        Görseli Kaldır
                      </button>
                    )}
                    {attachedPinterestUrl && onClearPinterestUrl && (
                      <button
                        type="button"
                        onClick={onClearPinterestUrl}
                        className="text-[11px] font-medium text-zinc-500 underline hover:text-zinc-950 cursor-pointer"
                      >
                        Linki Kaldır
                      </button>
                    )}
                  </div>
                </div>
              )}

              {submitResult ? (
                <div className="py-8 space-y-6">
                  {submitResult.delivered ? (
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7A5632]" />
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A5632]">
                          Talep No: {submitResult.inquiryId}
                        </p>
                        <h4 className="mt-1 font-display text-xl font-bold text-zinc-950">
                          Talebiniz Atölyemize İletildi
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                          Teşekkürler <span className="font-medium text-zinc-900">{name}</span>.
                          Holz Concept ekibimiz{' '}
                          <span className="font-medium text-zinc-900 tabular-nums">{phone}</span>{' '}
                          numarası üzerinden dönüş yapacaktır.
                          {submitResult.photoDelivered
                            ? ' Referans fotoğrafınız da başarıyla eklendi.'
                            : ''}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3 border border-stone-300 bg-white p-4">
                      <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#7A5632]" />
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A5632]">
                          Hazır Talep No: {submitResult.inquiryId}
                        </p>
                        <h4 className="mt-1 font-display text-lg font-bold text-zinc-950">
                          Talebinizi Tek Tıkla WhatsApp’tan Gönderin
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                          Form özetiniz ve seçtiğiniz parçalar hazırlandı. En hızlı mimari dönüş için
                          aşağıdaki düğmeyle WhatsApp hattımıza doğrudan iletebilirsiniz.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submitResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-zinc-950 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-zinc-800"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#C5A072]" />
                      <span>WhatsApp’tan Gönder</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center gap-2 border border-stone-300 bg-white px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-zinc-900 hover:border-zinc-950"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#7A5632]" />
                      <span>Ara: {SITE_INFO.phoneCompact}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitResult(null)
                        setName('')
                        setPhone('')
                        setMessage('')
                      }}
                      className="border border-stone-300 bg-transparent px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-zinc-700 hover:border-zinc-950 cursor-pointer"
                    >
                      Yeni Talep
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {/* Anti-spam honeypot field (hidden from real users) */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    aria-hidden="true"
                    className="hidden"
                  />

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-red-800/30 bg-red-50 px-4 py-3 text-xs text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                      <span>{formError}</span>
                    </div>
                  )}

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
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Örn. Ahmet Yılmaz"
                      className="mt-2 block w-full border border-stone-300 bg-white px-4 py-3.5 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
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
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="mt-2 block w-full border border-stone-300 bg-white px-4 py-3.5 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-[0.14em] uppercase text-zinc-700"
                    >
                      Ölçü, Kumaş veya Randevu Notunuz
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Salon ölçünüzü, istediğiniz kumaş/ahşap tonunu veya showroom ziyaret gününüzü yazabilirsiniz."
                      className="mt-2 block w-full resize-none border border-stone-300 bg-white px-4 py-3.5 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex flex-1 items-center justify-center gap-2 bg-zinc-950 px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors duration-200 hover:bg-zinc-800 disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Gönderiliyor...</span>
                        </>
                      ) : (
                        <span>Randevu &amp; Teklif Talebi Gönder</span>
                      )}
                    </button>

                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-zinc-950 bg-white px-5 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 text-[#7A5632]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  <p className="text-[11px] leading-relaxed text-zinc-500">
                    Bilgileriniz 6698 sayılı KVKK kapsamında yalnızca özel üretim teklifinizin
                    hazırlanması ve showroom randevu planlaması amacıyla işlenir, üçüncü taraflarla
                    paylaşılmaz.
                  </p>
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
              className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] uppercase text-[#7A5632] hover:text-zinc-950 whitespace-nowrap"
            >
              <span>Haritada Aç</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <iframe
            title="Holz Concept Ankara Siteler Konum Haritası"
            src={SITE_INFO.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="block h-[340px] w-full border-0 sm:h-[420px]"
          />
        </div>
      </div>
    </section>
  )
}
