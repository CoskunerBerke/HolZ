import { SITE_INFO } from '../data/siteData'

export interface SelectedQuoteItem {
  id: string
  roomNumber: string
  roomTitle: string
  name: string
  dimensionsCm: string
  swatchName?: string
  swatchMaterial?: string
}

/**
 * Responsive 16:10 WebP türevleri (`320w`, `960w`, `1600w`, orijinal `2560w`)
 * Tüm varyantlar aynı 16:10 kadrajı koruduğu için 33 interaktif mobilya noktasının koordinatı %100 sabit kalır.
 */
export function getRoomImageVariant(src: string, width: 320 | 960 | 1600): string {
  if (!src.startsWith('/rooms/') || !src.endsWith('.webp')) return src
  if (src.includes('-320w.') || src.includes('-960w.') || src.includes('-1600w.')) return src
  return `${src.slice(0, -5)}-${width}w.webp`
}

export function getRoomImageSrcSet(src: string): string | undefined {
  if (!src.startsWith('/rooms/') || !src.endsWith('.webp')) return undefined
  return [
    `${getRoomImageVariant(src, 320)} 320w`,
    `${getRoomImageVariant(src, 960)} 960w`,
    `${getRoomImageVariant(src, 1600)} 1600w`,
    `${src} 2560w`,
  ].join(', ')
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export function validateTurkishPhone(raw: string): {
  valid: boolean
  formatted: string
  error?: string
} {
  const digits = raw.replace(/\D+/g, '')
  let ten = digits
  if (ten.startsWith('0090') && ten.length === 14) ten = ten.slice(4)
  else if (ten.startsWith('90') && ten.length === 12) ten = ten.slice(2)
  else if (ten.startsWith('0') && ten.length === 11) ten = ten.slice(1)

  if (!/^[23458]\d{9}$/.test(ten)) {
    return {
      valid: false,
      formatted: raw.trim(),
      error: 'Lütfen geçerli bir Türkiye numarası girin (örn. 0532 000 00 00 veya 0312 ...).',
    }
  }
  return {
    valid: true,
    formatted: `0${ten.slice(0, 3)} ${ten.slice(3, 6)} ${ten.slice(6, 8)} ${ten.slice(8, 10)}`,
  }
}

export function isValidInspirationUrl(raw: string): boolean {
  const trimmed = raw.trim()
  if (!trimmed) return true
  try {
    const u = new URL(trimmed)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}

export function formatQuoteItemLine(item: SelectedQuoteItem): string {
  if (item.roomNumber === 'KATALOG') {
    const swatch = item.swatchName ? ` · Kartela/Doku: ${item.swatchName}` : ''
    return `Katalog ${item.roomTitle} — ${item.name} (${item.dimensionsCm}${swatch})`
  }
  const swatch = item.swatchName
    ? ` · Tercih: ${item.swatchName}${item.swatchMaterial ? ` (${item.swatchMaterial})` : ''}`
    : ' · Fotoğraftaki malzeme'
  return `Oda ${item.roomNumber} — ${item.name} (Örnek ölçü: ${item.dimensionsCm}${swatch})`
}

export async function compressImageFileToDataUrl(
  file: File,
  maxSide = 1200,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const w = img.naturalWidth || img.width
        const h = img.naturalHeight || img.height
        if (w <= 0 || h <= 0) {
          reject(new Error('Görsel boyutları okunamadı.'))
          return
        }
        const scale = Math.min(1, maxSide / Math.max(w, h))
        const dw = Math.max(1, Math.round(w * scale))
        const dh = Math.max(1, Math.round(h * scale))
        const canvas = document.createElement('canvas')
        canvas.width = dw
        canvas.height = dh
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Görsel sıkıştırma başarısız.'))
          return
        }
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, dw, dh)
        ctx.drawImage(img, 0, 0, dw, dh)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.onerror = () => reject(new Error('Görsel dosyası açılamadı.'))
      img.src = String(reader.result || '')
    }
    reader.onerror = () => reject(new Error('Dosya okunamadı.'))
    reader.readAsDataURL(file)
  })
}
