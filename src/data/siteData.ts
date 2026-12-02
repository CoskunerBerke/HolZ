export interface DroneAngle {
  image: string
  label: string
  portrait?: boolean
}

export interface DroneProduct {
  id: string
  code: string
  zoneIndex: number
  name: string
  category: string
  price: string
  priceNote: string
  dimensions: string
  materials: string
  description: string
  hotspot: { x: number; y: number }
  thumbnail: string
  angles: DroneAngle[]
}

export interface DroneZone {
  id: string
  code: string
  title: string
  subtitle: string
  image: string
  alt: string
}

export interface PillarItem {
  number: string
  title: string
  description: string
}

export interface CollectionItem {
  id: string
  number: string
  title: string
  priceRange: string
  shortDescription: string
  detailDescription: string
  materialLine: string
  image: string
  angles: DroneAngle[]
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

export const DRONE_ZONES: DroneZone[] = [
  {
    id: 'ana-salon',
    code: '01',
    title: 'Ana Salon Vitrini',
    subtitle: 'Masif ceviz bazalı oturma grupları, çift katlı sehpa ve pirinç aydınlatma',
    image: '/images/showroom-panorama.jpg',
    alt: 'Holz Concept ana salon showroom panoraması',
  },
  {
    id: 'yemek-tv',
    code: '02',
    title: 'Konyak Salon, Yemek & TV',
    subtitle: 'Hakiki deri koltuklar, heykelsi oval yemek masası ve mimari TV duvar ünitesi',
    image: '/images/yemek-tv-genis.jpg',
    alt: 'Holz Concept konyak deri oturma grubu, yemek odası ve TV ünitesi alanı',
  },
  {
    id: 'traverten-kose',
    code: '03',
    title: 'Traverten & Füme Cam Köşesi',
    subtitle: 'Doğal taş silindir sehpalar ve deri gazetelikli füme cam tasarım serisi',
    image: '/images/sehpa-deri-cam.jpg',
    alt: 'Holz Concept füme cam yan sehpa ve doğal traverten sehpa köşesi',
  },
]

export const DRONE_PRODUCTS: DroneProduct[] = [
  {
    id: 'siena-krem-koltuk',
    code: '01',
    zoneIndex: 0,
    name: 'Siena Masif Ceviz & Krem Koltuk',
    category: 'Oturma Grubu',
    price: '₺148.500',
    priceNote: 'Örnek showroom fiyatı · Özel ölçü ve kumaş seçimine göre güncellenir',
    dimensions: '265 × 105 × 78 cm (Özel ölçü üretilebilir)',
    materials: 'Masif ceviz alt baza · Leke tutmayan krem dokuma · Hakiki kahve deri kırlent',
    description:
      'Geniş kapitone oturum derinliği, fırınlanmış gürgen iskeleti ve tek parça masif ceviz alt kasasıyla salonun odak parçası.',
    hotspot: { x: 36, y: 46 },
    thumbnail: '/images/koltuk-krem-ceviz.jpg',
    angles: [
      { image: '/images/koltuk-krem-ceviz.jpg', label: 'Ön Görünüm' },
      { image: '/images/ceviz-baza-detay.jpg', label: 'Masif Ceviz Baza', portrait: true },
      { image: '/images/deri-yastik-detay.jpg', label: 'Deri Kırlent & Dikiş' },
      { image: '/images/kumas-deri-detay.jpg', label: 'Kumaş Dokusu' },
      { image: '/images/koltuk-yan-profil.jpg', label: 'Yan Mimari Profil', portrait: true },
    ],
  },
  {
    id: 'vega-antrasit-koltuk',
    code: '02',
    zoneIndex: 0,
    name: 'Vega Antrasit Modüler Koltuk',
    category: 'Oturma Grubu',
    price: '₺156.000',
    priceNote: 'Örnek showroom fiyatı · Köşe veya 3+3 kombinasyon seçeneği',
    dimensions: '275 × 108 × 78 cm (Modüler yapı)',
    materials: 'Antrasit nubuk dokulu kumaş · Masif ceviz kasa · Taba hakiki deri bel yastığı',
    description:
      'Pirinç çerçeveli ayna seperatörler önünde konumlanan antrasit dokulu modern oturma modülü; derin ve destekli sırt ergonomisiyle.',
    hotspot: { x: 75, y: 49 },
    thumbnail: '/images/koltuk-antrasit-ayna.jpg',
    angles: [
      { image: '/images/koltuk-antrasit-ayna.jpg', label: 'Açısal Görünüm' },
      { image: '/images/salon-genel.jpg', label: 'Salon Yerleşimi' },
      { image: '/images/minder-doku-detay.jpg', label: 'Minder İşçiliği' },
    ],
  },
  {
    id: 'nero-ceviz-orta-sehpa',
    code: '03',
    zoneIndex: 0,
    name: 'Nero Çift Katlı Ceviz Orta Sehpa',
    category: 'Orta Sehpa',
    price: '₺44.800',
    priceNote: 'Örnek showroom fiyatı · Üçlü modül seti dahildir',
    dimensions: '145 × 115 × 34 cm (Kademeli 3 parça)',
    materials: 'Doğal hareli ceviz kaplama · Mat antrasit lake çerçeve · Deri taban plaka',
    description:
      'İç içe geçen organik köşeli çift katmanlı ceviz tabla ve tamamlayıcı yan modülüyle geniş salonlar için mimari merkez sehpa.',
    hotspot: { x: 49, y: 58 },
    thumbnail: '/images/salon-genel.jpg',
    angles: [
      { image: '/images/salon-genel.jpg', label: 'Kompozisyon' },
      { image: '/images/aksesuar-detay.jpg', label: 'Üst Yüzey Detayı' },
      { image: '/images/showroom-panorama.jpg', label: 'Geniş Açı' },
    ],
  },
  {
    id: 'prisma-pirinc-avize',
    code: '04',
    zoneIndex: 0,
    name: 'Prisma Pirinç Sarkıt Aydınlatma',
    category: 'Aydınlatma & Aksesuar',
    price: '₺32.500',
    priceNote: 'Örnek showroom fiyatı · 4’lü kademeli sarkıt seti',
    dimensions: 'Ø 75 cm × 165 cm (Tavana göre ayarlanabilir)',
    materials: 'El işçiliği delikli pirinç kafes · Sıcak 2700K ambiyans ışık',
    description:
      'Geometrik elmas formlu delikli pirinç gövdesiyle yüksek tavanlı salonlara sıcak ışık gölgeleri katan özel showroom tasarımı.',
    hotspot: { x: 50, y: 24 },
    thumbnail: '/images/avize-tam-boy.jpg',
    angles: [
      { image: '/images/avize-tam-boy.jpg', label: 'Tam Boy Görünüm', portrait: true },
      { image: '/images/salon-dikey-vitrin.jpg', label: 'Salon Uyumu', portrait: true },
      { image: '/images/salon-genel.jpg', label: 'Genel Ambiyans' },
    ],
  },
  {
    id: 'milano-konyak-koltuk',
    code: '05',
    zoneIndex: 1,
    name: 'Milano Konyak Deri Salon Takımı',
    category: 'Oturma Grubu',
    price: '₺189.000',
    priceNote: 'Örnek showroom fiyatı · İki adet 3’lü koltuk seti',
    dimensions: '250 × 100 × 80 cm',
    materials: 'Taba konyak hakiki deri dış gövde · Keten bukle minder · Pirinç konik ayak',
    description:
      'Kavisli konyak deri dış kabuk ile nefes alan açık keten minderlerin kontrastını birleştiren imza salon takımı.',
    hotspot: { x: 25, y: 58 },
    thumbnail: '/images/salon-konyak-genis.jpg',
    angles: [
      { image: '/images/salon-konyak-genis.jpg', label: 'Ön & Sırt Detayı' },
      { image: '/images/yemek-tv-genis.jpg', label: 'Geniş Salon Kurgusu' },
      { image: '/images/mimari-proje.jpg', label: 'Üst Perspektif' },
    ],
  },
  {
    id: 'aurelia-oval-yemek',
    code: '06',
    zoneIndex: 1,
    name: 'Aurelia Oval Yemek Odası Takımı',
    category: 'Yemek Odası',
    price: '₺134.500',
    priceNote: 'Örnek showroom fiyatı · Masa + 6 sandalye + konsol opsiyonu',
    dimensions: '220 × 105 × 76 cm (6–8 kişilik)',
    materials: 'Mat antrasit doğal kaplama · Silindir kaide ayak · Bukle & taba deri sandalyeler',
    description:
      'Yumuşak oval tabla formu, heykelsi çift sütun kaidesi ve sarıcı sırt destekli tasarım sandalyeleriyle modern yemek alanı.',
    hotspot: { x: 43, y: 42 },
    thumbnail: '/images/yemek-tv-genis.jpg',
    angles: [
      { image: '/images/yemek-tv-genis.jpg', label: 'Yemek Alanı' },
      { image: '/images/tv-duvar-unite.jpg', label: 'Konsol & Masa Uyumu' },
      { image: '/images/mimari-proje.jpg', label: 'Genel Yerleşim' },
    ],
  },
  {
    id: 'forma-tv-duvar',
    code: '07',
    zoneIndex: 1,
    name: 'Forma Mimari TV & Duvar Sistemi',
    category: 'TV Ünitesi',
    price: '₺96.000',
    priceNote: 'Örnek showroom fiyatı · Duvar genişliğine göre projelendirilir',
    dimensions: '380 × 48 × 245 cm (Özel ölçü imalat)',
    materials: 'Mat taş gri ipek lake · Füme cam kapak · Gizli LED niş raflar',
    description:
      'TV panelini, sergileme nişlerini ve kapalı depolama dolaplarını tek bir mimari duvarda toplayan özel ölçü duvar sistemi.',
    hotspot: { x: 76, y: 36 },
    thumbnail: '/images/tv-duvar-unite.jpg',
    angles: [
      { image: '/images/tv-duvar-unite.jpg', label: 'Tam Duvar Görünümü' },
      { image: '/images/salon-konyak-genis.jpg', label: 'Salon İle Bütünlük' },
      { image: '/images/yemek-tv-genis.jpg', label: 'Açısal Görünüm' },
    ],
  },
  {
    id: 'kubo-kademeli-sehpa',
    code: '08',
    zoneIndex: 1,
    name: 'Kubo Kademeli Orta Sehpa',
    category: 'Orta Sehpa',
    price: '₺38.900',
    priceNote: 'Örnek showroom fiyatı · 3 modüllü kademeli takım',
    dimensions: '130 × 110 × 36 cm',
    materials: 'Koyu meşe üst tabla · Taş gri mat lake modüller · Gizli çekmece',
    description:
      'İki alçak puf/sergi platformu ve ana çekmeceli gövdesiyle konyak salon takımıyla birebir bütünleşen modern orta sehpa.',
    hotspot: { x: 56, y: 56 },
    thumbnail: '/images/mimari-proje.jpg',
    angles: [
      { image: '/images/mimari-proje.jpg', label: 'Üstten Görünüm' },
      { image: '/images/tv-duvar-unite.jpg', label: 'Ön Görünüm' },
    ],
  },
  {
    id: 'vetro-fume-yan-sehpa',
    code: '09',
    zoneIndex: 2,
    name: 'Vetro Füme Cam & Deri Yan Sehpa',
    category: 'Yan Sehpa',
    price: '₺21.800',
    priceNote: 'Örnek showroom fiyatı · Stoktan hızlı teslimat',
    dimensions: '68 × 38 × 56 cm',
    materials: 'Temperli füme cam · Mat siyah metal konstrüksiyon · Saraç dikişli taba deri gazetelik',
    description:
      'Koltuk koluna paralel konumlanan, taba hakiki deri dergilik askısı ve füme temperli cam üst tablasıyla seçkin yan sehpa.',
    hotspot: { x: 47, y: 50 },
    thumbnail: '/images/sehpa-deri-cam.jpg',
    angles: [
      { image: '/images/sehpa-deri-cam.jpg', label: 'Üstten Yakın Plan' },
      { image: '/images/sehpa-katalog.jpg', label: 'Traverten İle Kombin' },
    ],
  },
  {
    id: 'pietra-traverten-sehpa',
    code: '10',
    zoneIndex: 2,
    name: 'Pietra Doğal Traverten Sehpa Seti',
    category: 'Yan Sehpa & Dekorasyon',
    price: '₺27.400',
    priceNote: 'Örnek showroom fiyatı · İkili doğal taş silindir set',
    dimensions: 'Ø 48 × 46 cm & Ø 42 × 38 cm',
    materials: 'Doğal damarlı cilasız traverten blok taş',
    description:
      'Her parçası kendine özgü doğal taş damarlarına sahip, mekanlara heykelsi ağırlık kazandıran ikili silindir traverten sehpa.',
    hotspot: { x: 82, y: 60 },
    thumbnail: '/images/sehpa-katalog.jpg',
    angles: [
      { image: '/images/sehpa-katalog.jpg', label: 'Doğal Taş & Katalog' },
      { image: '/images/sehpa-deri-cam.jpg', label: 'Köşe Kompozisyonu' },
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
    title: 'Oturma Grupları',
    priceRange: '₺148.500’den başlayan fiyatlarla',
    shortDescription:
      'Masif ceviz bazalı, konyak hakiki deri detaylı ve modüler ölçülendirilebilen modern koltuk takımları.',
    detailDescription:
      'Fırınlanmış gürgen iskelet, yüksek yoğunluklu oturum süngerleri, masif ceviz alt kasa ve hakiki deri detaylarla üretilen oturma gruplarımız; salonunuzun ölçüsüne ve seçtiğiniz kumaşa göre Ankara Siteler’de özel olarak üretilir.',
    materialLine: 'Masif ceviz kasa · İthal kumaş & hakiki deri',
    image: '/images/koltuk-krem-ceviz.jpg',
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
    title: 'Yemek Odası Takımları',
    priceRange: '₺134.500’den başlayan fiyatlarla',
    shortDescription:
      'Heykelsi kaide ayaklı oval ve lineer yemek masaları, konsollar ve bukle/deri tasarım sandalyeler.',
    detailDescription:
      'Doğal ahşap kaplama ve mat ipek lake yüzeyleri pirinç detaylarla buluşturan yemek odası serimiz; ergonomik sırt sarımlı bukle ve taba deri sandalyelerle eksiksiz bir davet alanı oluşturur.',
    materialLine: 'Doğal kaplama · Lake konsol · Bukle & deri sandalye',
    image: '/images/yemek-tv-genis.jpg',
    angles: [
      { image: '/images/yemek-tv-genis.jpg', label: 'Aurelia Oval Yemek' },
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
    title: 'TV Ünitesi & Duvar Sistemleri',
    priceRange: '₺96.000’den başlayan fiyatlarla',
    shortDescription:
      'Duvar ölçüsüne özel üretilen entegre kitaplıklı, gizli aydınlatmalı ve füme cam vitrinli duvar sistemleri.',
    detailDescription:
      'Kablo karmaşasını tamamen gizleyen, dikey ahşap paneller, mat lake dolaplar ve LED aydınlatmalı niş raflarla bütünleşen duvar sistemlerini duvarınızın net ölçüsüne göre projelendirip üretiyoruz.',
    materialLine: 'Özel ölçü duvar paneli · Entegre vitrin & aydınlatma',
    image: '/images/tv-duvar-unite.jpg',
    angles: [
      { image: '/images/tv-duvar-unite.jpg', label: 'Forma TV Duvar Ünitesi' },
      { image: '/images/salon-konyak-genis.jpg', label: 'Salon Bütünlüğü' },
      { image: '/images/yemek-tv-genis.jpg', label: 'Açısal Görünüm' },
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
    title: 'Orta & Yan Sehpa Koleksiyonu',
    priceRange: '₺21.800’den başlayan fiyatlarla',
    shortDescription:
      'Doğal traverten silindir sehpalar, çift katmanlı ceviz orta sehpalar ve deri gazetelikli füme cam yan sehpalar.',
    detailDescription:
      'Doğal travertenin heykelsi dokusu, masif cevizin sıcak hareleri ve temperli füme camın zarafetini tek koleksiyonda sunuyoruz.',
    materialLine: 'Doğal traverten · Ceviz kaplama · Füme cam & deri',
    image: '/images/sehpa-deri-cam.jpg',
    angles: [
      { image: '/images/sehpa-deri-cam.jpg', label: 'Vetro Füme Cam & Deri' },
      { image: '/images/sehpa-katalog.jpg', label: 'Pietra Traverten Set' },
      { image: '/images/salon-genel.jpg', label: 'Nero Ceviz Orta Sehpa' },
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
    title: 'Aksesuar & Aydınlatma Kürasyonu',
    priceRange: '₺32.500’den başlayan aydınlatmalar',
    shortDescription:
      'El işçiliği geometrik pirinç sarkıt avizeler, pirinç çerçeveli boy aynaları, heykelsi objeler ve halılar.',
    detailDescription:
      'Karacakaya Caddesi showroom’umuzda mobilya seçiminizi tamamlayan özel tasarım sarkıt avizeleri, boy aynası seperatörleri, şamdan ve seramik objeleri tek çatı altında bir araya getiriyoruz.',
    materialLine: 'Özel sarkıt aydınlatma · Dekoratif obje & ayna',
    image: '/images/aksesuar-detay.jpg',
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
    title: 'İç Mimari Proje & Özel Üretim',
    priceRange: 'Proje bazlı özel teklif',
    shortDescription:
      'Konut, villa, ofis ve balkon projeleri için yerinden ölçü alımı, 3D planlama ve Türkiye geneli teslimat.',
    detailDescription:
      'Hayalinizdeki mobilyayı veya tüm evinizin iç mekan kurgusunu mağaza yöneticimiz, iç mimarlarımız ve üretim şeflerimizle birlikte sıfırdan tasarlıyor; Türkiye ve yurt dışına güvenle sevk ediyoruz.',
    materialLine: 'Yerinde keşif · Özel imalat · Anahtar teslim kurulum',
    image: '/images/mimari-proje.jpg',
    angles: [
      { image: '/images/mimari-proje.jpg', label: 'Bütüncül Salon Projesi' },
      { image: '/images/showroom-panorama.jpg', label: 'Ana Showroom Kurgusu' },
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
    image: '/images/showroom-panorama.jpg',
    featured: true,
  },
  {
    id: 'g2',
    number: '02',
    title: 'Konyak Deri, Yemek & TV Alanı',
    subtitle: 'Oval yemek masası, bukle sandalyeler ve entegre mimari TV duvar sistemi',
    image: '/images/yemek-tv-genis.jpg',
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
