export type KastamonuCategory = 'ahsap' | 'tas' | 'fantezi' | 'duz'

export type KastamonuSeries = 'Vision 2026' | 'Vision Fantasy Colors'

export interface KastamonuCategoryMeta {
  id: KastamonuCategory
  label: string
  series: KastamonuSeries
}

export interface KastamonuDecor {
  code: string
  name: string
  category: KastamonuCategory
  categoryLabel: string
  surface: string
  series: KastamonuSeries
  image: string
  hex: string
  isNew?: boolean
}

export const KASTAMONU_CATEGORIES: KastamonuCategoryMeta[] = [
  { id: 'ahsap', label: 'Ahşap Renkler', series: 'Vision 2026' },
  { id: 'tas', label: 'Mermer & Taş', series: 'Vision 2026' },
  { id: 'fantezi', label: 'Fantezi · Kumaş & Deri', series: 'Vision Fantasy Colors' },
  { id: 'duz', label: 'Düz Renkler', series: 'Vision 2026' },
]

export const KASTAMONU_DECORS: KastamonuDecor[] = [
  { code: 'A656', name: 'Monet', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · ART', series: 'Vision 2026', image: '/kartela/a656.webp', hex: '#EBE9DD', isNew: true },
  { code: 'A657', name: 'Gaudi', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · ART', series: 'Vision 2026', image: '/kartela/a657.webp', hex: '#C9B89B', isNew: true },
  { code: 'A658', name: 'Klimt', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · ART', series: 'Vision 2026', image: '/kartela/a658.webp', hex: '#A2895F', isNew: true },
  { code: 'A659', name: 'Miro', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · ART', series: 'Vision 2026', image: '/kartela/a659.webp', hex: '#826446', isNew: true },
  { code: 'A660', name: 'Rubens', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · ART', series: 'Vision 2026', image: '/kartela/a660.webp', hex: '#6E5943', isNew: true },
  { code: 'A661', name: 'Matisse', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · ART', series: 'Vision 2026', image: '/kartela/a661.webp', hex: '#6F5242', isNew: true },
  { code: 'A662', name: 'Rembrandt', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · ART', series: 'Vision 2026', image: '/kartela/a662.webp', hex: '#544B46', isNew: true },
  { code: 'A690', name: 'Natural Legna', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · VNR', series: 'Vision 2026', image: '/kartela/a690.webp', hex: '#B69368', isNew: true },
  { code: 'A691', name: 'Caffe Legna', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · VNR', series: 'Vision 2026', image: '/kartela/a691.webp', hex: '#53381D', isNew: true },
  { code: 'A693', name: 'Moka Legna', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · VNR', series: 'Vision 2026', image: '/kartela/a693.webp', hex: '#7D5C3A', isNew: true },
  { code: 'A695', name: 'Milo Legna', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · VNR', series: 'Vision 2026', image: '/kartela/a695.webp', hex: '#775C40', isNew: true },
  { code: 'A447', name: 'Samara', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · CHR', series: 'Vision 2026', image: '/kartela/a447.webp', hex: '#9B8C79' },
  { code: 'A446', name: 'Venüs', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · GRV', series: 'Vision 2026', image: '/kartela/a446.webp', hex: '#40372D' },
  { code: 'A402', name: 'Naturel Meşe', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · FRZ', series: 'Vision 2026', image: '/kartela/a402.webp', hex: '#D5C2A3' },
  { code: 'A424', name: 'Lefkas Meşe', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · FRZ', series: 'Vision 2026', image: '/kartela/a424.webp', hex: '#C3AC8B' },
  { code: 'A842', name: 'Light Sonoma', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · FRZ', series: 'Vision 2026', image: '/kartela/a842.webp', hex: '#B69D85' },
  { code: 'A641', name: 'Bal Meşe', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Meşe · FRZ', series: 'Vision 2026', image: '/kartela/a641.webp', hex: '#DFBC87' },
  { code: 'A378', name: 'Anadolu Ceviz', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Ceviz · NTR', series: 'Vision 2026', image: '/kartela/a378.webp', hex: '#725336' },
  { code: 'A398', name: 'İtalyan Ceviz', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Ceviz · FRZ', series: 'Vision 2026', image: '/kartela/a398.webp', hex: '#766048' },
  { code: 'A303', name: 'N. Kayın 1', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Kayın · VNR', series: 'Vision 2026', image: '/kartela/a303.webp', hex: '#CBA97A' },
  { code: 'A319', name: 'Akçaağaç', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Akçaağaç · VNR', series: 'Vision 2026', image: '/kartela/a319.webp', hex: '#F2E5CB' },
  { code: 'A316', name: 'Wenge', category: 'ahsap', categoryLabel: 'Ahşap Renkler', surface: 'Tropik · VNR', series: 'Vision 2026', image: '/kartela/a316.webp', hex: '#160C06' },
  { code: 'F111', name: 'Verde Marmo', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Mermer · DÜZ', series: 'Vision 2026', image: '/kartela/f111.webp', hex: '#484939', isNew: true },
  { code: 'F112', name: 'Rosso Marmo', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Mermer · DÜZ', series: 'Vision 2026', image: '/kartela/f112.webp', hex: '#4D3C3A', isNew: true },
  { code: 'F113', name: 'Trevi', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Traverten · STN', series: 'Vision 2026', image: '/kartela/f113.webp', hex: '#DACCB8', isNew: true },
  { code: 'F118', name: 'Gaia', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Taş · STN', series: 'Vision 2026', image: '/kartela/f118.webp', hex: '#A6917E', isNew: true },
  { code: 'F255', name: 'Carrara', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Mermer · STN', series: 'Vision 2026', image: '/kartela/f255.webp', hex: '#DCDDD8' },
  { code: 'F256', name: 'Lotus', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Taş · STN', series: 'Vision 2026', image: '/kartela/f256.webp', hex: '#161616' },
  { code: 'F257', name: 'Bermuda', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Taş · STN', series: 'Vision 2026', image: '/kartela/f257.webp', hex: '#B5B4AF' },
  { code: 'F258', name: 'Cosmos', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Taş · STN', series: 'Vision 2026', image: '/kartela/f258.webp', hex: '#493E39' },
  { code: 'F291', name: 'Tunus Mermer', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Mermer · STN', series: 'Vision 2026', image: '/kartela/f291.webp', hex: '#12130E' },
  { code: 'F293', name: 'Belek', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Taş · STN', series: 'Vision 2026', image: '/kartela/f293.webp', hex: '#B29478' },
  { code: 'F297', name: 'Aris Gri', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Beton · NTR', series: 'Vision 2026', image: '/kartela/f297.webp', hex: '#797469' },
  { code: 'F298', name: 'Aris Antrasit', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Beton · NTR', series: 'Vision 2026', image: '/kartela/f298.webp', hex: '#4B4A47' },
  { code: 'F301', name: 'Padova', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Taş · STN', series: 'Vision 2026', image: '/kartela/f301.webp', hex: '#453F40' },
  { code: 'F304', name: 'Calcutta', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Mermer · STN', series: 'Vision 2026', image: '/kartela/f304.webp', hex: '#D7D5CF' },
  { code: 'F310', name: 'Calacatta', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Mermer · STN', series: 'Vision 2026', image: '/kartela/f310.webp', hex: '#ECEDE7' },
  { code: 'F323', name: 'Luanda', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Taş · STN', series: 'Vision 2026', image: '/kartela/f323.webp', hex: '#3F4041' },
  { code: 'F324', name: 'Marmol', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Mermer · STN', series: 'Vision 2026', image: '/kartela/f324.webp', hex: '#9A9A9A' },
  { code: 'F332', name: 'Yenisey', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Taş · STN', series: 'Vision 2026', image: '/kartela/f332.webp', hex: '#DCD5D2' },
  { code: 'F334', name: 'Indus', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Beton · STN', series: 'Vision 2026', image: '/kartela/f334.webp', hex: '#B6A28E' },
  { code: 'F342', name: 'Traverten', category: 'tas', categoryLabel: 'Mermer & Taş', surface: 'Traverten · STN', series: 'Vision 2026', image: '/kartela/f342.webp', hex: '#BBB4A1' },
  { code: 'F114', name: 'Bej Keten', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Tekstil · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f114.webp', hex: '#CBCCBA', isNew: true },
  { code: 'F115', name: 'Kum Keten', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Tekstil · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f115.webp', hex: '#C7C7BB', isNew: true },
  { code: 'F344', name: 'İnci Sofia', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Deri · LTR', series: 'Vision Fantasy Colors', image: '/kartela/f344.webp', hex: '#C6BCB0', isNew: true },
  { code: 'F346', name: 'Cevher Sofia', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Deri · LTR', series: 'Vision Fantasy Colors', image: '/kartela/f346.webp', hex: '#816550', isNew: true },
  { code: 'F236', name: 'Koton Vizon', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Kumaş · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f236.webp', hex: '#ACA298' },
  { code: 'F237', name: 'Koton Latte', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Kumaş · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f237.webp', hex: '#BEAE9F' },
  { code: 'F238', name: 'Trend Gri', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Kumaş · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f238.webp', hex: '#D2CEC5' },
  { code: 'F239', name: 'Trend Bej', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Kumaş · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f239.webp', hex: '#E5DBCA' },
  { code: 'F251', name: 'Vegas Bej', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Kumaş · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f251.webp', hex: '#A28564' },
  { code: 'F254', name: 'Kanvas Krem', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Kumaş · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f254.webp', hex: '#A69687' },
  { code: 'F311', name: 'Jasper', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Fantezi · STN', series: 'Vision Fantasy Colors', image: '/kartela/f311.webp', hex: '#E5E4E2' },
  { code: 'F322', name: 'Spring', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Tekstil · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f322.webp', hex: '#DED2C6' },
  { code: 'F358', name: 'Herat', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Tekstil · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f358.webp', hex: '#BBAFA7' },
  { code: 'F359', name: 'Kaşgar', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Tekstil · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f359.webp', hex: '#514644' },
  { code: 'F360', name: 'Agra', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Tekstil · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f360.webp', hex: '#D7CAC0' },
  { code: 'F361', name: 'Hotan', category: 'fantezi', categoryLabel: 'Fantezi · Kumaş & Deri', surface: 'Tekstil · KMS', series: 'Vision Fantasy Colors', image: '/kartela/f361.webp', hex: '#AD937A' },
  { code: 'D278', name: 'İnci Pembe', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'DÜZ', series: 'Vision 2026', image: '/kartela/d278.webp', hex: '#E0C5BC', isNew: true },
  { code: 'D279', name: 'Botanik', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'HGS', series: 'Vision 2026', image: '/kartela/d279.webp', hex: '#464735', isNew: true },
  { code: 'D280', name: 'Royal Red', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'HGS', series: 'Vision 2026', image: '/kartela/d280.webp', hex: '#381513', isNew: true },
  { code: 'D281', name: 'Golden Bej', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'DÜZ', series: 'Vision 2026', image: '/kartela/d281.webp', hex: '#D0AA7B', isNew: true },
  { code: 'D306', name: 'Mocha Mousse', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'SFT', series: 'Vision 2026', image: '/kartela/d306.webp', hex: '#96796B', isNew: true },
  { code: 'D129', name: 'Lake Beyaz', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'NTR', series: 'Vision 2026', image: '/kartela/d129.webp', hex: '#FFFFFD' },
  { code: 'D152', name: 'Opak Beyaz', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'DÜZ', series: 'Vision 2026', image: '/kartela/d152.webp', hex: '#F7F7F5' },
  { code: 'D160', name: 'Aytaşı', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'NTR / SFT', series: 'Vision 2026', image: '/kartela/d160.webp', hex: '#FFF7EA' },
  { code: 'D264', name: 'Bony', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'PNT', series: 'Vision 2026', image: '/kartela/d264.webp', hex: '#CCC8BC' },
  { code: 'D305', name: 'Duman', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'NTR', series: 'Vision 2026', image: '/kartela/d305.webp', hex: '#BCB4A7' },
  { code: 'D123', name: 'Açık Gri', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'BTE', series: 'Vision 2026', image: '/kartela/d123.webp', hex: '#BFC3C4' },
  { code: 'D141', name: 'Kül Gri', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'SFT', series: 'Vision 2026', image: '/kartela/d141.webp', hex: '#B0B5B8' },
  { code: 'D143', name: 'Antrasit', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'NTR / MGM', series: 'Vision 2026', image: '/kartela/d143.webp', hex: '#535154' },
  { code: 'D107', name: 'Siyah', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'BTE / LTR', series: 'Vision 2026', image: '/kartela/d107.webp', hex: '#0E0E0E' },
  { code: 'D102', name: 'Bej', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'BTE', series: 'Vision 2026', image: '/kartela/d102.webp', hex: '#EDDFCE' },
  { code: 'D140', name: 'Kumtaşı', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'NTR', series: 'Vision 2026', image: '/kartela/d140.webp', hex: '#D4D1C5' },
  { code: 'D122', name: 'Vizon', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'DÜZ / CHR', series: 'Vision 2026', image: '/kartela/d122.webp', hex: '#CFC2B4' },
  { code: 'D218', name: 'Kaşmir', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'NTR', series: 'Vision 2026', image: '/kartela/d218.webp', hex: '#D5CBBF' },
  { code: 'D155', name: 'Almond', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'SFT', series: 'Vision 2026', image: '/kartela/d155.webp', hex: '#C4BAB0' },
  { code: 'D257', name: 'Kaktüs', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'PNT', series: 'Vision 2026', image: '/kartela/d257.webp', hex: '#101E13' },
  { code: 'D259', name: 'Kül Yeşil', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'PNT / SFT', series: 'Vision 2026', image: '/kartela/d259.webp', hex: '#A6AA9B' },
  { code: 'D230', name: 'Pasifik Mavi', category: 'duz', categoryLabel: 'Düz Renkler', surface: 'DÜZ / FLW', series: 'Vision 2026', image: '/kartela/d230.webp', hex: '#384556' },
]

const DECOR_BY_CODE = new Map<string, KastamonuDecor>(
  KASTAMONU_DECORS.map((decor) => [decor.code.toUpperCase(), decor]),
)

function pickDecors(codes: readonly string[]): KastamonuDecor[] {
  return codes
    .map((code) => DECOR_BY_CODE.get(code.toUpperCase()))
    .filter((decor): decor is KastamonuDecor => Boolean(decor))
}

function normalizeCategory(raw: string): string {
  return raw
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim()
}

export function getKastamonuDecorByCode(code: string): KastamonuDecor | undefined {
  return DECOR_BY_CODE.get(code.trim().toUpperCase())
}

/**
 * Returns 6–8 curated official Kastamonu Entegre decors best suited for a
 * given HOLZ furniture piece or catalog category.
 */
export function getRecommendedKastamonuDecors(pieceCategory: string): KastamonuDecor[] {
  const key = normalizeCategory(pieceCategory)

  // Coffee tables, side tables & dining tables -> Visually diverse Ahşap + Mermer/Taş + Renkli Mermer
  if (
    key.includes('sehpa') ||
    key.includes('zigon') ||
    key.includes('yemek') ||
    key.includes('masa') ||
    key.includes('table') ||
    key.includes('dining')
  ) {
    return pickDecors(['A690', 'A691', 'F310', 'F111', 'F112', 'F342', 'D143', 'A378'])
  }

  // Sofas, sectionals, armchairs, beds & headboards -> Visually distinct Kumaş/Deri + Düz Trend + Ahşap
  if (
    key.includes('oturma') ||
    key.includes('kose') ||
    key.includes('koltuk') ||
    key.includes('kanepe') ||
    key.includes('berjer') ||
    key.includes('yatak') ||
    key.includes('baslik') ||
    key.includes('sofa') ||
    key.includes('armchair') ||
    key.includes('bed')
  ) {
    return pickDecors(['F114', 'F236', 'D279', 'D230', 'D280', 'D306', 'F346', 'A690'])
  }

  // TV units, fireplaces, bookcases, dividers, panels, consoles & vanities -> Ahşap + Taş/Mermer + Düz
  if (
    key.includes('tv') ||
    key.includes('somine') ||
    key.includes('kitaplik') ||
    key.includes('vitrin') ||
    key.includes('bolucu') ||
    key.includes('duvar') ||
    key.includes('panel') ||
    key.includes('konsol') ||
    key.includes('console') ||
    key.includes('bookcase') ||
    key.includes('makyaj') ||
    key.includes('depolama') ||
    key.includes('dolap') ||
    key.includes('sifonyer')
  ) {
    return pickDecors(['A690', 'A691', 'F310', 'F111', 'D218', 'D143', 'D279', 'F342'])
  }

  // Lighting & architectural metal accents -> Warm gold, dark wood, emerald marble, obsidian & cream
  if (key.includes('aydinlatma') || key.includes('avize') || key.includes('light')) {
    return pickDecors(['D281', 'A691', 'F111', 'F310', 'D280', 'D107'])
  }

  // Balanced cross-collection default
  return pickDecors(['A690', 'A691', 'F310', 'F111', 'D279', 'D230', 'F342', 'D143'])
}
