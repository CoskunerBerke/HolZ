export type FurnitureModelKey =
  | 'siena'
  | 'vega'
  | 'nero'
  | 'prisma'
  | 'milano'
  | 'aurelia'
  | 'forma'
  | 'vetroPietra'

export type ProductCategory = 'oturma' | 'yemek-tv' | 'sehpa-aydinlatma'

export interface MaterialSwatch {
  name: string
  hex: string
}

export interface Product {
  id: string
  number: string
  modelKey: FurnitureModelKey
  category: ProductCategory
  collection: string
  name: string
  price: string
  tagline: string
  description: string
  dimensions: string
  materials: string
  specs: string[]
  swatches: MaterialSwatch[]
  /** Transparent PNG render of the real-time 3D model (3/4 view) */
  render: string
  /** Second render angle shown on hover */
  renderHover: string
  /** Soft card background colour */
  tint: string
}

export interface PillarItem {
  number: string
  title: string
  description: string
}

export interface ReviewItem {
  id: string
  author: string
  rating: number
  date: string
  text: string
  translation?: string
}

export interface GalleryTile {
  id: string
  number: string
  title: string
  subtitle: string
  render: string
  tone: 'sand' | 'charcoal' | 'stone' | 'bronze'
}

export const CATEGORY_FILTERS: { id: 'tumu' | ProductCategory; label: string }[] = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'oturma', label: 'Oturma Grupları' },
  { id: 'yemek-tv', label: 'Yemek & TV' },
  { id: 'sehpa-aydinlatma', label: 'Sehpa & Aydınlatma' },
]

export const HERO_SWATCHES: MaterialSwatch[] = [
  { name: 'Krem Bukle', hex: '#FFFFFF' },
  { name: 'Taş Keten', hex: '#E3DACB' },
  { name: 'Vizon Nubuk', hex: '#C4B3A2' },
  { name: 'Antrasit', hex: '#8E9199' },
]

export const MARQUEE_ITEMS = [
  'Masif Ceviz',
  'Hakiki Deri',
  'Doğal Traverten',
  'Fırçalı Pirinç',
  'Füme Cam',
  'Özel Ölçü Üretim',
  'Ankara Siteler',
]

export const MATERIAL_SWATCHES = [
  { name: 'Masif Ceviz', note: 'Hareli, yağlı cila', texture: '/textures/real-walnut-wood-map.jpg' },
  { name: 'Dokuma Bukle', note: 'Leke tutmayan ithal kumaş', texture: '/textures/real-cream-boucle-map.jpg' },
  { name: 'Konyak Deri', note: 'Hakiki, pigmentli', texture: '/textures/real-cognac-leather-map.jpg' },
  { name: 'Doğal Traverten', note: 'Blok taş, cilasız', texture: '/textures/real-travertine-map.jpg' },
]

export const PRODUCTS: Product[] = [
  {
    id: 'siena',
    number: '01',
    modelKey: 'siena',
    category: 'oturma',
    collection: 'Oturma Grubu',
    name: 'Siena Üçlü Koltuk',
    price: '₺148.500',
    tagline: 'Masif ceviz baza, kapitone oturum.',
    description:
      'Tek parça masif ceviz alt kasa üzerinde üç ayrı kapitone minder, geniş kolçaklar ve el dikişi biyeli yastıklarla Holz Concept’in imza koltuğu.',
    dimensions: '250 × 100 × 75 cm · Oturum yüksekliği 44 cm',
    materials: 'Masif ceviz baza · Dokuma krem kumaş · Hakiki deri bel yastığı · Bronz ayak',
    specs: [
      'Salon ölçünüze göre en ve derinlik değiştirilebilir',
      'Kumaş ve deri kartelasından seçim yapılabilir',
      'Masif ceviz veya meşe baza seçeneği',
      'Ankara içi teslimat ve montaj dahil',
    ],
    swatches: [
      { name: 'Krem Bukle', hex: '#FFFFFF' },
      { name: 'Taş Keten', hex: '#E3DACB' },
      { name: 'Vizon Nubuk', hex: '#C4B3A2' },
      { name: 'Antrasit', hex: '#8E9199' },
    ],
    render: '/renders/siena-three.webp',
    renderHover: '/renders/siena-front.webp',
    tint: '#E9E2D6',
  },
  {
    id: 'vega',
    number: '02',
    modelKey: 'vega',
    category: 'oturma',
    collection: 'Oturma Grubu',
    name: 'Vega Antrasit Koltuk',
    price: '₺156.000',
    tagline: 'Antrasit nubuk, derin oturum.',
    description:
      'Antrasit dokulu kumaş, masif ahşap baza ve taba deri yastığıyla derin oturumlu modern üçlü koltuk.',
    dimensions: '250 × 100 × 75 cm',
    materials: 'Antrasit nubuk · Masif ceviz baza · Taba deri yastık',
    specs: [
      'Üçlü veya köşe modüler',
      'Nubuk, keten ve bukle kartelası',
      'Masif baza',
      'Yerinde kurulum',
    ],
    swatches: [
      { name: 'Antrasit', hex: '#8E9199' },
      { name: 'Grafit', hex: '#6A6D74' },
      { name: 'Sıcak Gri', hex: '#B9B4AB' },
      { name: 'Krem', hex: '#FFFFFF' },
    ],
    render: '/renders/vega-three.webp',
    renderHover: '/renders/vega-front.webp',
    tint: '#DAD6CE',
  },
  {
    id: 'aurelia',
    number: '03',
    modelKey: 'aurelia',
    category: 'yemek-tv',
    collection: 'Yemek Odası',
    name: 'Aurelia Oval Yemek Masası',
    price: '₺134.500',
    tagline: 'Heykelsi kaide, sarıcı sandalyeler.',
    description:
      'Yumuşak oval tabla, çift sütun kaide ve sırt sarımlı altı sandalyeyle eksiksiz bir yemek alanı.',
    dimensions: '225 × 108 × 76 cm · 6–8 kişilik',
    materials: 'Mat espresso tabla · Silindir kaide · Bukle ve deri sandalye',
    specs: [
      '6, 8 ve 10 kişilik ölçü seçenekleri',
      'Çizilmeye dirençli yüzey',
      'Bukle veya deri sandalye kombinasyonu',
      'Uyumlu konsol üretimi',
    ],
    swatches: [
      { name: 'Krem Bukle', hex: '#F3EEE6' },
      { name: 'Taş Gri', hex: '#C6C1B8' },
      { name: 'Vizon', hex: '#A99C8E' },
    ],
    render: '/renders/aurelia-three.webp',
    renderHover: '/renders/aurelia-side.webp',
    tint: '#DDD6CA',
  },
  {
    id: 'forma',
    number: '04',
    modelKey: 'forma',
    category: 'yemek-tv',
    collection: 'TV Ünitesi',
    name: 'Forma TV & Duvar Sistemi',
    price: '₺96.000',
    tagline: 'Duvarınızın ölçüsüne üretilir.',
    description:
      'TV paneli, ışıklı sergileme nişleri ve füme cam vitrini tek bir mimari duvarda birleştiren özel ölçü sistem.',
    dimensions: '440 × 44 × 264 cm · Duvara özel',
    materials: 'Taş gri mat lake · Çıtalı pano · Füme cam · Sıcak LED',
    specs: [
      'Duvar ölçüsüne birebir üretim',
      'Gizli kablo kanalı',
      'LED aydınlatmalı niş raflar',
      'Yumuşak kapanışlı kapaklar',
    ],
    swatches: [
      { name: 'Taş Gri', hex: '#7F807A' },
      { name: 'Kaşmir', hex: '#B2AA9E' },
      { name: 'Antrasit', hex: '#3D3E40' },
    ],
    render: '/renders/forma-front.webp',
    renderHover: '/renders/forma-three.webp',
    tint: '#E6E0D5',
  },
  {
    id: 'nero',
    number: '05',
    modelKey: 'nero',
    category: 'sehpa-aydinlatma',
    collection: 'Orta Sehpa',
    name: 'Nero Üçlü Orta Sehpa',
    price: '₺44.800',
    tagline: 'Kademeli ceviz tablalar.',
    description:
      'İç içe geçen organik köşeli ceviz tablalar ve tamamlayıcı yan modülüyle geniş salonlar için merkez sehpa.',
    dimensions: '142 × 138 × 36 cm · 3 parça',
    materials: 'Hareli ceviz kaplama · Mat antrasit lake · Deri sunum tablası',
    specs: [
      'Ceviz veya meşe kaplama',
      'Kademeli üç parçalı set',
      'Salon ölçüsüne göre uyarlanır',
      'Deri veya cam tabla seçeneği',
    ],
    swatches: [
      { name: 'Doğal Ceviz', hex: '#FFFFFF' },
      { name: 'Füme Ceviz', hex: '#9A7A62' },
      { name: 'Sıcak Meşe', hex: '#E8CBA6' },
    ],
    render: '/renders/nero-three.webp',
    renderHover: '/renders/nero-low.webp',
    tint: '#E9E1D3',
  },
  {
    id: 'prisma',
    number: '06',
    modelKey: 'prisma',
    category: 'sehpa-aydinlatma',
    collection: 'Aydınlatma',
    name: 'Prisma Pirinç Avize',
    price: '₺32.500',
    tagline: 'Delikli pirinç kafes, sıcak ışık.',
    description:
      'Dört kademeli geometrik prizma gövdesiyle yüksek tavanlı salonlara sıcak ışık gölgeleri veren sarkıt avize.',
    dimensions: 'Ø 76 × 185 cm · Boy ayarlanabilir',
    materials: 'El işçiliği pirinç kafes · 2700K sıcak ışık',
    specs: [
      'Tavan yüksekliğine göre boy ayarı',
      'Fırçalı pirinç veya bronz kaplama',
      'Dimmer uyumlu',
      'Yerinde montaj',
    ],
    swatches: [
      { name: 'Pirinç', hex: '#D4AF6A' },
      { name: 'Bronz', hex: '#9E7B4F' },
      { name: 'Şampanya', hex: '#E3C892' },
    ],
    render: '/renders/prisma-front.webp',
    renderHover: '/renders/prisma-three.webp',
    tint: '#E0D8CB',
  },
  {
    id: 'vetro',
    number: '07',
    modelKey: 'vetroPietra',
    category: 'sehpa-aydinlatma',
    collection: 'Yan Sehpa',
    name: 'Vetro & Pietra Yan Sehpa',
    price: '₺49.200',
    tagline: 'Füme cam, deri askı, traverten.',
    description:
      'Deri dergilik askılı füme cam yan sehpa ile ikili doğal traverten silindir sehpanın birlikte sunulduğu set.',
    dimensions: 'Vetro 72 × 40 × 55 cm · Pietra Ø 52 ve Ø 46 cm',
    materials: 'Temperli füme cam · Hakiki deri askı · Doğal traverten',
    specs: [
      'Stoktan hızlı teslimat',
      'Deri rengi seçilebilir',
      'Blok traverten',
      'Set veya tek parça satış',
    ],
    swatches: [
      { name: 'Konyak', hex: '#D6996A' },
      { name: 'Espresso', hex: '#7A543E' },
      { name: 'Siyah', hex: '#404044' },
    ],
    render: '/renders/vetro-three.webp',
    renderHover: '/renders/vetro-front.webp',
    tint: '#E7DFD2',
  },
]

export const GALLERY_TILES: GalleryTile[] = [
  {
    id: 'g1',
    number: '01',
    title: 'Siena Salon',
    subtitle: 'Masif ceviz baza, kapitone minderler ve bronz ayaklar',
    render: '/renders/siena-front.webp',
    tone: 'sand',
  },
  {
    id: 'g2',
    number: '02',
    title: 'Aurelia Yemek Odası',
    subtitle: 'Oval tabla, çift kaide ve sarıcı sandalyeler',
    render: '/renders/aurelia-side.webp',
    tone: 'charcoal',
  },
  {
    id: 'g3',
    number: '03',
    title: 'Forma Duvar Sistemi',
    subtitle: 'Çıtalı pano, ışıklı nişler ve füme cam vitrin',
    render: '/renders/forma-three.webp',
    tone: 'stone',
  },
  {
    id: 'g4',
    number: '04',
    title: 'Prisma Aydınlatma',
    subtitle: 'Delikli pirinç prizmalar ve sıcak ışık',
    render: '/renders/prisma-three.webp',
    tone: 'bronze',
  },
]
