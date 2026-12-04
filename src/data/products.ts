export type ProductCategory = 'oturma' | 'yemek-tv' | 'yatak-giyinme' | 'sehpa-aydinlatma'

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
  /** Boş bırakılırsa teklif istemeye yönlendirilir */
  price: string
  tagline: string
  description: string
  dimensions: string
  materials: string
  specs: string[]
  swatches: MaterialSwatch[]
  /** Ana mimari stüdyo görseli */
  render: string
  /** Üzerine gelince gösterilen ikinci mimari sahne */
  renderHover: string
  /** Ürün detay penceresindeki görseller */
  gallery: ProductImage[]
  /** Görsel yüklenirken görünen sıcak zemin tonu */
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
  productId: string
  number: string
  title: string
  subtitle: string
  render: string
}

export type CinemaMotionKind = 'dolly-in' | 'dolly-out' | 'pan-right' | 'pan-left'

export interface CinemaReelFrame {
  src: string
  motion: CinemaMotionKind
  objectPosition?: string
}

export interface CinemaReelItem {
  id: string
  number: string
  title: string
  subtitle: string
  productId: string
  frames: CinemaReelFrame[]
  instagramReelUrl: string
  views: string
  startDelayMs: number
}

export const CATEGORY_FILTERS: { id: 'tumu' | ProductCategory; label: string }[] = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'oturma', label: 'Oturma Grupları' },
  { id: 'yemek-tv', label: 'Yemek & TV' },
  { id: 'yatak-giyinme', label: 'Yatak & Giyinme' },
  { id: 'sehpa-aydinlatma', label: 'Sehpa & Aydınlatma' },
]

export const MARQUEE_ITEMS = [
  'Masif Ceviz',
  'Hakiki Deri',
  'Doğal Traverten',
  'Nero Mermer',
  'Fırçalı Pirinç',
  'Özel Ölçü Üretim',
  'Ankara Siteler',
]

export const MATERIAL_SWATCHES = [
  { name: 'Masif Ceviz', note: 'Hareli, yağlı cila', texture: '/textures/real-walnut-wood-map.jpg' },
  { name: 'Dokuma Bukle', note: 'Leke tutmayan ithal kumaş', texture: '/textures/real-cream-boucle-map.jpg' },
  { name: 'Konyak Deri', note: 'Hakiki, pigmentli', texture: '/textures/real-cognac-leather-map.jpg' },
  { name: 'Doğal Traverten', note: 'Blok taş, cilasız', texture: '/textures/real-travertine-map.jpg' },
]

/** Instagram profilindeki ana üretim ve proje alanları */
export const PRODUCTION_FIELDS = [
  'Chester Koltuk',
  'TV Üniteleri',
  'Yatak & Genç Odası',
  'Giyinme Odası',
  'Dresuar & Kitaplık',
  'Özel Aydınlatma',
]

/** 4 adet 9:16 dikey GPU sinema akışı + ilgili @holzmobilya Instagram Reels bağlantıları */
export const CINEMA_REELS: CinemaReelItem[] = [
  {
    id: 'reel-salon',
    number: '01',
    title: 'Kavisli Salon & Oturma',
    subtitle: 'Modena bukle köşe, Siena üçlü koltuk ve showroom mimarisi',
    productId: 'modena',
    frames: [
      { src: '/renders/modena-room.webp', motion: 'pan-right', objectPosition: 'center center' },
      { src: '/renders/siena-room.webp', motion: 'dolly-in', objectPosition: 'center center' },
      { src: '/renders/hero-showroom-wide.webp', motion: 'pan-left', objectPosition: 'center center' },
    ],
    instagramReelUrl: 'https://www.instagram.com/holzmobilya/reel/DMqTxqDtCTu/',
    views: '46,7 B',
    startDelayMs: 0,
  },
  {
    id: 'reel-chester',
    number: '02',
    title: 'Chester & Deri Koleksiyonu',
    subtitle: 'El işçiliği kapitone deri, antrasit nubuk ve Nero mermer sehpa',
    productId: 'savona',
    frames: [
      { src: '/renders/savona-room.webp', motion: 'dolly-in', objectPosition: 'center center' },
      { src: '/renders/vega-room.webp', motion: 'pan-right', objectPosition: 'center center' },
      { src: '/renders/brera-room.webp', motion: 'dolly-out', objectPosition: 'center center' },
    ],
    instagramReelUrl: 'https://www.instagram.com/holzmobilya/reel/DHN3Fl_tHET/',
    views: '65 B',
    startDelayMs: 1150,
  },
  {
    id: 'reel-yatak',
    number: '03',
    title: 'Yatak, Giyinme & TV',
    subtitle: 'Pirinç şeritli yatak başlığı, LED camlı giyinme ve duvar ünitesi',
    productId: 'palazzo',
    frames: [
      { src: '/renders/palazzo-room.webp', motion: 'dolly-in', objectPosition: 'center center' },
      { src: '/renders/atelier-room.webp', motion: 'pan-left', objectPosition: 'center center' },
      { src: '/renders/forma-room.webp', motion: 'pan-right', objectPosition: 'center center' },
    ],
    instagramReelUrl: 'https://www.instagram.com/holzmobilya/reel/DDjmElLNWFb/',
    views: '42,5 B',
    startDelayMs: 2300,
  },
  {
    id: 'reel-atolye',
    number: '04',
    title: 'Atölye, Yemek & Avize',
    subtitle: 'Siteler masif ceviz işçiliği, Aurelia yemek masası ve pirinç aydınlatma',
    productId: 'aurelia',
    frames: [
      { src: '/renders/hero-craftsmanship-wide.webp', motion: 'pan-right', objectPosition: 'center center' },
      { src: '/renders/aurelia-room.webp', motion: 'dolly-in', objectPosition: 'center center' },
      { src: '/renders/prisma-room.webp', motion: 'dolly-out', objectPosition: 'center center' },
    ],
    instagramReelUrl: 'https://www.instagram.com/holzmobilya/reel/DQsFgTBDFr4/',
    views: '16,9 B',
    startDelayMs: 3450,
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'siena',
    number: '01',
    category: 'oturma',
    collection: 'Oturma Grubu',
    name: 'Siena Üçlü Koltuk',
    price: '',
    tagline: 'Masif ceviz baza, kapitone oturum.',
    description:
      'Tek parça masif ceviz alt kasa üzerinde üç ayrı kapitone minder, geniş kolçaklar ve hakiki espresso deri bel yastığıyla Holz Concept’in imza koltuğu.',
    dimensions: '250 × 100 × 75 cm · Mekâna özel ölçü üretilir',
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
    id: 'modena',
    number: '02',
    category: 'oturma',
    collection: 'Modüler Köşe',
    name: 'Modena Kavisli Köşe',
    price: '',
    tagline: 'Organik kavisli form, masif ceviz kaide.',
    description:
      'Yumuşak yay formu, dokulu fildişi bukle döşemesi, gömme Amerikan ceviz bazası ve konyak deri kırlentleriyle geniş salonların mimari odak noktası.',
    dimensions: '380 × 165 × 76 cm · Modüler ölçüye uyarlanır',
    materials: 'İthal fildişi bukle · Masif Amerikan ceviz baza · Konyak hakiki deri kırlentler',
    specs: [
      'Sağ, sol veya simetrik kavisli modül dizilimi',
      'Leke tutmayan ithal bukle ve keten kartelası',
      'Yüksek yoğunluklu HR oturum süngeri',
      'Özel ölçü projelendirme ve montaj',
    ],
    swatches: [
      { name: 'Fildişi Bukle', hex: '#EFE9DD' },
      { name: 'Krem Keten', hex: '#DDD3C2' },
      { name: 'Sıcak Vizon', hex: '#B9A692' },
      { name: 'Taş Gri', hex: '#8F8B84' },
    ],
    render: '/renders/modena-studio.webp',
    renderHover: '/renders/modena-room.webp',
    gallery: [
      { src: '/renders/modena-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/modena-room.webp', label: 'Salon Kurgusu' },
      { src: '/renders/hero-showroom-wide.webp', label: 'Showroom Sahnesi' },
    ],
    tint: '#EAE4DA',
  },
  {
    id: 'savona',
    number: '03',
    category: 'oturma',
    collection: 'Chester Koleksiyonu',
    name: 'Savona Deri Chester',
    price: '',
    tagline: 'El işçiliği kapitone, konyak hakiki deri.',
    description:
      'Tamamen el işçiliği derin baklava kapitone sırt ve kolçakları, doğal patinalı İtalyan konyak derisi ve fırçalanmış bronz alt bazasıyla zamansız Chester yorumu.',
    dimensions: '240 × 98 × 74 cm · İkili, üçlü veya köşe',
    materials: 'Konyak hakiki sırçalı deri · Fırçalanmış bronz baza · Doğal keten yan yastıklar',
    specs: [
      'Siteler atölyesinde tek tek el kapitone işçiliği',
      'Konyak, espresso, siyah deri veya kadife seçeneği',
      'Masif gürgen iç iskelet',
      'Ankara içi teslimat ve kurulum',
    ],
    swatches: [
      { name: 'Konyak Deri', hex: '#9A582C' },
      { name: 'Espresso Deri', hex: '#462A1B' },
      { name: 'Antrasit Kadife', hex: '#3D3E40' },
      { name: 'Krem Keten', hex: '#E6DEC9' },
    ],
    render: '/renders/savona-studio.webp',
    renderHover: '/renders/savona-room.webp',
    gallery: [
      { src: '/renders/savona-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/savona-room.webp', label: 'Salon Kurgusu' },
    ],
    tint: '#E6DCD0',
  },
  {
    id: 'vega',
    number: '04',
    category: 'oturma',
    collection: 'Oturma Grubu',
    name: 'Vega Antrasit Koltuk',
    price: '',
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
    number: '05',
    category: 'yemek-tv',
    collection: 'Yemek Odası',
    name: 'Aurelia Oval Yemek Masası',
    price: '',
    tagline: 'Oluklu taş kaide, bukle & deri sandalyeler.',
    description:
      'Pahlı füme Amerikan ceviz oval tabla, ikili oluklu antrasit taş sütun kaide ve sırt sarımlı heykelsi sandalyelerle bütüncül yemek alanı.',
    dimensions: '225 × 108 × 76 cm · 6–10 kişilik',
    materials: 'Füme Amerikan ceviz tabla · Oluklu doğal taş kaide · Bukle & konyak deri sandalye',
    specs: [
      '6, 8 ve 10 kişilik özel masa ölçüleri',
      'Ceviz, meşe veya Nero mermer tabla alternatifi',
      'Sandalyelerde bukle ve hakiki deri döşeme',
      'Konsol ve ayna ile takım tamamlanabilir',
    ],
    swatches: [
      { name: 'Füme Ceviz', hex: '#563B29' },
      { name: 'Doğal Ceviz', hex: '#7A5236' },
      { name: 'Nero Mermer', hex: '#232325' },
    ],
    render: '/renders/aurelia-studio.webp',
    renderHover: '/renders/aurelia-room.webp',
    gallery: [
      { src: '/renders/aurelia-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/aurelia-room.webp', label: 'Yemek Odası Kurgusu' },
    ],
    tint: '#E6DFD4',
  },
  {
    id: 'forma',
    number: '06',
    category: 'yemek-tv',
    collection: 'TV Ünitesi',
    name: 'Forma TV & Duvar Sistemi',
    price: '',
    tagline: 'Dikey ceviz çıta, LED vitrin ve alt baza.',
    description:
      'Duvar ölçünüze göre milimetrik projelendirilen dikey ahşap çıtalı arka panel, füme camlı dahili LED aydınlatmalı vitrin dolapları ve yalın alt konsol.',
    dimensions: 'Duvar genişliğine özel ölçü (280–460 cm)',
    materials: 'Doğal ceviz kaplama · Dikey akustik çıta · Füme cam vitrin · 2700K sıcak LED',
    specs: [
      'Yerinde lazer rölöve ve 3B mimari çizim',
      'Gizli kablo kanalı ve dokunmatik kapak sistemi',
      'Lake, ceviz ve mermer niş kombinasyonları',
      'Anahtar teslim duvar montajı',
    ],
    swatches: [
      { name: 'Ceviz & Taş', hex: '#7D5C43' },
      { name: 'Füme Ceviz', hex: '#4B392C' },
      { name: 'Kaşmir Lake', hex: '#C6BEB1' },
    ],
    render: '/renders/forma-room.webp',
    renderHover: '/renders/forma-detail.webp',
    gallery: [
      { src: '/renders/forma-room.webp', label: 'Duvar Kurgusu' },
      { src: '/renders/forma-detail.webp', label: 'Çıta & Vitrin Detayı' },
    ],
    tint: '#E4DED4',
  },
  {
    id: 'palazzo',
    number: '07',
    category: 'yatak-giyinme',
    collection: 'Yatak Odası',
    name: 'Palazzo Yatak Odası',
    price: '',
    tagline: 'Pirinç şeritli yüksek kadife başlık, mermer komodin.',
    description:
      'Duvar boyunca uzanan geometrik pirinç şeritli füme-antrasit kadife yatak başlığı, baza karyola, mermer tablalı askılı ceviz komodinler ve lineer pirinç sarkıtlarla bütünsel yatak odası.',
    dimensions: '180×200 cm yatak · Başlık duvar ölçüsüne özel',
    materials: 'Antrasit kadife · Fırçalı şampanya pirinç şerit · Füme ceviz & doğal mermer komodin',
    specs: [
      '160×200, 180×200 ve 200×200 cm bazalı veya sandıklı karyola',
      'Başlık genişliği oda duvarına göre milimetrik üretilir',
      'Komodin, şifonyer ve makyaj masası dahil takım seçeneği',
      'Kadife, nubuk ve keten kumaş kartelası',
    ],
    swatches: [
      { name: 'Antrasit Kadife', hex: '#343638' },
      { name: 'Vizon Kadife', hex: '#8F8073' },
      { name: 'Krem Bukle', hex: '#EAE3D5' },
    ],
    render: '/renders/palazzo-room.webp',
    renderHover: '/renders/palazzo-detail.webp',
    gallery: [
      { src: '/renders/palazzo-room.webp', label: 'Yatak Odası Kurgusu' },
      { src: '/renders/palazzo-detail.webp', label: 'Başlık & Pirinç Detayı' },
    ],
    tint: '#E3DDD3',
  },
  {
    id: 'atelier',
    number: '08',
    category: 'yatak-giyinme',
    collection: 'Giyinme Odası',
    name: 'Atelier Giyinme & Kitaplık',
    price: '',
    tagline: 'Bronz cam kapaklar, 2700K LED ve aksesuar adası.',
    description:
      'Yağlı Amerikan ceviz gövde, üstte dikey oluklu ahşap paneller, bronz alüminyum çerçeveli füme cam kapaklar, dahili sıcak LED aydınlatma ve cam tablalı orta çekmece adası.',
    dimensions: 'Oda planına göre 1:1 özel mimari imalat',
    materials: 'Amerikan ceviz · Bronz füme cam kapak · 2700K dikey LED · Doğal traverten & cam ada',
    specs: [
      'Yerinde mimari ölçüm ve iç düzenleme projesi',
      'Sensörlü dolap içi sıcak LED aydınlatma',
      'Deri kaplamalı saat, takı ve kravat çekmeceleri',
      'Özel ölçü kitaplık ve çalışma alanı entegrasyonu',
    ],
    swatches: [
      { name: 'Amerikan Ceviz', hex: '#5D402C' },
      { name: 'Füme Meşe', hex: '#493D33' },
      { name: 'Kaşmir Mat', hex: '#C7BFB2' },
    ],
    render: '/renders/atelier-room.webp',
    renderHover: '/renders/atelier-detail.webp',
    gallery: [
      { src: '/renders/atelier-room.webp', label: 'Giyinme Odası' },
      { src: '/renders/atelier-detail.webp', label: 'Cam Kapak & LED Detayı' },
    ],
    tint: '#DDD4C8',
  },
  {
    id: 'brera',
    number: '09',
    category: 'sehpa-aydinlatma',
    collection: 'Orta Sehpa',
    name: 'Brera Mermer & Pirinç Sehpa',
    price: '',
    tagline: 'Nero Marquina siyah mermer, fırçalı pirinç kaide.',
    description:
      'Beyaz damarlı doğal Nero Marquina siyah mermer üst tabla, fırçalı şampanya pirinç silindirik kaide ve yanında tamamlayıcı mat füme metal yan sehpasıyla heykelsi ikili set.',
    dimensions: 'Ø 95 × 34 cm (Ana) · Ø 46 × 48 cm (Yan)',
    materials: 'Doğal Nero Marquina mermer · Fırçalı şampanya pirinç · Mat füme metal',
    specs: [
      'Doğal blok mermer veya traverten tabla seçeneği',
      'Fırçalı pirinç, bronz veya mat siyah kaide',
      'Tekli veya ikili iç içe kullanım',
      'Leke koruyucu doğal taş emprenye uygulaması',
    ],
    swatches: [
      { name: 'Nero Mermer & Pirinç', hex: '#232325' },
      { name: 'Traverten & Bronz', hex: '#D3C5B0' },
      { name: 'Füme Metal', hex: '#43413F' },
    ],
    render: '/renders/brera-studio.webp',
    renderHover: '/renders/brera-room.webp',
    gallery: [
      { src: '/renders/brera-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/brera-room.webp', label: 'Salon Kurgusu' },
    ],
    tint: '#E5DDD0',
  },
  {
    id: 'nero',
    number: '10',
    category: 'sehpa-aydinlatma',
    collection: 'Orta Sehpa',
    name: 'Nero Üçlü Ceviz Sehpa',
    price: '',
    tagline: 'İç içe geçen organik ceviz tablalar.',
    description:
      'Yumuşak pahlı kenar profili, doğal hareli masif ceviz kaplama üç farklı yükseklikte organik tabla ve mat füme sütun ayaklarıyla modern salon kurgularının tamamlayıcısı.',
    dimensions: '130 × 85 × 34 cm · Üçlü kademeli set',
    materials: 'Doğal hareli Amerikan ceviz · Mat lake kenar detayı · Masif sütun ayak',
    specs: [
      'İkili veya üçlü modüler kurulum',
      'Salon ölçüsüne göre tabla çapı uyarlanır',
      'Doğal yağlı mat veya saten cila seçeneği',
      'Ankara içi teslimat',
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
    tint: '#E4DCD0',
  },
  {
    id: 'prisma',
    number: '11',
    category: 'sehpa-aydinlatma',
    collection: 'Aydınlatma',
    name: 'Prisma Pirinç Avize',
    price: '',
    tagline: 'Elmas kesim kafes, sıcak opal ışık.',
    description:
      'Fırçalı pirinç çubuklardan elde birleştirilen elmas kesim geometrik kafesler ve içindeki sıcak cam kürelerle yemek masası ve galeri boşluklarına mimari ışık katar.',
    dimensions: 'Tavan yüksekliğine göre özel sarkıt boyu',
    materials: 'Fırçalı şampanya pirinç · Opal üfleme cam · Mat siyah tavan rozansı',
    specs: [
      'Tekli, üçlü, beşli veya galeri boşluğu özel grubu',
      'Şampanya pirinç, bronz veya mat siyah kaplama',
      '2700K sıcak dimmer uyumlu LED',
      'Mekân tavan yüksekliğine göre özel kablo boyu',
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
      { src: '/renders/prisma-room.webp', label: 'Salon Kurgusu' },
    ],
    tint: '#E4DDD1',
  },
  {
    id: 'vetro',
    number: '12',
    category: 'sehpa-aydinlatma',
    collection: 'Yan Sehpa',
    name: 'Vetro & Pietra Yan Sehpa',
    price: '',
    tagline: 'Füme cam, konyak deri dergilik ve traverten.',
    description:
      'İnce siyah metal çerçeve üzerinde füme temperli cam tabla, saraç dikişli konyak deri dergilik ve yanında doğal blok traverten sütun sehpalarla rafine köşe kurgusu.',
    dimensions: '52 × 42 × 56 cm · Traverten Ø 36 × 48 cm',
    materials: 'Füme temperli cam · Konyak saraç derisi · Mat siyah çelik · Blok traverten',
    specs: [
      'Koltuk kolçak yüksekliğine göre özel ölçü',
      'Konyak, espresso veya siyah deri dergilik',
      'Traverten sütun sehpa ile ikili veya tekli seçim',
      'Ankara içi teslimat',
    ],
    swatches: [
      { name: 'Konyak Deri', hex: '#9E582F' },
      { name: 'Espresso Deri', hex: '#4B2E1E' },
      { name: 'Doğal Traverten', hex: '#D3C5B0' },
    ],
    render: '/renders/vetro-studio.webp',
    renderHover: '/renders/vetro-room.webp',
    gallery: [
      { src: '/renders/vetro-studio.webp', label: 'Stüdyo Görünümü' },
      { src: '/renders/vetro-room.webp', label: 'Köşe Kurgusu' },
    ],
    tint: '#E6DFD4',
  },
]

export const GALLERY_TILES: GalleryTile[] = [
  {
    id: 'g-showroom',
    productId: 'modena',
    number: '01',
    title: 'Showroom Ana Galeri',
    subtitle: 'Kavisli bukle oturma grubu, ceviz & mermer sehpalar ve pirinç aydınlatma',
    render: '/renders/hero-showroom-wide.webp',
  },
  {
    id: 'g-chester',
    productId: 'savona',
    number: '02',
    title: 'Chester & Kütüphane Salonu',
    subtitle: 'El kapitone konyak deri Chester ve masif ceviz duvar kitaplığı',
    render: '/renders/savona-room.webp',
  },
  {
    id: 'g-atelier',
    productId: 'atelier',
    number: '03',
    title: 'Özel Ölçü Giyinme Odası',
    subtitle: 'Bronz cam kapaklar, 2700K sıcak LED ve orta aksesuar adası',
    render: '/renders/atelier-room.webp',
  },
  {
    id: 'g-craft',
    productId: 'siena',
    number: '04',
    title: 'Siteler Atölye & Malzeme',
    subtitle: 'Masif Amerikan ceviz, saraç dikişli deri, fırçalı pirinç ve dokuma bukle',
    render: '/renders/hero-craftsmanship-wide.webp',
  },
]
