export type FurnitureModelKey =
  | 'siena'
  | 'vega'
  | 'nero'
  | 'prisma'
  | 'milano'
  | 'aurelia'
  | 'forma'
  | 'vetroPietra'

export type CollectionCategory = 'tumu' | 'oturma' | 'yemek-tv' | 'sehpa-aydinlatma'

export interface MaterialSwatch {
  name: string
  hex: string
}

export interface ProductPhotoAngle {
  image: string
  label: string
  portrait?: boolean
}

export interface Showroom3DProduct {
  id: string
  code: string
  modelKey: FurnitureModelKey
  name: string
  category: string
  price: string
  dimensions: string
  materials: string
  description: string
  thumbnail: string
  swatches: MaterialSwatch[]
  realPhotos: ProductPhotoAngle[]
}

export interface HeroHotspot {
  productId: string
  x: number
  y: number
}

export interface HeroScene {
  id: string
  index: string
  label: string
  headlineTop: string
  headlineAccent: string
  caption: string
  image: string
  alt: string
  hotspots: HeroHotspot[]
}

export interface PillarItem {
  number: string
  title: string
  description: string
}

export interface CollectionItem {
  id: string
  number: string
  category: Exclude<CollectionCategory, 'tumu'>
  modelKey: FurnitureModelKey
  title: string
  priceRange: string
  shortDescription: string
  detailDescription: string
  materialLine: string
  image: string
  hoverImage: string
  swatches: MaterialSwatch[]
  angles: ProductPhotoAngle[]
  specs: string[]
}

export interface ReviewItem {
  id: string
  author: string
  rating: number
  date: string
  text: string
  translation?: string
}

export interface GalleryItem {
  id: string
  number: string
  title: string
  subtitle: string
  image: string
  featured: boolean
  portrait?: boolean
}

export const SITE_INFO = {
  brand: 'HOLZ CONCEPT',
  tagline: 'Mimarlık · Üretim · Proje · Tasarım',
  phoneDisplay: '(0312) 350 00 58',
  phoneCompact: '0312 350 00 58',
  phoneHref: 'tel:+903123500058',
  addressShort: 'Karacakaya Cd. No:174, Siteler / Ankara',
  addressFull: 'Altınpark, Karacakaya Cd. No:174, 06160 Altındağ / Ankara',
  workingHoursWeekday: 'Pazartesi – Cumartesi: 09:00 – 19:00',
  workingHoursSunday: 'Pazar: 12:00 – 18:00',
  googleRating: '4.8',
  googleReviewCount: 29,
  googleMapsUrl:
    'https://www.google.com/maps/place/HOLZ/@39.9573779,32.8858599,15z/data=!4m13!1m3!2m2!1sHolz+Concept!6e6!3m8!1s0x14d34df12923750b:0x5bbae07d3c9c8720!8m2!3d39.9559305!4d32.9055805!9m1!1b1!15sCgxIb2x6IENvbmNlcHRaDiIMaG9seiBjb25jZXB0kgEQaG9tZV9nb29kc19zdG9yZeABAA!16s%2Fg%2F11g6nz1prd',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=39.9559305,32.9055805&hl=tr&z=16&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=39.9559305,32.9055805',
} as const

export const NAV_LINKS = [
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Ürünler', href: '#urunler' },
  { label: 'Yorumlar', href: '#yorumlar' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'İletişim', href: '#iletisim' },
] as const

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'ana-salon',
    index: '01',
    label: 'Ana Salon Vitrini',
    headlineTop: 'MİMARİ FORM.',
    headlineAccent: 'Doğal Ahşap & Zamansız Mekan.',
    caption:
      'Ankara Siteler’de masif ceviz, doğal dokuma kumaş ve hakiki deriyi mimari ölçülendirme ile birleştiriyoruz.',
    image: '/images/hero-salon-clean.jpg',
    alt: 'Holz Concept Ankara Siteler ana salon showroom vitrini',
    hotspots: [
      { productId: 'siena-krem-koltuk', x: 40, y: 47 },
      { productId: 'vega-antrasit-koltuk', x: 72, y: 49 },
      { productId: 'nero-ceviz-orta-sehpa', x: 52, y: 58 },
      { productId: 'prisma-pirinc-avize', x: 49, y: 24 },
    ],
  },
  {
    id: 'yemek-tv',
    index: '02',
    label: 'Konyak Salon, Yemek & TV',
    headlineTop: 'BÜTÜNCÜL',
    headlineAccent: 'İç Mimari & Özel Üretim.',
    caption:
      'Konyak hakiki deri oturma grupları, heykelsi oval yemek masaları ve duvar boyu TV sistemlerinde tek tasarım dili.',
    image: '/images/hero-yemek-tv-clean.jpg',
    alt: 'Holz Concept konyak deri koltuklar, oval yemek masası ve mimari TV ünitesi',
    hotspots: [
      { productId: 'milano-konyak-koltuk', x: 24, y: 45 },
      { productId: 'aurelia-oval-yemek', x: 47, y: 46 },
      { productId: 'forma-tv-duvar', x: 78, y: 40 },
    ],
  },
  {
    id: 'traverten-detay',
    index: '03',
    label: 'Traverten & Füme Cam Köşesi',
    headlineTop: 'DOĞAL DOKU.',
    headlineAccent: 'Traverten, Ceviz & Deri.',
    caption:
      'Her detayı elde işlenen füme cam yan sehpalar, doğal blok traverten silindirler ve seçkin aksesuar kürasyonu.',
    image: '/images/sehpa-deri-cam.jpg',
    alt: 'Holz Concept füme cam deri gazetelikli sehpa ve traverten yan sehpa',
    hotspots: [{ productId: 'vetro-pietra-sehpa', x: 54, y: 34 }],
  },
]

export const SHOWROOM_3D_PRODUCTS: Showroom3DProduct[] = [
  {
    id: 'siena-krem-koltuk',
    code: '01',
    modelKey: 'siena',
    name: 'Siena Masif Ceviz & Krem Koltuk',
    category: 'Oturma Grubu',
    price: '₺148.500',
    dimensions: '250 × 100 × 75 cm · Oturum: 44 cm (Özel ölçü üretilebilir)',
    materials: 'Masif ceviz alt baza · Biyeli krem dokuma kumaş · Hakiki espresso deri kırlent · Bronz ayak',
    description:
      'Geniş kapitone oturum derinliği, fırınlanmış gürgen iskeleti ve tek parça masif ceviz alt kasasıyla Holz Concept ana salonunun imza koltuğu.',
    thumbnail: '/images/koltuk-krem-ceviz.jpg',
    swatches: [
      { name: 'Orijinal Krem Bukle', hex: '#FFFFFF' },
      { name: 'Taş Keten', hex: '#DDD6CA' },
      { name: 'Vizon Nubuk', hex: '#B9AA9A' },
      { name: 'Antrasit', hex: '#585C63' },
    ],
    realPhotos: [
      { image: '/images/koltuk-krem-ceviz.jpg', label: 'Showroom Ön Görünüm' },
      { image: '/images/ceviz-baza-detay.jpg', label: 'Masif Ceviz Baza', portrait: true },
      { image: '/images/deri-yastik-detay.jpg', label: 'Deri Kırlent & Dikiş' },
      { image: '/images/kumas-deri-detay.jpg', label: 'Kumaş Dokusu' },
      { image: '/images/koltuk-yan-profil.jpg', label: 'Yan Mimari Profil', portrait: true },
    ],
  },
  {
    id: 'vega-antrasit-koltuk',
    code: '02',
    modelKey: 'vega',
    name: 'Vega Antrasit Modüler Koltuk',
    category: 'Oturma Grubu',
    price: '₺156.000',
    dimensions: '276 × 104 × 78 cm (3’lü veya köşe modüler)',
    materials: 'Antrasit nubuk kumaş · Masif ceviz baza · Taba hakiki deri yastık',
    description:
      'Pirinç çerçeveli ayna seperatörler önünde konumlanan antrasit dokulu modern oturma modülü; derin oturum ergonomisi ve masif ahşap tabanıyla.',
    thumbnail: '/images/koltuk-antrasit-ayna.jpg',
    swatches: [
      { name: 'Antrasit Nubuk', hex: '#6E7177' },
      { name: 'Koyu Grafit', hex: '#43464C' },
      { name: 'Sıcak Gri', hex: '#9D9992' },
      { name: 'Krem Bukle', hex: '#FFFFFF' },
    ],
    realPhotos: [
      { image: '/images/koltuk-antrasit-ayna.jpg', label: 'Açısal Showroom Görünümü' },
      { image: '/images/hero-salon-clean.jpg', label: 'Salon Kompozisyonu' },
      { image: '/images/minder-doku-detay.jpg', label: 'Minder İşçiliği' },
    ],
  },
  {
    id: 'nero-ceviz-orta-sehpa',
    code: '03',
    modelKey: 'nero',
    name: 'Nero Çift Katlı Ceviz Orta Sehpa',
    category: 'Orta Sehpa',
    price: '₺44.800',
    dimensions: '142 × 138 × 36 cm (3 parçalı kademeli set)',
    materials: 'Hareli doğal ceviz kaplama · Mat antrasit lake kenarlık · Deri sunum tablası',
    description:
      'İç içe geçen organik köşeli çift katmanlı ceviz yüzeyler ve tamamlayıcı yan modülüyle geniş salonlar için mimari merkez sehpa seti.',
    thumbnail: '/images/salon-genel.jpg',
    swatches: [
      { name: 'Doğal Ceviz', hex: '#C4A080' },
      { name: 'Koyu Füme Ceviz', hex: '#86684E' },
      { name: 'Sıcak Meşe', hex: '#DEC19E' },
    ],
    realPhotos: [
      { image: '/images/hero-salon-clean.jpg', label: 'Showroom Kompozisyonu' },
      { image: '/images/aksesuar-detay.jpg', label: 'Üst Yüzey & Aksesuar' },
      { image: '/images/showroom-panorama.jpg', label: 'Geniş Salon Perspektifi' },
    ],
  },
  {
    id: 'prisma-pirinc-avize',
    code: '04',
    modelKey: 'prisma',
    name: 'Prisma Pirinç Sarkıt Aydınlatma',
    category: 'Aydınlatma & Aksesuar',
    price: '₺32.500',
    dimensions: 'Ø 76 × 185 cm (Tavana göre ayarlanabilir)',
    materials: 'El işçiliği delikli pirinç kafes · 2700K sıcak ambiyans ışık',
    description:
      'Dörtlü kademeli geometrik elmas prizma pirinç gövdesiyle yüksek tavanlı salonlara sıcak ışık gölgeleri kazandıran özel tasarım sarkıt avize.',
    thumbnail: '/images/avize-tam-boy.jpg',
    swatches: [
      { name: 'Fırçalı Pirinç', hex: '#D4AF6A' },
      { name: 'Eskitme Bronz', hex: '#9E7B4F' },
      { name: 'Şampanya Altın', hex: '#E3C892' },
    ],
    realPhotos: [
      { image: '/images/avize-tam-boy.jpg', label: 'Tam Boy Avize', portrait: true },
      { image: '/images/salon-dikey-vitrin.jpg', label: 'Salon Uyumu', portrait: true },
      { image: '/images/hero-salon-clean.jpg', label: 'Genel Ambiyans' },
    ],
  },
  {
    id: 'milano-konyak-koltuk',
    code: '05',
    modelKey: 'milano',
    name: 'Milano Konyak Deri Salon Takımı',
    category: 'Oturma Grubu',
    price: '₺189.000',
    dimensions: '252 × 96 × 80 cm',
    materials: 'Konyak hakiki deri dış gövde · Keten bukle minderler · Pirinç konik ayak',
    description:
      'Kavisli konyak deri dış kabuk ile açık keten minderlerin kontrastını birleştiren, pirinç konik ayaklı imza modern salon takımı.',
    thumbnail: '/images/salon-konyak-genis.jpg',
    swatches: [
      { name: 'Konyak Taba Deri', hex: '#D6996A' },
      { name: 'Espresso Deri', hex: '#7A543E' },
      { name: 'Karamel Deri', hex: '#E5B084' },
      { name: 'Siyah Deri', hex: '#404044' },
    ],
    realPhotos: [
      { image: '/images/hero-yemek-tv-clean.jpg', label: 'Geniş Salon Kurgusu' },
      { image: '/images/salon-konyak-genis.jpg', label: 'Konyak Deri Ön & Sırt' },
      { image: '/images/mimari-proje.jpg', label: 'Üst Perspektif' },
    ],
  },
  {
    id: 'aurelia-oval-yemek',
    code: '06',
    modelKey: 'aurelia',
    name: 'Aurelia Oval Yemek Odası Takımı',
    category: 'Yemek Odası',
    price: '₺134.500',
    dimensions: '225 × 108 × 76 cm (6–8 kişilik)',
    materials: 'Mat koyu espresso tabla · Çift silindir kaide · Bukle & konyak deri sandalyeler',
    description:
      'Yumuşak oval masa formu, heykelsi çift sütun kaidesi ve sarıcı sırt destekli altı adet tasarım sandalyesiyle eksiksiz davet alanı.',
    thumbnail: '/images/hero-yemek-tv-clean.jpg',
    swatches: [
      { name: 'Krem Bukle Sandalye', hex: '#EFEAE2' },
      { name: 'Taş Gri Bukle', hex: '#C6C1B8' },
      { name: 'Vizon Bukle', hex: '#A99C8E' },
    ],
    realPhotos: [
      { image: '/images/hero-yemek-tv-clean.jpg', label: 'Showroom Yemek Alanı' },
      { image: '/images/tv-duvar-unite.jpg', label: 'Masa & Konsol Uyumu' },
      { image: '/images/mimari-proje.jpg', label: 'Genel Yerleşim' },
    ],
  },
  {
    id: 'forma-tv-duvar',
    code: '07',
    modelKey: 'forma',
    name: 'Forma Mimari TV & Duvar Sistemi',
    category: 'TV Ünitesi',
    price: '₺96.000',
    dimensions: '440 × 44 × 264 cm (Duvar ölçüsüne özel)',
    materials: 'Taş gri mat lake · Akustik çıtalı pano · Füme cam vitrin & sıcak LED',
    description:
      'TV panelini, LED aydınlatmalı sergileme nişlerini ve füme cam vitrin dolabını tek bir mimari duvarda birleştiren özel ölçü duvar sistemi.',
    thumbnail: '/images/tv-duvar-unite.jpg',
    swatches: [
      { name: 'Taş Gri Lake', hex: '#7F807A' },
      { name: 'Sıcak Kaşmir', hex: '#B2AA9E' },
      { name: 'Mat Antrasit', hex: '#3D3E40' },
    ],
    realPhotos: [
      { image: '/images/hero-yemek-tv-clean.jpg', label: 'Mimari Duvar Bütünlüğü' },
      { image: '/images/tv-duvar-unite.jpg', label: 'Tam Duvar Görünümü' },
      { image: '/images/salon-konyak-genis.jpg', label: 'Salon İle Bütünlük' },
    ],
  },
  {
    id: 'vetro-pietra-sehpa',
    code: '08',
    modelKey: 'vetroPietra',
    name: 'Vetro Füme Cam & Pietra Traverten Set',
    category: 'Yan Sehpa & Dekorasyon',
    price: '₺49.200',
    dimensions: 'Vetro: 72 × 40 × 55 cm · Pietra: Ø 52 & Ø 46 cm',
    materials: 'Temperli füme cam · Taba deri gazetelik · Doğal blok traverten taş',
    description:
      'Saraç dikişli hakiki deri dergilik askılı füme cam yan sehpa ile ikili doğal traverten silindir sehpaların mimari kombinasyonu.',
    thumbnail: '/images/sehpa-deri-cam.jpg',
    swatches: [
      { name: 'Konyak Deri Askı', hex: '#D6996A' },
      { name: 'Espresso Deri', hex: '#7A543E' },
      { name: 'Siyah Deri', hex: '#404044' },
    ],
    realPhotos: [
      { image: '/images/sehpa-deri-cam.jpg', label: 'Vetro Füme Cam & Deri' },
      { image: '/images/sehpa-katalog.jpg', label: 'Pietra Traverten & Katalog' },
    ],
  },
]

export const CORPORATE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Mimarlık',
    description:
      'İç mimar ekibimizle mekanınızın ışık, aks ve ölçü dengesine uygun yerleşim planı çıkarıyor; mobilyayı mekanla bütünleştiriyoruz.',
  },
  {
    number: '02',
    title: 'Üretim',
    description:
      'Ankara Siteler’de üretim şeflerimizin kontrolünde masif ahşap, özel lake, metal ve döşeme işçiliğini birebir kendi atölyemizde yürütüyoruz.',
  },
  {
    number: '03',
    title: 'Proje',
    description:
      'Koltuk takımından özel ölçü TV ünitesine, kitaplıktan balkon mobilyasına kadar hayalinizdeki tasarımı görselden birebir projelendiriyoruz.',
  },
  {
    number: '04',
    title: 'Tasarım',
    description:
      'Doğal ceviz, traverten taş, füme cam, pirinç ve yüksek yoğunluklu döşemelik kumaşlarla yıllar boyu formunu koruyan parçalar hazırlıyoruz.',
  },
]

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'oturma-gruplari',
    number: '01',
    category: 'oturma',
    modelKey: 'siena',
    title: 'Oturma Grupları',
    priceRange: '₺148.500’den başlayan fiyatlarla',
    shortDescription:
      'Masif ceviz bazalı, konyak hakiki deri detaylı ve modüler ölçülendirilebilen modern koltuk takımları.',
    detailDescription:
      'Fırınlanmış gürgen iskelet, yüksek yoğunluklu oturum süngerleri, masif ceviz alt kasa ve hakiki deri detaylarla üretilen oturma gruplarımız; salonunuzun ölçüsüne ve seçtiğiniz kumaşa göre Ankara Siteler’de özel olarak üretilir.',
    materialLine: '3D Model · Masif ceviz · İthal kumaş & deri',
    image: '/images/koltuk-krem-ceviz.jpg',
    hoverImage: '/images/koltuk-antrasit-ayna.jpg',
    swatches: [
      { name: 'Krem Bukle', hex: '#FFFFFF' },
      { name: 'Antrasit Nubuk', hex: '#6E7177' },
      { name: 'Taş Keten', hex: '#DDD6CA' },
      { name: 'Vizon', hex: '#B9AA9A' },
    ],
    angles: [
      { image: '/images/koltuk-krem-ceviz.jpg', label: 'Siena Krem & Ceviz' },
      { image: '/images/koltuk-antrasit-ayna.jpg', label: 'Vega Antrasit' },
      { image: '/images/salon-konyak-genis.jpg', label: 'Milano Konyak Deri' },
      { image: '/images/ceviz-baza-detay.jpg', label: 'Masif Ceviz Baza', portrait: true },
      { image: '/images/deri-yastik-detay.jpg', label: 'Deri Yastık İşçiliği' },
    ],
    specs: [
      'Salon ölçüsüne göre birebir en, derinlik ve köşe planlaması',
      'Leke tutmayan ithal keten, bukle, nubuk ve hakiki deri kartelası',
      'Masif ceviz alt baza veya pirinç/metal ayak seçenekleri',
      'İmalattan doğrudan teslimat ve yerinde profesyonel kurulum',
    ],
  },
  {
    id: 'yemek-odasi',
    number: '02',
    category: 'yemek-tv',
    modelKey: 'aurelia',
    title: 'Yemek Odası Takımları',
    priceRange: '₺134.500’den başlayan fiyatlarla',
    shortDescription:
      'Heykelsi kaide ayaklı oval ve lineer yemek masaları, konsollar ve bukle/deri tasarım sandalyeler.',
    detailDescription:
      'Doğal ahşap kaplama ve mat ipek lake yüzeyleri pirinç detaylarla buluşturan yemek odası serimiz; ergonomik sırt sarımlı bukle ve taba deri sandalyelerle eksiksiz bir davet alanı oluşturur.',
    materialLine: '3D Model · Doğal kaplama · Bukle & deri sandalye',
    image: '/images/hero-yemek-tv-clean.jpg',
    hoverImage: '/images/mimari-proje.jpg',
    swatches: [
      { name: 'Krem Bukle', hex: '#EFEAE2' },
      { name: 'Taş Gri', hex: '#C6C1B8' },
      { name: 'Vizon Bukle', hex: '#A99C8E' },
    ],
    angles: [
      { image: '/images/hero-yemek-tv-clean.jpg', label: 'Aurelia Oval Yemek' },
      { image: '/images/tv-duvar-unite.jpg', label: 'Konsol & Masa Detayı' },
      { image: '/images/mimari-proje.jpg', label: 'Geniş Perspektif' },
    ],
    specs: [
      '6, 8 ve 10 kişilik sabit veya açılır masa ölçü seçenekleri',
      'Çizilmeye dirençli doğal kaplama ve ipek mat lake yüzeyler',
      'Konyak deri ve krem bukle döşemeli ergonomik sandalye serisi',
      'Frenli menteşeli, geniş depolamalı uyumlu konsol tasarımları',
    ],
  },
  {
    id: 'tv-unitesi',
    number: '03',
    category: 'yemek-tv',
    modelKey: 'forma',
    title: 'TV Ünitesi & Duvar Sistemleri',
    priceRange: '₺96.000’den başlayan fiyatlarla',
    shortDescription:
      'Duvar ölçüsüne özel üretilen entegre kitaplıklı, gizli aydınlatmalı ve füme cam vitrinli duvar sistemleri.',
    detailDescription:
      'Kablo karmaşasını tamamen gizleyen, dikey ahşap paneller, mat lake dolaplar ve LED aydınlatmalı niş raflarla bütünleşen duvar sistemlerini duvarınızın net ölçüsüne göre projelendirip üretiyoruz.',
    materialLine: '3D Model · Özel ölçü duvar paneli · LED vitrin',
    image: '/images/tv-duvar-unite.jpg',
    hoverImage: '/images/hero-yemek-tv-clean.jpg',
    swatches: [
      { name: 'Taş Gri Lake', hex: '#7F807A' },
      { name: 'Sıcak Kaşmir', hex: '#B2AA9E' },
      { name: 'Mat Antrasit', hex: '#3D3E40' },
    ],
    angles: [
      { image: '/images/hero-yemek-tv-clean.jpg', label: 'Forma TV Duvar Sistemi' },
      { image: '/images/tv-duvar-unite.jpg', label: 'Tam Duvar Görünümü' },
      { image: '/images/salon-konyak-genis.jpg', label: 'Salon Bütünlüğü' },
    ],
    specs: [
      'Duvar genişliği ve tavan yüksekliğine göre birebir özel imalat',
      'Gizli kablo kanalı, dokunmatik kapak ve yumuşak kapanış mekanizması',
      'Sıcak LED raf aydınlatması ve füme cam vitrin modülleri',
      'Uzman montaj ekibimizle hassas yerinde kurulum',
    ],
  },
  {
    id: 'sehpa-koleksiyonu',
    number: '04',
    category: 'sehpa-aydinlatma',
    modelKey: 'vetroPietra',
    title: 'Orta & Yan Sehpa Koleksiyonu',
    priceRange: '₺21.800’den başlayan fiyatlarla',
    shortDescription:
      'Doğal traverten silindir sehpalar, çift katmanlı ceviz orta sehpalar ve deri gazetelikli füme cam yan sehpalar.',
    detailDescription:
      'Doğal travertenin heykelsi dokusu, masif cevizin sıcak hareleri ve temperli füme camın zarafetini tek koleksiyonda sunuyoruz.',
    materialLine: '3D Model · Doğal traverten · Füme cam & ceviz',
    image: '/images/sehpa-deri-cam.jpg',
    hoverImage: '/images/sehpa-katalog.jpg',
    swatches: [
      { name: 'Konyak Deri', hex: '#D6996A' },
      { name: 'Espresso Deri', hex: '#7A543E' },
      { name: 'Siyah Deri', hex: '#404044' },
    ],
    angles: [
      { image: '/images/sehpa-deri-cam.jpg', label: 'Vetro Füme Cam & Deri' },
      { image: '/images/sehpa-katalog.jpg', label: 'Pietra Traverten Set' },
      { image: '/images/hero-salon-clean.jpg', label: 'Nero Ceviz Orta Sehpa' },
    ],
    specs: [
      'Tek parça doğal traverten ve mermer silindir yan sehpalar',
      'İç içe geçen çift katmanlı ve kademeli orta sehpa modülleri',
      'Temperli füme cam, mat siyah metal ve saraç dikişli deri askı',
      'Oturma grubu ölçüsüne uyumlu özel ebat üretim seçeneği',
    ],
  },
  {
    id: 'aksesuar-aydinlatma',
    number: '05',
    category: 'sehpa-aydinlatma',
    modelKey: 'prisma',
    title: 'Aksesuar & Aydınlatma Kürasyonu',
    priceRange: '₺32.500’den başlayan aydınlatmalar',
    shortDescription:
      'El işçiliği geometrik pirinç sarkıt avizeler, pirinç çerçeveli boy aynaları, heykelsi objeler ve halılar.',
    detailDescription:
      'Karacakaya Caddesi showroom’umuzda mobilya seçiminizi tamamlayan özel tasarım sarkıt avizeleri, boy aynası seperatörleri, şamdan ve seramik objeleri tek çatı altında bir araya getiriyoruz.',
    materialLine: '3D Model · Pirinç sarkıt aydınlatma · Dekorasyon',
    image: '/images/aksesuar-detay.jpg',
    hoverImage: '/images/hero-salon-clean.jpg',
    swatches: [
      { name: 'Fırçalı Pirinç', hex: '#D4AF6A' },
      { name: 'Eskitme Bronz', hex: '#9E7B4F' },
      { name: 'Şampanya Altın', hex: '#E3C892' },
    ],
    angles: [
      { image: '/images/avize-tam-boy.jpg', label: 'Prisma Pirinç Avize', portrait: true },
      { image: '/images/aksesuar-detay.jpg', label: 'Masa Üstü Kürasyon' },
      { image: '/images/salon-dikey-vitrin.jpg', label: 'Mekan Ambiyansı', portrait: true },
    ],
    specs: [
      'Geometrik delikli pirinç sarkıt avize ve yemek masası aydınlatmaları',
      'Pirinç çerçeveli ayna seperatör sistemleri ve duvar aynaları',
      'El yapımı seramik vazolar, şamdanlar ve heykelsi objeler',
      'Mobilya renk paletine uyumlu özel dokuma salon halıları',
    ],
  },
  {
    id: 'ic-mimari-proje',
    number: '06',
    category: 'oturma',
    modelKey: 'milano',
    title: 'İç Mimari Proje & Özel Üretim',
    priceRange: 'Proje bazlı özel teklif',
    shortDescription:
      'Konut, villa, ofis ve balkon projeleri için yerinden ölçü alımı, 3D planlama ve Türkiye geneli teslimat.',
    detailDescription:
      'Hayalinizdeki mobilyayı veya tüm evinizin iç mekan kurgusunu mağaza yöneticimiz, iç mimarlarımız ve üretim şeflerimizle birlikte sıfırdan tasarlıyor; Türkiye ve yurt dışına güvenle sevk ediyoruz.',
    materialLine: '3D Proje · Yerinde keşif · Anahtar teslim kurulum',
    image: '/images/salon-konyak-genis.jpg',
    hoverImage: '/images/hero-yemek-tv-clean.jpg',
    swatches: [
      { name: 'Konyak Taba', hex: '#D6996A' },
      { name: 'Espresso Deri', hex: '#7A543E' },
      { name: 'Siyah Deri', hex: '#404044' },
    ],
    angles: [
      { image: '/images/hero-yemek-tv-clean.jpg', label: 'Bütüncül Salon Projesi' },
      { image: '/images/hero-salon-clean.jpg', label: 'Ana Showroom Kurgusu' },
      { image: '/images/koltuk-yan-profil.jpg', label: 'Detay İşçiliği', portrait: true },
    ],
    specs: [
      'İç mimar eşliğinde keşif, rölöve ve mekan yerleşim planlaması',
      'Kumaş, deri, ahşap cila ve metal renk kartelası eşleştirme',
      'Görselden özel karyola, kitaplık, TV ünitesi ve balkon mobilyası üretimi',
      'Türkiye geneli ve uluslararası sigortalı sevkiyat imkanı',
    ],
  },
]

// 100% REAL VERBATIM GOOGLE MAPS REVIEWS FROM HOLZ (Altınpark, Karacakaya Cd. No:174, Siteler / Ankara)
export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'gm-1',
    author: 'Mustafa Oğuzhan Yıldırım',
    rating: 5,
    date: 'Google Haritalar · 2 yıl önce',
    text: 'Öncelikle Mağaza Müdürü Begüm Hanım, İç Mimar Ceyda Hanım ve Üretim Şefi Osman Bey başta olmak üzere tüm çalışanlara teşekkür ediyoruz. Mağaza teşhirinde beğendiğimiz kitaplık, köşe takımı ve koltuk takımını, firmanın İnstigram görsellerinden beğendiğimiz tv ünitesini ve ayrıca bizim internet bulduğumuz ve kendileriyle görsellerini paylaştığımız balkon mobilyasının neredeyse birebir aynısı mükemmel bir şekilde tasarlayıp yaptılar. Fiyat performans olarakta sitelerin hemen hemen yarısını gezmiş biri olarak daha iyisi bulmak inanın çok zor. Kesinlikle ama kesinlikle tavsiye ediyorum.',
  },
  {
    id: 'gm-2',
    author: 'Busra Caliskan',
    rating: 5,
    date: 'Google Haritalar · 3 yıl önce',
    text: 'İbrahim beyin ilgisi desteği için öncelikle tüm süreç için teşekkür ediyoruz. Beğendiğimiz hayalimizdeki karyolanın tamamen aynısını yaptılar. İşçilik malzeme teslimat her şey o kadar kusursuzdu ki, iyiki bu firmayı tercih etmişiz. İyi çalışmalar ve başarılarınızın devamını dilerim.',
  },
  {
    id: 'gm-3',
    author: 'Serkan Balıkçı',
    rating: 5,
    date: 'Google Haritalar · 6 yıl önce',
    text: 'çok kaliteli insanlardan kurulu bir ekipleri var. ürünleri de çok kaliteli ve güzel, bunun yanında fiyatları da ürettikleri modellere göre gayet makul ve mantıklı. ürünlerimi tam zamanında eksiksiz ve sapasağlam getirip teslim ettiler. aldıkları parayı sonuna kadar hak eden bir firma. ben çok memnun kaldım, herkese tavsiye ederim. çok teşekkürler.',
  },
  {
    id: 'gm-4',
    author: 'Elif FİDAN',
    rating: 5,
    date: 'Google Haritalar · 5 yıl önce',
    text: 'Güler yüzlü ve samimi çalışanlarıyla son derece memnun kaldık. İlgi ve alakalarından dolayı çok teşekkür ederiz. Kaliteli ürünler, harika ekip çalışması.. Tavsiye ederiz.',
  },
  {
    id: 'gm-5',
    author: 'Akın',
    rating: 5,
    date: 'Google Haritalar · 4 yıl önce',
    text: 'Mobilyalar harika, işçilik profesyonel. Satın alma öncesi ve sonrası çok destek oldular, memnun kaldım tavsiye ederim.',
  },
  {
    id: 'gm-6',
    author: 'Guven Mentese',
    rating: 5,
    date: 'Google Haritalar · 3 yıl önce',
    text: 'Ürünlerimiz gayet güzel bir şekilde geldi, çok şık olmuş, teşekkür ederiz.',
  },
  {
    id: 'gm-7',
    author: 'Onur Özdemir',
    rating: 5,
    date: 'Google Haritalar · 7 yıl önce',
    text: 'Müsteri memnuniyeti ön planda olan kaliteden ödün vermeyen el emeği ürünler.',
  },
  {
    id: 'gm-8',
    author: 'H S',
    rating: 5,
    date: 'Google Haritalar · 8 yıl önce',
    text: 'Holz Concept “Luxury Modern tarzda Kaliteye ulaşabileceğiniz, hayallerinizi evinize kuracak Ankara’daki adresiniz”',
  },
  {
    id: 'gm-9',
    author: 'yılmaz iloğlu',
    rating: 5,
    date: 'Google Haritalar · 7 yıl önce',
    text: 'urun konsepti ve calisma sekli cok iyi. teslimattaki hizlari takdire şayan',
  },
  {
    id: 'gm-10',
    author: 'Aylin Atasever',
    rating: 5,
    date: 'Google Haritalar · 6 yıl önce',
    text: 'rahatlık konfor lüks tüm etkileri başarıyla tasarımlarına yansıtılmış',
  },
  {
    id: 'gm-11',
    author: 'Deniz IŞIK',
    rating: 5,
    date: 'Google Haritalar · 6 yıl önce',
    text: 'Kaliteli ürünler iyi bir işletme tavsiye ederim',
  },
  {
    id: 'gm-12',
    author: 'Mustafa Bülbül',
    rating: 5,
    date: 'Google Haritalar · 5 yıl önce',
    text: 'Kaliteli ürün hızlı sevkiyat.',
  },
  {
    id: 'gm-13',
    author: 'Murat ERDOĞAN',
    rating: 5,
    date: 'Google Haritalar · 9 yıl önce',
    text: 'Düzgün esnaf makul fiyatlar',
  },
  {
    id: 'gm-14',
    author: 'AMJAD NAJJAR',
    rating: 5,
    date: 'Google Haritalar · 8 yıl önce',
    text: 'مكان جيد فيه أفضل البضائع ويوجد شحن لجميع انحاء العالم',
    translation: 'En kaliteli ürünlerin bulunduğu harika bir yer ve dünyanın her yerine sevkiyat mevcut.',
  },
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    number: '01',
    title: 'Ana Salon Vitrini',
    subtitle: 'Masif ceviz bazalı oturma grupları, çift katlı sehpa ve pirinç aydınlatma',
    image: '/images/hero-salon-clean.jpg',
    featured: true,
  },
  {
    id: 'g2',
    number: '02',
    title: 'Konyak Deri, Yemek & TV Alanı',
    subtitle: 'Oval yemek masası, bukle sandalyeler ve entegre mimari TV duvar sistemi',
    image: '/images/hero-yemek-tv-clean.jpg',
    featured: true,
  },
  {
    id: 'g3',
    number: '03',
    title: 'Siena Krem & Masif Ceviz',
    subtitle: 'Doğal ceviz alt kasa ve hakiki kahve deri kırlent detayı',
    image: '/images/koltuk-krem-ceviz.jpg',
    featured: true,
  },
  {
    id: 'g4',
    number: '04',
    title: 'Vega Antrasit & Pirinç Aynalar',
    subtitle: 'Boy aynası seperatörler önünde antrasit modüler salon kurgusu',
    image: '/images/koltuk-antrasit-ayna.jpg',
    featured: true,
  },
  {
    id: 'g5',
    number: '05',
    title: 'Forma Mimari TV Duvar Ünitesi',
    subtitle: 'Özel ölçü niş kitaplık, taş gri lake modüller ve sıcak LED vurgular',
    image: '/images/tv-duvar-unite.jpg',
    featured: false,
  },
  {
    id: 'g6',
    number: '06',
    title: 'Vetro Füme Cam & Deri Yan Sehpa',
    subtitle: 'Temperli füme cam, saraç dikişli deri gazetelik ve doğal traverten uyumu',
    image: '/images/sehpa-deri-cam.jpg',
    featured: false,
  },
  {
    id: 'g7',
    number: '07',
    title: 'Pietra Doğal Traverten & Katalog',
    subtitle: 'Cilasız doğal taş silindir sehpa ve Holz Concept mimari kataloğu',
    image: '/images/sehpa-katalog.jpg',
    featured: false,
  },
  {
    id: 'g8',
    number: '08',
    title: 'Prisma Pirinç Sarkıt Aydınlatma',
    subtitle: 'Tavan bağlantısından orta sehpaya tam boy el işçiliği pirinç avize',
    image: '/images/avize-tam-boy.jpg',
    featured: false,
    portrait: true,
  },
  {
    id: 'g9',
    number: '09',
    title: 'Masif Ceviz Baza & Ayak İşçiliği',
    subtitle: 'Yakın plan doğal ahşap alt kasa ve koyu metal ayak birleşimi',
    image: '/images/ceviz-baza-detay.jpg',
    featured: false,
    portrait: true,
  },
  {
    id: 'g10',
    number: '10',
    title: 'Hakiki Deri Kırlent & Kapitone',
    subtitle: 'Kahve deri bel yastığı ve simetrik kapitone oturum dikişleri',
    image: '/images/deri-yastik-detay.jpg',
    featured: false,
  },
  {
    id: 'g11',
    number: '11',
    title: 'Dokuma Kumaş & Biye Detayı',
    subtitle: 'Leke tutmayan ithal dokuma kumaş ve kenar biye işçiliği',
    image: '/images/kumas-deri-detay.jpg',
    featured: false,
  },
  {
    id: 'g12',
    number: '12',
    title: 'Koltuk Yan Mimari Profil',
    subtitle: 'Keskin kolçak geometrisi ve masif ahşap kasa hizalaması',
    image: '/images/koltuk-yan-profil.jpg',
    featured: false,
    portrait: true,
  },
  {
    id: 'g13',
    number: '13',
    title: 'Milano Konyak Deri Geniş Açı',
    subtitle: 'Konyak deri sırt gövdesi ve tamamlayıcı yemek odası görünümü',
    image: '/images/salon-konyak-genis.jpg',
    featured: false,
  },
  {
    id: 'g14',
    number: '14',
    title: 'Aksesuar & Pirinç Detay Seçkisi',
    subtitle: 'Şamdanlar, heykelsi büst objeler ve çift katlı ceviz sehpa',
    image: '/images/aksesuar-detay.jpg',
    featured: false,
  },
]
