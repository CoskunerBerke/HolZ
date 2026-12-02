import * as THREE from 'three'

export interface MaterialTextureSet {
  walnutMap: THREE.CanvasTexture
  walnutBump: THREE.CanvasTexture
  marbleFloorMap: THREE.CanvasTexture
  fabricBump: THREE.CanvasTexture
  leatherBump: THREE.CanvasTexture
  travertineMap: THREE.CanvasTexture
  travertineBump: THREE.CanvasTexture
  circularRugMap: THREE.CanvasTexture
  marbleRugMap: THREE.CanvasTexture
}

let cachedTextures: MaterialTextureSet | null = null

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  return { canvas, ctx }
}

function toTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.anisotropy = 8
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace
  tex.needsUpdate = true
  return tex
}

/** Rich natural American walnut wood grain + bump map */
function createWalnutTextures() {
  const { canvas, ctx } = makeCanvas(512, 512)
  const { canvas: bumpC, ctx: bCtx } = makeCanvas(512, 512)

  ctx.fillStyle = '#6B472C'
  ctx.fillRect(0, 0, 512, 512)
  bCtx.fillStyle = '#808080'
  bCtx.fillRect(0, 0, 512, 512)

  for (let y = 0; y < 512; y++) {
    const wave =
      Math.sin(y * 0.055) * 14 +
      Math.sin(y * 0.14 + 1.2) * 5 +
      Math.cos(y * 0.022) * 18
    const tone = Math.sin((y + wave) * 0.24)
    const r = Math.round(108 + tone * 20)
    const g = Math.round(72 + tone * 14)
    const b = Math.round(44 + tone * 9)
    ctx.fillStyle = `rgb(${r},${g},${b})`
    ctx.fillRect(0, y, 512, 1.5)

    const bv = Math.round(128 + tone * 28)
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`
    bCtx.fillRect(0, y, 512, 1.5)
  }

  // Subtle fine horizontal wood pores & dark streaks
  for (let i = 0; i < 420; i++) {
    const x = (i * 197) % 512
    const y = (i * 83) % 512
    const len = 35 + ((i * 29) % 110)
    ctx.fillStyle = i % 3 === 0 ? 'rgba(38, 22, 12, 0.24)' : 'rgba(154, 112, 74, 0.16)'
    ctx.fillRect(x, y, len, 1.2)
    bCtx.fillStyle = 'rgba(70,70,70,0.28)'
    bCtx.fillRect(x, y, len, 1.2)
  }

  return {
    walnutMap: toTexture(canvas, 2, 1, true),
    walnutBump: toTexture(bumpC, 2, 1, false),
  }
}

/** Polished Calacatta marble showroom floor tiles with subtle veins & grout */
function createMarbleFloorTexture() {
  const { canvas, ctx } = makeCanvas(1024, 1024)
  ctx.fillStyle = '#EAE6DF'
  ctx.fillRect(0, 0, 1024, 1024)

  // Soft cloudy marble mineral variation
  for (let i = 0; i < 45; i++) {
    const cx = (i * 251) % 1024
    const cy = (i * 397) % 1024
    const rad = 110 + ((i * 73) % 180)
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, rad)
    grad.addColorStop(0, i % 2 === 0 ? 'rgba(218,213,205,0.26)' : 'rgba(250,248,244,0.3)')
    grad.addColorStop(1, 'rgba(234,230,223,0)')
    ctx.fillStyle = grad
    ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2)
  }

  // Delicate Calacatta veins
  for (let v = 0; v < 24; v++) {
    ctx.beginPath()
    let x = (v * 173) % 1024
    let y = (v * 97) % 1024
    ctx.moveTo(x, y)
    for (let s = 0; s < 14; s++) {
      x += 45 + Math.sin(v + s) * 28
      y += 28 + Math.cos(v * 1.4 + s) * 24
      ctx.lineTo(x, y)
    }
    ctx.strokeStyle = v % 3 === 0 ? 'rgba(130,124,116,0.22)' : 'rgba(165,158,148,0.16)'
    ctx.lineWidth = v % 4 === 0 ? 2.4 : 1.1
    ctx.stroke()
  }

  // Crisp 2x2 architectural tile grout grid (512px slabs)
  ctx.strokeStyle = 'rgba(125,120,112,0.26)'
  ctx.lineWidth = 2
  ctx.strokeRect(1, 1, 510, 510)
  ctx.strokeRect(513, 1, 510, 510)
  ctx.strokeRect(1, 513, 510, 510)
  ctx.strokeRect(513, 513, 510, 510)

  return toTexture(canvas, 6, 6, true)
}

/** Fine woven bouclé / linen fabric micro-bump texture */
function createFabricBumpTexture() {
  const { canvas, ctx } = makeCanvas(256, 256)
  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, 256, 256)

  for (let y = 0; y < 256; y += 3) {
    for (let x = 0; x < 256; x += 3) {
      const alt = ((x + y) / 3) % 2 === 0
      const jitter = ((x * 37 + y * 91) % 26) - 13
      const v = Math.max(40, Math.min(220, (alt ? 148 : 106) + jitter))
      ctx.fillStyle = `rgb(${v},${v},${v})`
      ctx.fillRect(x, y, 2, 2)
    }
  }
  return toTexture(canvas, 8, 8, false)
}

/** Fine pebbled full-grain leather bump texture */
function createLeatherBumpTexture() {
  const { canvas, ctx } = makeCanvas(256, 256)
  ctx.fillStyle = '#7E7E7E'
  ctx.fillRect(0, 0, 256, 256)

  for (let i = 0; i < 2400; i++) {
    const x = (i * 131 + (i % 17) * 7) % 256
    const y = (i * 89 + (i % 13) * 11) % 256
    const r = 1.2 + (i % 3) * 0.55
    const shade = i % 2 === 0 ? 150 : 104
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.5)`
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  return toTexture(canvas, 5, 5, false)
}

/** Natural sedimentary travertine stone strata + porous bump map */
function createTravertineTextures() {
  const { canvas, ctx } = makeCanvas(512, 512)
  const { canvas: bumpC, ctx: bCtx } = makeCanvas(512, 512)

  ctx.fillStyle = '#C7BCB0'
  ctx.fillRect(0, 0, 512, 512)
  bCtx.fillStyle = '#888888'
  bCtx.fillRect(0, 0, 512, 512)

  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.08) * 10 + Math.cos(y * 0.21) * 6
    const r = Math.round(192 + wave)
    const g = Math.round(180 + wave * 0.9)
    const b = Math.round(166 + wave * 0.8)
    ctx.fillStyle = `rgb(${r},${g},${b})`
    ctx.fillRect(0, y, 512, 2)
  }

  for (let i = 0; i < 650; i++) {
    const x = (i * 211) % 512
    const y = (i * 71) % 512
    const w = 6 + (i % 24)
    const h = 1.5 + (i % 3)
    ctx.fillStyle = i % 4 === 0 ? 'rgba(95,85,74,0.34)' : 'rgba(232,224,212,0.28)'
    ctx.fillRect(x, y, w, h)
    bCtx.fillStyle = i % 4 === 0 ? 'rgba(30,30,30,0.65)' : 'rgba(180,180,180,0.35)'
    bCtx.fillRect(x, y, w, h)
  }

  return {
    travertineMap: toTexture(canvas, 2, 1, true),
    travertineBump: toTexture(bumpC, 2, 1, false),
  }
}

/** Iconic Holz showroom circular dark charcoal & champagne geometric rug */
function createCircularRugTexture() {
  const { canvas, ctx } = makeCanvas(512, 512)
  ctx.fillStyle = '#242429'
  ctx.fillRect(0, 0, 512, 512)

  // Organic hand-tufted wool pile texture (pseudo-random, no grid artifacts)
  let seed = 1337
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  for (let i = 0; i < 9000; i++) {
    const x = Math.floor(rand() * 512)
    const y = Math.floor(rand() * 512)
    const bright = rand() > 0.5
    ctx.fillStyle = bright ? 'rgba(255,250,242,0.032)' : 'rgba(0,0,0,0.065)'
    ctx.fillRect(x, y, 2, 2)
  }

  // Soft radial studio depth vignette on rug
  const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 256)
  grad.addColorStop(0, 'rgba(255,255,255,0.04)')
  grad.addColorStop(1, 'rgba(0,0,0,0.2)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 512, 512)

  // Champagne architectural concentric geometric border
  ctx.strokeStyle = '#C2B7A6'
  ctx.lineWidth = 14
  ctx.beginPath()
  ctx.arc(256, 256, 206, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = '#313138'
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.arc(256, 256, 186, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(194,183,166,0.68)'
  ctx.lineWidth = 4.5
  ctx.beginPath()
  ctx.arc(256, 256, 174, 0, Math.PI * 2)
  ctx.stroke()

  return toTexture(canvas, 1, 1, true)
}

/** Black Nero Marquina veined marble salon rug (under cognac sofa zone) */
function createMarbleRugTexture() {
  const { canvas, ctx } = makeCanvas(512, 512)
  ctx.fillStyle = '#18181A'
  ctx.fillRect(0, 0, 512, 512)

  for (let v = 0; v < 28; v++) {
    ctx.beginPath()
    let x = (v * 149) % 512
    let y = (v * 83) % 512
    ctx.moveTo(x, y)
    for (let s = 0; s < 10; s++) {
      x += 34 + Math.sin(v * 1.7 + s) * 26
      y += 26 + Math.cos(v + s * 1.3) * 22
      ctx.lineTo(x, y)
    }
    ctx.strokeStyle = v % 3 === 0 ? 'rgba(225,222,216,0.34)' : 'rgba(181,142,99,0.22)'
    ctx.lineWidth = v % 4 === 0 ? 2.2 : 1.1
    ctx.stroke()
  }

  return toTexture(canvas, 1, 1, true)
}

export function getShowroomTextures(): MaterialTextureSet {
  if (cachedTextures) return cachedTextures
  const { walnutMap, walnutBump } = createWalnutTextures()
  const { travertineMap, travertineBump } = createTravertineTextures()
  cachedTextures = {
    walnutMap,
    walnutBump,
    marbleFloorMap: createMarbleFloorTexture(),
    fabricBump: createFabricBumpTexture(),
    leatherBump: createLeatherBumpTexture(),
    travertineMap,
    travertineBump,
    circularRugMap: createCircularRugTexture(),
    marbleRugMap: createMarbleRugTexture(),
  }
  return cachedTextures
}
