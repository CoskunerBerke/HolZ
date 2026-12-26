import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Image as ImageIcon,
  Instagram,
  Loader2,
  Mail,
  Map as MapIcon,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Satellite,
  X,
} from 'lucide-react'
import { HOLZ_FAQ_ITEMS, SITE_INFO } from '../data/siteData'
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
  attachedReferenceUrl?: string
  onClearReferenceUrl?: () => void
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
  attachedReferenceUrl = '',
  onClearReferenceUrl,
}: ContactSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState<SubmitResultState | null>(null)
  const [mapMode, setMapMode] = useState<'satellite' | 'roadmap'>('satellite')
  const [buildingLightboxOpen, setBuildingLightboxOpen] = useState(false)

  useEffect(() => {
    if (!buildingLightboxOpen || typeof document === 'undefined') return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setBuildingLightboxOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [buildingLightboxOpen])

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
        ? `Merhaba HOLZ, showroom / bilgi talebim (${inquiryId}):`
        : 'Merhaba HOLZ, showroom koleksiyonları ve randevu hakkında bilgi almak istiyorum.',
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
    if (attachedReferenceUrl.trim()) {
      lines.push(`İlham / Referans Bağlantısı: ${attachedReferenceUrl.trim()}`)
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
    [name, phone, message, selectedItems, attachedPhoto, attachedReferenceUrl]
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
      const payload = JSON.stringify({
        name: cleanName,
        phone: phoneCheck.formatted,
        message: message.trim(),
        items: selectedItems.map(formatQuoteItemLine),
        referenceUrl: attachedReferenceUrl.trim(),
        referenceImageDataUrl: attachedPhoto?.dataUrl || '',
        website: honeypot,
      })

      let resp = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
      })

      // Apache mod_rewrite devre dışıysa doğrudan /api/inquiry.php üzerinden dene
      if (resp.status === 404 || resp.status === 405) {
        const phpResp = await fetch('/api/inquiry.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
        })
        if (phpResp.status !== 404) {
          resp = phpResp
        }
      }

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
              Koleksiyonlarımızı yakından görmek, kumaş ve Kastamonu kartelalarını incelemek veya
              iç mimari danışmanlık almak için Ankara Siteler’deki showroom’umuzda sizi
              ağırlamaktan memnuniyet duyarız.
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
                <div className="w-full">
                  <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                    Telefon &amp; WhatsApp
                  </dt>
                  <dd className="mt-2 flex flex-col gap-2">
                    <a
                      href={SITE_INFO.mobileHref}
                      className="inline-flex items-baseline gap-2.5 font-sans text-[16px] font-semibold tracking-tight tabular-nums text-zinc-950 transition-colors hover:text-[#7A5632]"
                    >
                      <span>{SITE_INFO.mobileDisplay}</span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                        Cep · WhatsApp
                      </span>
                    </a>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-baseline gap-2.5 font-sans text-[16px] font-semibold tracking-tight tabular-nums text-zinc-950 transition-colors hover:text-[#7A5632]"
                    >
                      <span>{SITE_INFO.phoneDisplay}</span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                        Showroom Sabit
                      </span>
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5632]" />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                    E-Posta
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_INFO.emailHref}
                      className="font-sans text-[15px] font-semibold text-zinc-950 transition-colors hover:text-[#7A5632]"
                    >
                      {SITE_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5632]" />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-500">
                    Instagram
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-[15px] font-semibold text-zinc-950 transition-colors hover:text-[#7A5632]"
                    >
                      <span>{SITE_INFO.instagramHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#7A5632]" aria-hidden="true" />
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
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-700 underline underline-offset-4 hover:text-[#7A5632] transition-colors"
              >
                <span>Instagram · {SITE_INFO.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Real Validated Inquiry Form + Multi-Piece Selection List */}
          <div className="lg:col-span-7">
            <div className="border border-black/10 bg-[#F4F0EA] p-5 sm:p-10">
              <div className="border-b border-black/10 pb-5">
                <h3 className="font-display text-2xl font-medium tracking-tight text-zinc-950">
                  Showroom Randevu &amp; Bilgi Formu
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
                            {item.roomNumber === 'KATALOG'
                              ? `Katalog ${item.roomTitle} · ${item.name}`
                              : `Oda ${item.roomNumber} · ${item.name}`}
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

              {/* Ekli Referans Fotoğraf / İlham Bağlantısı Önizlemesi */}
              {(attachedPhoto || attachedReferenceUrl) && !submitResult && (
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
                        <span className="font-semibold text-zinc-900">Referans Bağlantısı:</span>{' '}
                        {attachedReferenceUrl}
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
                    {attachedReferenceUrl && onClearReferenceUrl && (
                      <button
                        type="button"
                        onClick={onClearReferenceUrl}
                        className="text-[11px] font-medium text-zinc-500 underline hover:text-zinc-950 cursor-pointer"
                      >
                        Bağlantıyı Kaldır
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
                          HOLZ ekibimiz{' '}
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

        {/* Ankara Siteler Showroom Building Exterior Photo (Exact 3:2 Unobstructed) + Interactive Satellite/Map View */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Real HOLZ Showroom Building Architectural Card */}
          <div className="flex flex-col justify-between border border-black/15 bg-[#100F0E] text-white lg:col-span-6">
            <div>
              <button
                type="button"
                onClick={() => setBuildingLightboxOpen(true)}
                aria-label="HOLZ Ankara Siteler Showroom binası fotoğrafını tam ekran incele"
                className="group relative block w-full cursor-pointer overflow-hidden bg-[#181614] p-0 text-left"
              >
                <div className="relative h-0 w-full pb-[66.6667%] overflow-hidden bg-[#181614]">
                  <img
                    src="/showroom-building-960w.webp"
                    srcSet="/showroom-building-960w.webp 960w, /showroom-building.webp 1248w"
                    sizes="(max-width: 1024px) 100vw, 640px"
                    width={1248}
                    height={832}
                    alt="HOLZ Ankara Siteler Showroom Binası — Altınpark, Karacakaya Cd. No:174"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 block h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-white/30 bg-[#100F0E]/75 text-white backdrop-blur-xs transition-colors group-hover:border-[#C5A072] group-hover:bg-[#C5A072] group-hover:text-[#100F0E]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <div className="p-6">
                <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C5A072]">
                  <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Altınpark · Karacakaya Caddesi No:174</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-white sm:text-3xl">
                  HOLZ Ankara Siteler Showroom Binası
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                  Showroom binamız Karacakaya Caddesi ana cephesindedir; tüm koleksiyonlarımızı ve
                  Kastamonu Entegre kartelalarını yerinde incelemek için sizi bekliyoruz.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 border-t border-white/10 p-6 pt-4">
              <a
                href={SITE_INFO.mapsStreetViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap border border-[#C5A072] bg-[#C5A072] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413] transition-colors hover:bg-[#D8B88A]"
              >
                <Compass className="h-3.5 w-3.5 shrink-0" />
                <span>Sokak Görünümü / Binayı Gör</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
              <a
                href={SITE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap border border-white/25 bg-white/5 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#C5A072]"
              >
                <span>Yol Tarifi</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
              </a>
            </div>
          </div>

          {/* Interactive Google Map with Satellite Building Close-Up & Street Map Toggle */}
          <div className="flex flex-col border border-stone-200 bg-stone-50 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-stone-200 bg-[#FAF9F6] px-4 py-3 text-xs sm:px-5">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Harita görünümü seçimi">
                <button
                  type="button"
                  onClick={() => setMapMode('satellite')}
                  aria-pressed={mapMode === 'satellite'}
                  className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-3 sm:text-[10.5px] sm:tracking-[0.12em] ${
                    mapMode === 'satellite'
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-stone-300 bg-white text-zinc-700 hover:border-zinc-950'
                  }`}
                >
                  <Satellite className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                  <span>Uydu / Bina Görünümü</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMapMode('roadmap')}
                  aria-pressed={mapMode === 'roadmap'}
                  className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-3 sm:text-[10.5px] sm:tracking-[0.12em] ${
                    mapMode === 'roadmap'
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-stone-300 bg-white text-zinc-700 hover:border-zinc-950'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5 shrink-0 text-[#8C6740]" />
                  <span>Harita Görünümü</span>
                </button>
              </div>

              <a
                href={SITE_INFO.mapsStreetViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] uppercase text-[#7A5632] hover:text-zinc-950 whitespace-nowrap"
              >
                <span>Sokak Görünümü</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <iframe
              key={mapMode}
              title="HOLZ Ankara Siteler Showroom Binası ve Konum Haritası"
              src={
                mapMode === 'satellite'
                  ? SITE_INFO.mapsSatelliteEmbedUrl
                  : SITE_INFO.mapsEmbedUrl
              }
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block min-h-[360px] w-full flex-1 border-0 sm:min-h-[450px]"
            />
          </div>
        </div>

        {/* Sık Sorulan Sorular (SEO / GEO FAQPage görünür editoryal şeridi) */}
        <div className="mt-16 border-t border-stone-200 pt-12 sm:mt-20 sm:pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#7A5632]">
                Sık Sorulan Sorular
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl">
                Showroom, üretim ve teslimat hakkında.
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-zinc-500">
              Ankara Siteler showroom’umuz, ölçü uyarlama süreci ve sevkiyat koşullarıyla ilgili en
              çok merak edilenler.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 divide-y divide-stone-200 border-y border-stone-200 lg:grid-cols-2 lg:divide-y-0">
            {HOLZ_FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.question}
                className="group border-stone-200 py-5 lg:border-b"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-3">
                    <span className="shrink-0 font-display text-sm italic text-[#8C6740]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium leading-snug text-zinc-950 transition-colors group-hover:text-[#7A5632]">
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6740] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 pl-7 text-sm leading-relaxed text-zinc-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Showroom Building Photo Lightbox */}
      {buildingLightboxOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="HOLZ Ankara Siteler Showroom Binası — Tam Ekran"
              onClick={() => setBuildingLightboxOpen(false)}
              className="h-dvh-safe fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#090807]/96 text-white backdrop-blur-xl"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0D0C0B]/92 px-5 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-7 sm:py-4"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A072]">
                    HOLZ SHOWROOM BİNASI
                  </p>
                  <h3 className="mt-0.5 truncate font-display text-lg font-medium text-white sm:text-2xl">
                    {SITE_INFO.addressFull}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBuildingLightboxOpen(false)}
                  aria-label="Showroom binası fotoğrafını kapat"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 border border-white/20 bg-white/5 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C5A072] hover:bg-[#C5A072] hover:text-[#100F0E]"
                >
                  <X className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline">Kapat</span>
                </button>
              </div>
              <div className="flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8">
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="border border-white/15 bg-[#0D0C0B] p-2 shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
                >
                  <img
                    src="/showroom-building.webp"
                    alt="HOLZ Ankara Siteler Showroom Binası — Altınpark, Karacakaya Cd. No:174"
                    className="lightbox-img-bounds block w-auto max-w-[calc(100vw-2rem)] object-contain select-none sm:max-w-[min(88vw,1440px)]"
                  />
                </div>
              </div>
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0D0C0B]/95 px-5 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-4"
              >
                <span className="text-xs text-stone-300">{SITE_INFO.workingHoursWeekday}</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 whitespace-nowrap border border-[#C5A072] bg-[#C5A072] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413] hover:bg-[#D8B88A]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>Bayiyi Ara · {SITE_INFO.phoneCompact}</span>
                  </a>
                  <a
                    href={SITE_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:border-[#C5A072]"
                  >
                    <span>Yol Tarifi</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#C5A072]" />
                  </a>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  )
}
