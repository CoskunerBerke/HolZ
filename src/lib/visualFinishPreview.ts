export interface VisualFinishLayers {
  colorHex: string
  colorOpacity: number
  toneBlendMode: 'multiply' | 'screen' | 'soft-light'
  toneHex: string
  toneOpacity: number
  luminance: number
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim()
  if (clean.length !== 6) return [160, 140, 120]
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  if ([r, g, b].some((v) => Number.isNaN(v))) return [160, 140, 120]
  return [r, g, b]
}

/**
 * Computes physically balanced CSS blend layers from a real swatch hex so
 * clicking Kastamonu Vision 2026 / Fantasy Colors or fabric swatches produces
 * an immediate, natural-looking color & tonal shift on the focused furniture
 * without washing out shadows, highlights, or real room geometry.
 */
export function getFinishVisualLayers(hex: string): VisualFinishLayers {
  const [r, g, b] = parseHexRgb(hex)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  const maxC = Math.max(r, g, b)
  const minC = Math.min(r, g, b)
  const chroma = (maxC - minC) / 255

  // Strong hue tint via color blend mode while preserving photo luminance & texture
  const colorOpacity = chroma > 0.14 ? 0.72 : 0.62

  if (luminance < 0.36) {
    // Rich dark woods, emerald/rosso marbles, anthracite & obsidian
    return {
      colorHex: hex,
      colorOpacity,
      toneBlendMode: 'multiply',
      toneHex: hex,
      toneOpacity: luminance < 0.22 ? 0.44 : 0.34,
      luminance,
    }
  }

  if (luminance > 0.72) {
    // Bright Calacatta marble, travertine, cashmere & pure whites
    return {
      colorHex: hex,
      colorOpacity: 0.56,
      toneBlendMode: 'screen',
      toneHex: hex,
      toneOpacity: luminance > 0.84 ? 0.3 : 0.22,
      luminance,
    }
  }

  // Warm mid-tone oaks, botanical greens, terracotta, taupe & leather
  return {
    colorHex: hex,
    colorOpacity,
    toneBlendMode: 'soft-light',
    toneHex: hex,
    toneOpacity: 0.36,
    luminance,
  }
}
