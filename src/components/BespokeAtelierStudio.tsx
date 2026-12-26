import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ImagePlus,
  Link2,
  MessageCircle,
  Trash2,
} from 'lucide-react'
import { SITE_INFO } from '../data/siteData'
import {
  buildWhatsAppUrl,
  compressImageFileToDataUrl,
  isValidInspirationUrl,
} from '../lib/roomImages'
import type { InquiryAttachmentPayload } from '../App'
import {
  ArchitecturalLamp,
  BlurRevealText,
  BorderBeam,
  MagneticButton,
  Perspective3DCard,
  Perspective3DLayer,
  SpotlightCard,
  TracingBeam,
} from './effects'

export interface BespokeAtelierStudioProps {
  onSendToContact: (prefillText: string, extra?: InquiryAttachmentPayload) => void
}

interface BespokeStep {
  number: string
  title: string
  description: string
  detail: string
}

const BESPOKE_STEPS: ReadonlyArray<BespokeStep> = [
  {
    number: '01',
    title: 'İlham Görseli & Referans',
    description:
      'Mimari bir dergide, Instagram’da veya kendi arşivinize kaydettiğiniz tasarımı fotoğraf ya da referans bağlantısı olarak bizimle paylaşın.',
    detail: 'Görsel · Bağlantı · Eskiz',
  },
  {
    number: '02',
    title: 'Ergonomi, Ölçü & 3B Plan',
    description:
      'Önce ergonomi ilkesiyle iç mimar ekibimiz hayal gücünüzü bozmadan odanızın gerçek ölçülerine, geçiş akslarına ve ışık yönüne en doğru teknik oranı kurgular.',
    detail: 'Önce Ergonomi · Mühendislik & Mimari Plan',
  },
  {
    number: '03',
    title: 'Kumaş, Ahşap & Taş Seçimi',
    description:
      'Showroom’umuzda masif Amerikan ceviz, doğal traverten, pirinç detay ve leke tutmaz bukle / İtalyan deri kartelalarını birlikte seçin.',
    detail: 'Birebir Kartela İncelemesi · Siteler Showroom',
  },
  {
    number: '04',
    title: 'Siteler Atölye Üretimi & Teslimat',
    description:
      'Üretim şeflerimizin gözetiminde kendi atölyemizde sıfırdan imal edilir; randevulu, kurulumlu olarak evinize teslim edilir.',
    detail: '25–35 İş Günü · Anahtar Teslim Kurulum',
  },
]

const ROOM_TYPES = [
  'Salon & Oturma',
  'Yemek Odası',
  'Yatak Odası',
  'Giyinme Odası',
  'TV Ünitesi & Duvar',
  'Otel & Mimari Proje',
] as const

type RoomTypeOption = (typeof ROOM_TYPES)[number]

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function BespokeAtelierStudio({ onSendToContact }: BespokeAtelierStudioProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const previewUrlRef = useRef<string | null>(null)
  const confirmTimerRef = useRef<number | null>(null)

  const [roomType, setRoomType] = useState<RoomTypeOption>('Salon & Oturma')
  const [referenceUrl, setReferenceUrl] = useState('')
  const [dimensions, setDimensions] = useState('')
  const [notes, setNotes] = useState('')
  const [previewImage, setPreviewImage] = useState<{
    url: string
    name: string
    sizeLabel: string
    dataUrl: string
  } | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [linkError, setLinkError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [sentToForm, setSentToForm] = useState(false)

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current)
        previewUrlRef.current = null
      }
      if (confirmTimerRef.current !== null) {
        window.clearTimeout(confirmTimerRef.current)
      }
    }
  }, [])

  const applySelectedFile = async (file: File | null) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setUploadError('Lütfen yalnızca görsel dosyası (.jpg, .png, .webp, .heic) seçin.')
      return
    }
    if (file.size > 25 * 1024 * 1024) {
      setUploadError('Görsel boyutu 25 MB altında olmalıdır.')
      return
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
    }
    const nextUrl = URL.createObjectURL(file)
    previewUrlRef.current = nextUrl
    setUploadError(null)
    let compressedDataUrl = ''
    try {
      compressedDataUrl = await compressImageFileToDataUrl(file, 1200, 0.82)
    } catch {
      compressedDataUrl = ''
    }
    setPreviewImage({
      url: nextUrl,
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      dataUrl: compressedDataUrl,
    })
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    applySelectedFile(file)
    e.target.value = ''
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0] ?? null
    applySelectedFile(file)
  }

  const handleRemoveImage = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
    setPreviewImage(null)
    setUploadError(null)
  }

  const trimmedLink = referenceUrl.trim()
  const trimmedDims = dimensions.trim()
  const trimmedNotes = notes.trim()

  const composedInquiryText = useMemo(() => {
    const parts: string[] = [
      `Merhaba HOLZ, "${roomType}" için özel ölçü üretim teklifi almak istiyorum.`,
    ]
    if (trimmedDims) {
      parts.push(`Tahmini ölçü: ${trimmedDims}.`)
    }
    if (trimmedLink) {
      parts.push(`Referans bağlantısı: ${trimmedLink}`)
    }
    if (previewImage) {
      parts.push(`Referans görsel hazır (${previewImage.name}).`)
    }
    if (trimmedNotes) {
      parts.push(`Not: ${trimmedNotes}`)
    }
    return parts.join(' ')
  }, [roomType, trimmedDims, trimmedLink, previewImage, trimmedNotes])

  const whatsappHref = useMemo(() => {
    const waLines: string[] = [
      'Merhaba HOLZ,',
      `Özel üretim talebi — Oda: ${roomType}`,
    ]
    if (trimmedDims) waLines.push(`Tahmini Ölçü: ${trimmedDims}`)
    if (trimmedLink) waLines.push(`Referans Bağlantısı: ${trimmedLink}`)
    if (previewImage) {
      waLines.push(
        `Referans Fotoğraf: "${previewImage.name}" (sohbetten hemen paylaşıyorum)`
      )
    }
    if (trimmedNotes) waLines.push(`Detay Notu: ${trimmedNotes}`)
    waLines.push('Evin ölçüsüne göre özel üretim ve proje planlaması hakkında bilgi alabilir miyim?')
    return buildWhatsAppUrl(waLines.join('\n'))
  }, [roomType, trimmedDims, trimmedLink, previewImage, trimmedNotes])

  const handleTransferToContact = () => {
    if (trimmedLink && !isValidInspirationUrl(trimmedLink)) {
      setLinkError('Lütfen https:// ile başlayan geçerli bir tasarım bağlantısı girin.')
      return
    }
    setLinkError(null)
    onSendToContact(composedInquiryText, {
      referenceImageDataUrl: previewImage?.dataUrl || undefined,
      referenceImageName: previewImage?.name || undefined,
      referenceUrl: trimmedLink || undefined,
      scrollToForm: true,
    })
    setSentToForm(true)
    if (confirmTimerRef.current !== null) {
      window.clearTimeout(confirmTimerRef.current)
    }
    confirmTimerRef.current = window.setTimeout(() => {
      setSentToForm(false)
    }, 3500)
  }

  return (
    <section className="scroll-mt-20 border-t border-white/10 bg-[#FBF9F5] text-[#1C1B19]">
      {/* Üst Sahne: ArchitecturalLamp — Koyu Obsidian Üstünde Genişleyen Sıcak Bronz Işık Konisi */}
      <ArchitecturalLamp className="border-b border-white/10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-8 bg-[#C5A072]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C5A072]">
              Kişiselleştirme &amp; Proje
            </span>
            <span className="h-[1px] w-8 bg-[#C5A072]" aria-hidden="true" />
          </div>

          <BlurRevealText
            as="h2"
            text="Evinize Göre Uyarlayalım."
            className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-[-0.015em] text-[#F4F0EA] sm:text-5xl lg:text-[4rem]"
          />

          <p className="mt-3 font-display text-2xl italic leading-snug text-[#C5A072] sm:text-3xl lg:text-[2.1rem]">
            Koleksiyonlarımızı ölçünüze göre uyarlayabilir ya da kendi tasarımınızı paylaşabilirsiniz.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-[15px]">
            Beğendiğiniz bir HOLZ modelinin ölçüsünü ve kumaşını değiştirmek ya da aklınızdaki
            farklı bir tasarımı projelendirmek isterseniz, görselinizi veya notunuzu buradan
            ekibimizle paylaşabilirsiniz.
          </p>

          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-stone-500">
            Masif Ceviz · Doğal Traverten · İtalyan Deri &amp; Bukle · {SITE_INFO.addressShort}
          </p>
        </div>
      </ArchitecturalLamp>

      {/* Alt Çalışma Alanı: Sol TracingBeam + Perspective3DCard | Sağ Parlak BorderBeam İlham Stüdyosu */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sol Sütun (5): TracingBeam Süreç + Perspective3DCard Atölye Vurgusu */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="mb-7 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-medium text-[#141413] sm:text-[1.85rem]">
                  Hayalinizden Evinize 4 Adım
                </h3>
                <span className="font-display text-base italic text-[#8C6740] tabular-nums">
                  01 — 04
                </span>
              </div>

              <TracingBeam>
                <div className="space-y-4">
                  {BESPOKE_STEPS.map((step) => (
                    <SpotlightCard key={step.number} tone="light" className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-3xl italic leading-none text-[#B58E63] tabular-nums">
                          {step.number}
                        </span>
                        <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                          {step.detail}
                        </span>
                      </div>
                      <h4 className="mt-3.5 font-display text-[1.45rem] font-medium leading-tight text-[#141413]">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {step.description}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </TracingBeam>
            </div>

            {/* Perspective3DCard — Gerçek Z-Derinlikli Özel İmalat Kartı */}
            <Perspective3DCard tone="dark" maxTilt={9} className="p-5 sm:p-6">
              <Perspective3DLayer translateZ={20}>
                <div className="relative h-0 w-full pb-[56.25%] overflow-hidden border border-white/10 bg-[#100F0E]">
                  <img
                    src="/rooms/room-01-alt2.webp"
                    alt="HOLZ Ankara Siteler showroom — Giorno kavisli krem bukle köşe kanepe ve siyah metal ceviz kitaplık özel üretimi"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 block h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100F0E]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A072]">
                    Ankara Siteler · Özel İmalat
                  </span>
                </div>
              </Perspective3DLayer>

              <Perspective3DLayer translateZ={34} className="mt-4">
                <p className="font-display text-2xl font-medium leading-tight text-[#F4F0EA]">
                  Standart ölçü değil,{' '}
                  <span className="italic text-[#C5A072]">mekânınıza birebir form.</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone-400">
                  Beğendiğiniz bir tasarım görselindeki koltuğun oturum derinliğini, ahşap
                  bazasını ve kumaş dokusunu odanızın milimetrik ölçüsüne göre yeniden
                  projelendiriyoruz.
                </p>
              </Perspective3DLayer>
            </Perspective3DCard>
          </div>

          {/* Sağ Sütun (7): Parlak BorderBeam Çerçeveli İnteraktif İlham & Görsel Teklif Stüdyosu */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative border border-black/15 bg-[#F4F0EA] shadow-[0_24px_64px_rgba(16,15,14,0.1)]">
              <BorderBeam duration={5.5} colorFrom="#C5A072" colorTo="#F7E8CE" borderWidth={2} />

              {/* Üst Obsidian Stüdyo Başlığı */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#100F0E] px-5 py-5 text-white sm:px-8">
                <div>
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#C5A072]">
                    Özel Tasarım &amp; İlham Stüdyosu
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium leading-tight text-white sm:text-[1.75rem]">
                    Görselinizi Paylaşın, Özel Teklif Hazırlayalım
                  </h3>
                </div>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-stone-400">
                  Aynı Gün Dönüş
                </span>
              </div>

              <div className="space-y-6 p-5 sm:p-8 lg:p-9">
                {/* 1. Client-Side İlham Fotoğrafı Yükleme & Önizleme */}
                <div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                    <label
                      htmlFor="bespoke-photo-input"
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-800"
                    >
                      01 · İlham Görseli (Opsiyonel)
                    </label>
                    <span className="text-[11px] text-zinc-500">
                      Cihazınızda anlık önizlenir
                    </span>
                  </div>

                  <input
                    ref={fileInputRef}
                    id="bespoke-photo-input"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />

                  {previewImage ? (
                    <div className="mt-2.5 border border-black/15 bg-white">
                      <div className="relative h-0 w-full pb-[62.5%] overflow-hidden bg-[#100F0E]">
                        <img
                          src={previewImage.url}
                          alt={`Seçilen ilham görseli: ${previewImage.name}`}
                          className="absolute inset-0 block h-full w-full object-contain"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 px-4 py-3 text-xs">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-zinc-900">{previewImage.name}</p>
                          <p className="mt-0.5 text-[11px] text-zinc-500">
                            {previewImage.sizeLabel} · WhatsApp açıldığında bu fotoğrafı doğrudan
                            ekleyebilirsiniz.
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="cursor-pointer whitespace-nowrap border border-black/15 bg-[#F4F0EA] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-900 transition-colors hover:border-zinc-950"
                          >
                            Değiştir
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            aria-label="Görseli kaldır"
                            className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap border border-black/15 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Kaldır</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          fileInputRef.current?.click()
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault()
                        setIsDragging(true)
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`mt-2.5 flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-8 text-center transition-colors ${
                        isDragging
                          ? 'border-[#8C6740] bg-[#EFE8DC]'
                          : 'border-stone-400/80 bg-white/85 hover:border-[#141413] hover:bg-white'
                      }`}
                    >
                      <ImagePlus className="h-6 w-6 text-[#8C6740]" />
                      <p className="mt-3 text-sm font-medium text-zinc-900">
                        Beğendiğiniz mobilya veya oda fotoğrafını sürükleyin ya da seçin
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        İlham görseli, dergi fotoğrafı veya mimari çizim (.jpg, .png, .webp)
                      </p>
                    </div>
                  )}

                  {uploadError ? (
                    <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                      {uploadError}
                    </p>
                  ) : null}
                </div>

                {/* 2. İlham Görseli / Referans Bağlantısı */}
                <div>
                  <label
                    htmlFor="bespoke-reference-link"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-800"
                  >
                    02 · İlham Görseli / Referans Bağlantısı (Opsiyonel)
                  </label>
                  <div className="relative mt-2">
                    <Link2
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6740]"
                    />
                    <input
                      id="bespoke-reference-link"
                      type="url"
                      value={referenceUrl}
                      onChange={(e) => {
                        setReferenceUrl(e.target.value)
                        if (linkError) setLinkError(null)
                      }}
                      placeholder="https://... (ilham aldığınız tasarım bağlantısı)"
                      className="block w-full border border-stone-300 bg-white py-3 pl-10 pr-4 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-[#141413] focus:outline-none"
                    />
                  </div>
                  {linkError ? (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {linkError}
                    </p>
                  ) : null}
                </div>

                {/* 3. Oda / Parça Grubu Seçici */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-800">
                    03 · Mekân veya Ürün Grubu
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Mekân veya ürün grubu"
                    className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3"
                  >
                    {ROOM_TYPES.map((option, idx) => {
                      const active = roomType === option
                      const isLast = idx === ROOM_TYPES.length - 1
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setRoomType(option)}
                          className={`block w-full cursor-pointer border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                            isLast ? 'col-span-2 sm:col-span-2' : ''
                          } ${
                            active
                              ? 'border-[#141413] bg-[#141413] text-white'
                              : 'border-stone-300 bg-white text-zinc-700 hover:border-[#141413] hover:text-zinc-950'
                          }`}
                        >
                          <span className="flex w-full items-center justify-between gap-2">
                            <span className="truncate">{option}</span>
                            {active ? (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 bg-[#C5A072]"
                              />
                            ) : null}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 4. Tahmini Ölçü & Malzeme Notu */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bespoke-dimensions"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-800"
                    >
                      04 · Tahmini Ölçü (cm)
                    </label>
                    <input
                      id="bespoke-dimensions"
                      type="text"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="Örn: 320 × 210 cm köşe"
                      className="mt-2 block w-full border border-stone-300 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-[#141413] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bespoke-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-800"
                    >
                      05 · Kumaş, Ahşap &amp; Renk Notu
                    </label>
                    <input
                      id="bespoke-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Örn: Krem bukle, masif ceviz baza"
                      className="mt-2 block w-full border border-stone-300 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-[#141413] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Canlı Özet Şeridi & Çift Doğrudan Aksiyon */}
                <div className="border-t border-black/10 pt-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <MagneticButton
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      shimmer
                      className="w-full flex-1 py-4"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C5A072]" />
                      <span>WhatsApp ile Gönder</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </MagneticButton>

                    <MagneticButton
                      type="button"
                      variant="secondary"
                      onClick={handleTransferToContact}
                      className="w-full flex-1 py-4"
                    >
                      {sentToForm ? (
                        <>
                          <Check className="h-4 w-4 text-[#8C6740]" />
                          <span>Forma Aktarıldı</span>
                        </>
                      ) : (
                        <>
                          <span>İletişim Formuna Aktar</span>
                          <ArrowDownRight className="h-3.5 w-3.5 text-[#8C6740]" />
                        </>
                      )}
                    </MagneticButton>
                  </div>

                  <p className="mt-3 text-[11.5px] leading-relaxed text-zinc-500">
                    Danışma hatları:{' '}
                    <a
                      href={SITE_INFO.mobileHref}
                      className="font-semibold text-zinc-800 tabular-nums hover:text-[#8C6740]"
                    >
                      {SITE_INFO.mobileDisplay}
                    </a>{' '}
                    ·{' '}
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-semibold text-zinc-800 tabular-nums hover:text-[#8C6740]"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>{' '}
                    ·{' '}
                    <a
                      href={SITE_INFO.emailHref}
                      className="font-medium text-zinc-700 hover:text-[#8C6740]"
                    >
                      {SITE_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BespokeAtelierStudio
