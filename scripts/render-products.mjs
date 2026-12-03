// Renders transparent PNG product images from the real-time 3D scene (headless Edge).
// Usage: node scripts/render-products.mjs [modelKey ...]
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const BASE = process.env.RENDER_BASE ?? 'http://127.0.0.1:5173'
const OUT = new URL('../public/renders/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
mkdirSync(decodeURIComponent(OUT), { recursive: true })

const JOBS = [
  { key: 'siena', view: 'three', name: 'siena-three' },
  { key: 'siena', view: 'front', name: 'siena-front' },
  { key: 'vega', view: 'three', name: 'vega-three' },
  { key: 'vega', view: 'front', name: 'vega-front' },
  { key: 'nero', view: 'three', name: 'nero-three' },
  { key: 'nero', view: 'low', name: 'nero-low' },
  { key: 'prisma', view: 'front', name: 'prisma-front' },
  { key: 'prisma', view: 'three', name: 'prisma-three' },
  { key: 'aurelia', view: 'three', name: 'aurelia-three' },
  { key: 'aurelia', view: 'side', name: 'aurelia-side' },
  { key: 'forma', view: 'front', name: 'forma-front' },
  { key: 'forma', view: 'three', name: 'forma-three' },
  { key: 'vetroPietra', view: 'three', name: 'vetro-three' },
  { key: 'vetroPietra', view: 'front', name: 'vetro-front' },
]

const only = process.argv.slice(2)
const jobs = only.length ? JOBS.filter((j) => only.includes(j.key) || only.includes(j.name)) : JOBS

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: [
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    '--enable-webgl',
    '--hide-scrollbars',
  ],
})

for (const job of jobs) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1100, height: 825, deviceScaleFactor: 1.5 })
  const qs = new URLSearchParams({ render: job.key, view: job.view })
  if (job.color) qs.set('color', job.color)
  const url = `${BASE}/?${qs.toString()}`
  page.on('pageerror', (e) => console.log('  pageerror:', e.message))
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 120000 })
  await page.waitForFunction('window.__RENDER_READY === true', { timeout: 120000 })
  await new Promise((r) => setTimeout(r, 600))
  const file = decodeURIComponent(OUT) + `${job.name}.png`
  await page.screenshot({ path: file, omitBackground: true })
  console.log('rendered', job.name)
  await page.close()
}

await browser.close()
