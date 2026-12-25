/**
 * HOLZ — Gerçek Randevu, Özel Ölçü Teklif & Referans Fotoğraf Bildirim API'si
 *
 * Özellikler:
 *  - Türkiye telefon numarası doğrulama (+90 normalizasyonu, geçersiz metin/kısa numara engeli)
 *  - Çoklu ürün teklif listesi ("Hayalimdeki Oda") + müşteri referans fotoğrafı (<= 3.2 MB)
 *  - IP tabanlı spam hız limiti (15 dk / maks 8 talep) + honeypot alan kontrolü
 *  - Çoklu teslimat kanalı:
 *      1) Telegram Bot (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`) — fotoğraf dahil anında bildirim!
 *      2) Resend E-posta (`RESEND_API_KEY` + `LEAD_TO_EMAIL`) — ekli fotoğraf ile kurumsal e-posta!
 *      3) Özel CRM / Webhook (`LEAD_WEBHOOK_URL`) — JSON POST!
 *  - Sunucu kanalı henüz bağlı değilse ASLA sahte "alındı" yanıtı üretmez;
 *    `delivered: false, mode: 'whatsapp_handoff'` döner ki arayüz müşteriyi dürüstçe WhatsApp'a aktarabilsin.
 */

import crypto from 'node:crypto'

const MAX_IMAGE_DATAURL_LEN = 4_400_000 // ~3.2 MB base64 görsel
const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX_REQ = 8

function getRateMap() {
  if (!globalThis.__holzInquiryRates) {
    globalThis.__holzInquiryRates = new Map()
  }
  return globalThis.__holzInquiryRates
}

function getClientIp(req) {
  const h = req?.headers || {}
  const raw =
    (process.env.VERCEL
      ? h['x-vercel-forwarded-for'] || h['x-real-ip']
      : req?.socket?.remoteAddress) || 'unknown'
  return String(Array.isArray(raw) ? raw[0] : raw)
    .split(',')[0]
    .trim()
    .slice(0, 64)
}

function checkRateLimit(ip) {
  const map = getRateMap()
  const now = Date.now()
  const prev = (map.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS)
  if (prev.length >= RATE_MAX_REQ) {
    map.set(ip, prev)
    return false
  }
  prev.push(now)
  map.set(ip, prev)
  return true
}

function isAllowedOrigin(req) {
  if (!process.env.VERCEL) return true
  const fetchSite = String(req?.headers?.['sec-fetch-site'] || '').toLowerCase()
  if (fetchSite === 'cross-site') return false
  const origin = String(req?.headers?.origin || '').trim()
  const reqHost = String(req?.headers?.['x-forwarded-host'] || req?.headers?.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
  if (!origin) return fetchSite === 'same-origin'
  try {
    const u = new URL(origin)
    if (reqHost && u.host.toLowerCase() === reqHost) return true
    if (u.protocol === 'https:' && (u.hostname.endsWith('.vercel.app') || u.hostname.includes('holz'))) {
      return true
    }
  } catch {
    return false
  }
  return false
}

export function normalizeTurkishPhone(raw) {
  const digits = String(raw || '').replace(/\D+/g, '')
  let ten = digits
  if (ten.startsWith('0090') && ten.length === 14) ten = ten.slice(4)
  else if (ten.startsWith('90') && ten.length === 12) ten = ten.slice(2)
  else if (ten.startsWith('0') && ten.length === 11) ten = ten.slice(1)

  if (!/^[23458]\d{9}$/.test(ten)) {
    return null
  }
  return {
    e164: `+90${ten}`,
    formatted: `0${ten.slice(0, 3)} ${ten.slice(3, 6)} ${ten.slice(6, 8)} ${ten.slice(8, 10)}`,
  }
}

function sanitizeSafeHttpsUrl(raw) {
  const s = String(raw || '').trim()
  if (!s) return ''
  try {
    const u = new URL(s)
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return ''
    return u.toString().slice(0, 500)
  } catch {
    return ''
  }
}

function parseDataUrlImage(raw) {
  if (typeof raw !== 'string') return null
  const s = raw.trim()
  if (!s || s.length > MAX_IMAGE_DATAURL_LEN) return null
  const m = s.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=\r\n]+)$/i)
  if (!m) return null
  const mime = m[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : m[1].toLowerCase()
  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg'
  const buffer = Buffer.from(m[2], 'base64')
  if (buffer.length < 128 || buffer.length > 3_400_000) return null
  return { mime, ext, buffer, base64: m[2] }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function makeInquiryId() {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(-2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase()
  return `HLZ-${ymd}-${rand}`
}

async function deliverTelegram(lead, imageObj) {
  const token = String(process.env.TELEGRAM_BOT_TOKEN || '').trim()
  const chatId = String(process.env.TELEGRAM_CHAT_ID || '').trim()
  if (!token || !chatId) return false

  const lines = [
    `<b>Yeni HOLZ Talebi · ${escapeHtml(lead.inquiryId)}</b>`,
    `<b>Müşteri:</b> ${escapeHtml(lead.name)}`,
    `<b>Telefon:</b> ${escapeHtml(lead.phoneFormatted)} (${escapeHtml(lead.phoneE164)})`,
  ]
  if (lead.items.length > 0) {
    lines.push('<b>Seçilen Parçalar:</b>')
    for (const item of lead.items) {
      lines.push(`• ${escapeHtml(item)}`)
    }
  }
  if (lead.referenceUrl) {
    lines.push(`<b>Referans Bağlantısı:</b> ${escapeHtml(lead.referenceUrl)}`)
  }
  if (lead.message) {
    lines.push(`<b>Not:</b> ${escapeHtml(lead.message)}`)
  }

  const msgResp = await fetch(`https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: lines.join('\n'),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(10000),
  })
  if (!msgResp.ok) return false

  if (imageObj) {
    try {
      const form = new FormData()
      form.append('chat_id', chatId)
      form.append('caption', `${lead.inquiryId} · ${lead.name} — Referans Fotoğraf`)
      form.append(
        'photo',
        new Blob([imageObj.buffer], { type: imageObj.mime }),
        `${lead.inquiryId}.${imageObj.ext}`
      )
      await fetch(`https://api.telegram.org/bot${encodeURIComponent(token)}/sendPhoto`, {
        method: 'POST',
        body: form,
        signal: AbortSignal.timeout(15000),
      })
    } catch {
      /* Metin talebi ulaştı, fotoğraf gönderimi ikincil */
    }
  }
  return true
}

async function deliverResend(lead, imageObj) {
  const apiKey = String(process.env.RESEND_API_KEY || '').trim()
  const toEmail = String(process.env.LEAD_TO_EMAIL || '').trim()
  if (!apiKey || !toEmail) return false
  const fromEmail =
    String(process.env.LEAD_FROM_EMAIL || '').trim() || 'HOLZ <onboarding@resend.dev>'

  const itemsHtml =
    lead.items.length > 0
      ? `<ul>${lead.items.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>`
      : '<p>Belirtilmedi</p>'

  const payload = {
    from: fromEmail,
    to: toEmail.split(',').map((s) => s.trim()).filter(Boolean),
    subject: `Yeni HOLZ Talebi [${lead.inquiryId}] — ${lead.name}`,
    html: `
      <h2>Yeni Showroom &amp; Özel Üretim Talebi (${escapeHtml(lead.inquiryId)})</h2>
      <p><strong>Ad Soyad:</strong> ${escapeHtml(lead.name)}</p>
      <p><strong>Telefon:</strong> ${escapeHtml(lead.phoneFormatted)} (${escapeHtml(lead.phoneE164)})</p>
      <p><strong>Seçilen Parçalar:</strong></p>
      ${itemsHtml}
      ${lead.referenceUrl ? `<p><strong>Referans Bağlantısı:</strong> ${escapeHtml(lead.referenceUrl)}</p>` : ''}
      <p><strong>Mesaj / Ölçü Notu:</strong><br/>${escapeHtml(lead.message || '—').replace(/\n/g, '<br/>')}</p>
    `,
    ...(imageObj
      ? {
          attachments: [
            {
              filename: `${lead.inquiryId}.${imageObj.ext}`,
              content: imageObj.base64,
            },
          ],
        }
      : {}),
  }

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(12000),
  })
  return r.ok
}

async function deliverWebhook(lead, imageObj) {
  const url = String(process.env.LEAD_WEBHOOK_URL || '').trim()
  if (!url) return false
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...lead,
      hasReferenceImage: Boolean(imageObj),
      referenceImageDataUrl: imageObj ? `data:${imageObj.mime};base64,${imageObj.base64}` : null,
    }),
    signal: AbortSignal.timeout(10000),
  })
  return r.ok
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, private')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS')
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS')
    return res.status(405).json({ ok: false, error: 'Yalnızca POST isteği desteklenir.' })
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ ok: false, error: 'Yetkisiz kaynak (Origin).' })
  }

  const ip = getClientIp(req)
  if (!checkRateLimit(ip)) {
    return res.status(429).json({
      ok: false,
      error: 'Kısa sürede çok fazla talep gönderildi. Lütfen birkaç dakika sonra tekrar deneyin.',
    })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ ok: false, error: 'Geçersiz JSON verisi.' })
    }
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ ok: false, error: 'Talep verisi okunamadı.' })
  }

  // Honeypot anti-bot check
  if (String(body.website || '').trim()) {
    return res.status(200).json({
      ok: true,
      delivered: true,
      inquiryId: makeInquiryId(),
      mode: 'server_delivered',
    })
  }

  const name = String(body.name || '').trim().slice(0, 100)
  if (name.length < 2) {
    return res.status(400).json({ ok: false, error: 'Lütfen adınızı ve soyadınızı eksiksiz yazın.' })
  }

  const normalizedPhone = normalizeTurkishPhone(body.phone)
  if (!normalizedPhone) {
    return res.status(400).json({
      ok: false,
      error: 'Lütfen geçerli bir Türkiye telefon numarası girin (örn. 0532 000 00 00 veya 0312 ...).',
    })
  }

  const message = String(body.message || '').trim().slice(0, 2500)
  const referenceUrl = sanitizeSafeHttpsUrl(body.referenceUrl || body.pinterestUrl)
  const items = Array.isArray(body.items)
    ? body.items
        .map((x) => String(x || '').trim().slice(0, 220))
        .filter(Boolean)
        .slice(0, 12)
    : []

  let imageObj = null
  if (body.referenceImageDataUrl) {
    imageObj = parseDataUrlImage(body.referenceImageDataUrl)
    if (!imageObj) {
      return res.status(400).json({
        ok: false,
        error: 'Referans fotoğraf formatı geçersiz veya boyut sınırı (3 MB) aşıldı.',
      })
    }
  }

  const inquiryId = makeInquiryId()
  const lead = {
    inquiryId,
    createdAt: new Date().toISOString(),
    name,
    phoneE164: normalizedPhone.e164,
    phoneFormatted: normalizedPhone.formatted,
    items,
    referenceUrl,
    message,
  }

  const channels = []
  const results = await Promise.allSettled([
    deliverTelegram(lead, imageObj).then((ok) => ok && channels.push('telegram')),
    deliverResend(lead, imageObj).then((ok) => ok && channels.push('email')),
    deliverWebhook(lead, imageObj).then((ok) => ok && channels.push('webhook')),
  ])
  void results

  const delivered = channels.length > 0
  return res.status(200).json({
    ok: true,
    inquiryId,
    delivered,
    channels,
    mode: delivered ? 'server_delivered' : 'whatsapp_handoff',
    photoDelivered: delivered && Boolean(imageObj),
  })
}
