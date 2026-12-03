export type ProductCategory = 'oturma' | 'yemek-tv' | 'sehpa-aydinlatma'

export interface MaterialSwatch {
  name: string
  hex: string
}

export interface ProductImage {
  src: string
  label: string
}

export interface Product {
  id: string
  number: string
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
  /** Primary photorealistic studio catalog render */
  render: string
  /** Secondary architectural interior / detail render shown on hover */
  renderHover: string
  /** Curated views displayed in the product detail lightbox */
  gallery: ProductImage[]
  /** Soft placeholder tint while image loads */
  tint: string
}

export interface HeroShowcaseItem {
  id: string
  productId: string
  number: string
  collection: string
  name: string
  price: string
  materialNote: string
  image: string
  alt: string
  objectPosition?: string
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
  productId: string
  number: string
  title: string
  subtitle: string
  render: string
}

export const CATEGORY_FILTERS: { id: 'tumu' | ProductCategory; label: string }[] = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'oturma', label: 'Oturma Grupları' },
  { id: 'yemek-tv', label: 'Yemek & TV' },
  { id: 'sehpa-aydinlatma', label: 'Sehpa & Aydınlatma' },
]

export const HERO_SHOWCASE: HeroShowcaseItem[] = [
  {
    id: 'hero-siena',
    productId: 'siena',
    number: '01',
    collection: 'Oturma Grubu',
    name: 'Siena Üçlü Koltuk',
    price: '₺148.500',
    materialNote: 'Krem bukle · Masif ceviz baza',
    image: '/renders/hero-siena.webp',
    alt: 'Siena krem bukle ve masif ceviz bazalı üçlü koltuk mimari niş sahnesi',
    objectPosition: 'center 58%',
  },
  {
    id: 'hero-vega',
    productId: 'vega',
    number: '02',
    collection: 'Oturma Grubu',
    name: 'Vega Antrasit Koltuk',
    price: '₺156.000',
    materialNote: 'Antrasit nubuk · Konyak deri',
    image: '/renders/vega-room.webp',
    alt: 'Vega antrasit nubuk üçlü koltuk ve ceviz orta sehpa salon kurgusu',
    objectPosition: 'center center',
  },
  {
    id: 'hero-aurelia',
    productId: 'aurelia',
    number: '03',
    collection: 'Yemek Odası',
    name: 'Aurelia Oval Yemek Masası',
    price: '₺134.500',
    materialNote: 'Füme ceviz · Bukle & konyak deri',
    image: '/renders/aurelia-room.webp',
    alt: 'Aurelia oval ceviz yemek masası ve bukle deri sandalyeler yemek odası kurgusu',
    objectPosition: 'center center',
  },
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
    category: 'oturma',
    collection: 'Oturma Grubu',
    name: 'Siena Üçlü Koltuk',
    price: '₺148.500',
    tagline: 'Masif ceviz baza, kapitone oturum.',
    description:
      'Tek parça masif ceviz alt kasa üzerinde üç ayrı kapitone minder, geniş kolçaklar ve hakiki espresso deri bel yastığıyla Holz Concept’in imza koltuğu.',
    dimensions: '250 × 100 × 75 cm · Oturum yüksekliği 44 cm',
    materials: 'Masif ceviz baza · Dokuma krem bukle · Hakiki espresso deri bel yastığı · Bronz ayak',
    specs: [
      'Salon ölçünüze göre en ve derinlik değiştirilebilir',
      'Kumaş ve deri kartelasından seçim yapılabilir',
      'Masif ceviz veya meşe baza seçeneği',
      'Ankara içi teslimat ve montaj dahil',
    ],
    swatches: [
      { name: 'Krem Bukle', hex: '#EFE8DA' },
      { name: 'Taş Keten', hex: '#DED4C3' },
      { name: 'Vizon Nubuk', hex: '#BBA997' },
      { name: 'Antrasit', hex: '#54524F' },
    ],
    render: '/renders/siena-studio.webp',
    renderHover: '/renders/siena-room.webp',
    gallery: [
      { src: '/renders/siena-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/siena-room.webp', label: 'Salon Kurgusu' },
      { src: '/renders/hero-siena.webp', label: 'Mimari Niş' },
    ],
    tint: '#EAE3D8',
  },
  {
    id: 'vega',
    number: '02',
    category: 'oturma',
    collection: 'Oturma Grubu',
    name: 'Vega Antrasit Koltuk',
    price: '₺156.000',
    tagline: 'Antrasit nubuk, derin oturum.',
    description:
      'Antrasit mat nubuk kumaş, el dikişi biye detayları, masif Amerikan ceviz baza ve konyak deri bel yastığıyla derin oturumlu modern üçlü koltuk.',
    dimensions: '250 × 100 × 75 cm',
    materials: 'Antrasit mat nubuk · Masif ceviz baza · Konyak hakiki deri yastık · Bronz ayak',
    specs: [
      'Üçlü veya köşe modüler kurulum',
      'Nubuk, keten ve bukle kartelası',
      'Tek parça masif ceviz baza',
      'Yerinde kurulum ve montaj',
    ],
    swatches: [
      { name: 'Antrasit Nubuk', hex: '#52504D' },
      { name: 'Grafit', hex: '#3A3A3D' },
      { name: 'Sıcak Gri', hex: '#A9A39A' },
      { name: 'Krem Bukle', hex: '#EFE8DA' },
    ],
    render: '/renders/vega-studio.webp',
    renderHover: '/renders/vega-room.webp',
    gallery: [
      { src: '/renders/vega-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/vega-room.webp', label: 'Salon Kurgusu' },
    ],
    tint: '#E2DDD5',
  },
  {
    id: 'aurelia',
    number: '03',
    category: 'yemek-tv',
    collection: 'Yemek Odası',
    name: 'Aurelia Oval Yemek Masası',
    price: '₺134.500',
    tagline: 'Oluklu taş kaide, bukle & deri sandalyeler.',
    description:
      'Pahlı füme Amerikan ceviz oval tabla, ikili oluklu antrasit taş sütun kaide ve sırt sarımlı altı heykelsi sandalyeyle bütüncül yemek alanı.',
    dimensions: '225 × 108 × 76 cm · 6–8 kişilik',
    materials: 'Füme Amerikan ceviz tabla · Oluklu doğal taş kaide · Bukle & konyak deri sandalye',
    specs: [
      '6, 8 ve 10 kişilik ölçü seçenekleri',
      'Çizilmeye dirençli yağlı mat cila',
      'Bukle veya konyak deri sandalye kombinasyonu',
      'Uyumlu konsol ve vitrin üretimi',
    ],
    swatches: [
      { name: 'Krem Bukle & Konyak', hex: '#EFE8DA' },
      { name: 'Taş Keten', hex: '#CFC8BC' },
      { name: 'Vizon Deri', hex: '#9E7858' },
    ],
    render: '/renders/aurelia-studio.webp',
    renderHover: '/renders/aurelia-room.webp',
    gallery: [
      { src: '/renders/aurelia-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/aurelia-room.webp', label: 'Yemek Odası Kurgusu' },
    ],
    tint: '#E5DFD5',
  },
  {
    id: 'forma',
    number: '04',
    category: 'yemek-tv',
    collection: 'TV Ünitesi',
    name: 'Forma TV & Duvar Sistemi',
    price: '₺96.000',
    tagline: 'Duvarınızın ölçüsüne özel mimari sistem.',
    description:
      'Dikey çıtalı masif ceviz üst pano, mat taş gri lake TV duvarı, gizli LED aydınlatmalı raflar ve bronz çerçeveli füme cam vitrini tek yüzeyde birleştirir.',
    dimensions: '440 × 44 × 264 cm · Duvara özel',
    materials: 'Çıtalı masif ceviz · Mat taş gri lake · Füme cam vitrin · 2700K gizli LED',
    specs: [
      'Duvar ölçünüze birebir mimari projelendirme',
      'Tam gizli kablo ve priz kanalı',
      'Sıcak 2700K LED aydınlatmalı niş ve vitrin',
      'Frenli yumuşak kapanışlı lake çekmeceler',
    ],
    swatches: [
      { name: 'Taş Gri & Ceviz', hex: '#8A8982' },
      { name: 'Kaşmir & Ceviz', hex: '#B8B0A4' },
      { name: 'Antrasit & Füme', hex: '#3D3E40' },
    ],
    render: '/renders/forma-room.webp',
    renderHover: '/renders/forma-detail.webp',
    gallery: [
      { src: '/renders/forma-room.webp', label: 'Genel Cephe' },
      { src: '/renders/forma-detail.webp', label: 'Çıtalı Ceviz & Vitrin Detayı' },
    ],
    tint: '#E6E0D5',
  },
  {
    id: 'nero',
    number: '05',
    category: 'sehpa-aydinlatma',
    collection: 'Orta Sehpa',
    name: 'Nero Üçlü Orta Sehpa',
    price: '₺44.800',
    tagline: 'Kademeli hareli ceviz tablalar.',
    description:
      'İç içe geçen organik formlu hareli Amerikan ceviz tablalar, pahlı mat antrasit çerçeve ve koyu bronz silindir kaidelerle geniş salonların merkez parçası.',
    dimensions: '142 × 138 × 36 cm · 3 kademeli parça',
    materials: 'Hareli Amerikan ceviz · Mat antrasit lake kenar · Koyu bronz kaide',
    specs: [
      'Amerikan cevizi veya doğal meşe kaplama',
      'Üç farklı yükseklikte kademeli modüler set',
      'Salon genişliğine göre özel ölçü uyarlama',
      'Deri sunum tablası aksesuar seçeneği',
    ],
    swatches: [
      { name: 'Doğal Ceviz', hex: '#7A5035' },
      { name: 'Füme Ceviz', hex: '#4E3729' },
      { name: 'Sıcak Meşe', hex: '#B8946D' },
    ],
    render: '/renders/nero-studio.webp',
    renderHover: '/renders/nero-room.webp',
    gallery: [
      { src: '/renders/nero-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/nero-room.webp', label: 'Salon Kurgusu' },
    ],
    tint: '#EAE2D6',
  },
  {
    id: 'prisma',
    number: '06',
    category: 'sehpa-aydinlatma',
    collection: 'Aydınlatma',
    name: 'Prisma Pirinç Avize',
    price: '₺32.500',
    tagline: 'Fırçalı pirinç prizma kafes, sıcak ışık.',
    description:
      'Dört kademeli geometrik fırçalı şampanya pirinç prizma gövdesiyle yüksek tavanlı salonlara ve yemek masalarının üzerine sıcak ışık yayan sarkıt avize.',
    dimensions: 'Ø 76 × 185 cm · Boy ayarlanabilir',
    materials: 'El işçiliği fırçalı pirinç kafes · Opal cam difüzör · 2700K sıcak LED',
    specs: [
      'Tavan yüksekliğine göre özel kablo ve boy ayarı',
      'Şampanya pirinç veya eskitme bronz kaplama',
      'Dimmer ışık şiddeti ayarına uyumlu',
      'Ankara içi yerinde montaj',
    ],
    swatches: [
      { name: 'Şampanya Pirinç', hex: '#C8A464' },
      { name: 'Eskitme Bronz', hex: '#8A6B46' },
      { name: 'Mat Siyah & Pirinç', hex: '#2D2B29' },
    ],
    render: '/renders/prisma-studio.webp',
    renderHover: '/renders/prisma-room.webp',
    gallery: [
      { src: '/renders/prisma-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/prisma-room.webp', label: 'Yüksek Tavan Salon' },
    ],
    tint: '#DFD7CA',
  },
  {
    id: 'vetro',
    number: '07',
    category: 'sehpa-aydinlatma',
    collection: 'Yan Sehpa',
    name: 'Vetro & Pietra Yan Sehpa',
    price: '₺49.200',
    tagline: 'Füme cam, konyak deri askı ve blok traverten.',
    description:
      'Konyak hakiki deri dergilik askılı temperli füme cam yan sehpa ile ikili doğal Roma traverteni monolit silindir sehpanın dengeli kombinasyonu.',
    dimensions: 'Vetro 72 × 40 × 55 cm · Pietra Ø 52 ve Ø 46 cm',
    materials: 'Pahlı temperli füme cam · Konyak saraç derisi · Blok Roma traverteni',
    specs: [
      'Stoktan hızlı teslimat seçeneği',
      'Konyak, espresso veya siyah deri askı rengi',
      'Doğal gözenekli honlanmış blok traverten',
      'Set veya ayrı parça olarak sipariş edilebilir',
    ],
    swatches: [
      { name: 'Konyak Deri', hex: '#9E582F' },
      { name: 'Espresso Deri', hex: '#4B2E1E' },
      { name: 'Siyah Deri', hex: '#2A2928' },
    ],
    render: '/renders/vetro-studio.webp',
    renderHover: '/renders/vetro-room.webp',
    gallery: [
      { src: '/renders/vetro-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/vetro-room.webp', label: 'Köşe Kurgusu' },
    ],
    tint: '#E9E2D6',
  },
]

export const GALLERY_TILES: GalleryTile[] = [
  {
    id: 'g1',
    productId: 'siena',
    number: '01',
    title: 'Siena Salon',
    subtitle: 'Masif ceviz baza, krem bukle döşeme ve organik ceviz orta sehpa',
    render: '/renders/siena-room.webp',
  },
  {
    id: 'g2',
    productId: 'aurelia',
    number: '02',
    title: 'Aurelia Yemek Odası',
    subtitle: 'Füme ceviz oval tabla, oluklu taş kaide ve bukle-deri sandalyeler',
    render: '/renders/aurelia-room.webp',
  },
  {
    id: 'g3',
    productId: 'forma',
    number: '03',
    title: 'Forma Duvar Sistemi',
    subtitle: 'Çıtalı ceviz pano, gizli LED raflar ve füme cam vitrin',
    render: '/renders/forma-room.webp',
  },
  {
    id: 'g4',
    productId: 'prisma',
    number: '04',
    title: 'Prisma Aydınlatma',
    subtitle: 'Fırçalı pirinç prizma sarkıtlar ve doğal traverten salon kurgusu',
    render: '/renders/prisma-room.webp',
  },
]
