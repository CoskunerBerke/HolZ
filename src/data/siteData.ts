export interface HeroStage {
  index: string
  code: string
  headlineLines: string[]
  caption: string
  spec: string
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
  shortDescription: string
  detailDescription: string
  materialLine: string
  image: string
  secondaryImage: string
  specs: string[]
}

export interface ReviewItem {
  id: string
  author: string
  role: string
  rating: number
  text: string
  project: string
}

export interface GalleryItem {
  id: string
  number: string
  title: string
  subtitle: string
  image: string
  featured: boolean
}

export const SITE_INFO = {
  brand: 'HOLZ CONCEPT',
  tagline: 'Mimarlık · Üretim · Proje · Tasarım',
  phoneDisplay: '(0312) 350 00 58',
  phoneCompact: '0312 350 00 58',
  phoneHref: 'tel:+903123500058',
  addressShort: 'Karacakaya Cad. No:174, Siteler / Ankara',
  addressFull: 'Önder Mahallesi, Karacakaya Caddesi No:174, Siteler, Altındağ / Ankara',
  workingHoursWeekday: 'Pazartesi – Cumartesi: 09:00 – 19:00',
  workingHoursSunday: 'Pazar: Randevu ile',
  googleRating: '4.8',
  googleReviewCount: 29,
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Karacakaya+Cad+No+174,+Siteler,+Altindag,+Ankara&hl=tr&z=16&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Holz+Concept+Karacakaya+Cad+No+174+Siteler+Altindag+Ankara',
} as const

export const NAV_LINKS = [
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Ürünler', href: '#urunler' },
  { label: 'Yorumlar', href: '#yorumlar' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'İletişim', href: '#iletisim' },
] as const

export const HERO_STAGES: HeroStage[] = [
  {
    index: '01',
    code: 'MİMARİ PLAN & SHOWROOM',
    headlineLines: ['MİMARİ.', 'ZANAAT.', 'VE MEKAN.'],
    caption:
      'Ankara Siteler’de doğal ahşap, rafine döşeme işçiliği ve bütüncül iç mimari kurguyu tek çatı altında buluşturuyoruz.',
    spec: 'KARACAKAYA CAD. NO:174 · SİTELER',
    image: '/images/hero-poster.jpg',
    alt: 'Holz Concept Ankara Siteler ana showroom görünümü',
  },
  {
    index: '02',
    code: 'MASİF CEVİZ & DOKU',
    headlineLines: ['DOĞAL AHŞAP.', 'ÖLÇÜLÜ FORM.'],
    caption:
      'Masif ceviz bazalar, seçkin dokuma kumaşlar ve hakiki deri detaylarla her oturma grubunu mekanın ölçüsüne göre üretiyoruz.',
    spec: 'MASİF CEVİZ BAZA · ÖZEL KUMAŞ KARTELASI',
    image: '/images/salon-genel.jpg',
    alt: 'Masif ceviz bazalı oturma grubu ve çift katlı orta sehpa',
  },
  {
    index: '03',
    code: 'YAŞAM & YEMEK KURGUSU',
    headlineLines: ['BÜTÜNCÜL.', 'İÇ MİMARİ.'],
    caption:
      'Konyak deri koltuklar, heykelsi oval yemek masaları ve duvar boyu TV sistemleriyle mekanın tamamında tek dil.',
    spec: 'SALON · YEMEK ODASI · TV DUVAR SİSTEMLERİ',
    image: '/images/yemek-tv-genis.jpg',
    alt: 'Konyak deri oturma grubu, oval yemek masası ve mimari TV ünitesi',
  },
  {
    index: '04',
    code: 'HOLZ CONCEPT VİTRİN',
    headlineLines: ['AHŞAP.', 'TASARIM.', 'VE MEKAN.'],
    caption:
      'İmalattan doğrudan showroom’a; konut, villa ve ofisler için zamansız mobilya koleksiyonları ve kişiye özel proje uygulaması.',
    spec: 'MİMARLIK · ÜRETİM · PROJE · TASARIM',
    image: '/images/showroom-panorama.jpg',
    alt: 'Holz Concept akşam ambiyanslı panoramik showroom görünümü',
  },
]

export const CORPORATE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Mimarlık',
    description:
      'Her mekanın ışık, aks ve sirkülasyon dengesine göre yerleşim planı çıkarıyor; mobilyayı mekanın doğal bir parçası haline getiriyoruz.',
  },
  {
    number: '02',
    title: 'Üretim',
    description:
      'Ankara Siteler’in köklü mobilya ustalığını güncel üretim teknikleriyle birleştirerek masif ahşap, lake ve döşeme işçiliğini kendi kontrolümüzde yönetiyoruz.',
  },
  {
    number: '03',
    title: 'Proje',
    description:
      'Daire, villa ve yönetici ofisleri için yerinden ölçü alımından nakliye ve yerinde kuruluma kadar uçtan uca anahtar teslim süreç yürütüyoruz.',
  },
  {
    number: '04',
    title: 'Tasarım',
    description:
      'Doğal ceviz kaplama, traverten taş, füme cam, pirinç ve yüksek yoğunluklu döşemelik kumaşlarla yıllar boyu geçerliliğini koruyan koleksiyonlar hazırlıyoruz.',
  },
]

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'oturma-gruplari',
    number: '01',
    title: 'Oturma Grupları',
    shortDescription:
      'Masif ceviz bazalı, derin oturumlu ve modüler planlanabilen modern koltuk ve köşe takımları.',
    detailDescription:
      'Fırınlanmış gürgen iskelet, yüksek yoğunluklu konfor süngerleri ve masif ceviz alt kasa detaylarıyla üretilen oturma gruplarımız; salonunuzun ölçüsüne, kumaş dokusuna ve deri kırlent kombinasyonuna göre tamamen özelleştirilebilir.',
    materialLine: 'Masif ceviz kasa · İthal kumaş & hakiki deri',
    image: '/images/koltuk-krem-ceviz.jpg',
    secondaryImage: '/images/koltuk-antrasit-ayna.jpg',
    specs: [
      'Mekana göre özel en, derinlik ve köşe ölçülendirme',
      'Leke tutmayan ithal keten, bukle ve nubuk kumaş kartelası',
      'Doğal masif ceviz kasa ve statik boyalı metal ayak alternatifleri',
      'İki yıl üretim ve iskelet garantisi ile yerinde teslimat',
    ],
  },
  {
    id: 'yemek-odasi',
    number: '02',
    title: 'Yemek Odası Takımları',
    shortDescription:
      'Heykelsi kaide ayaklı oval ve lineer yemek masaları, konsollar ve ergonomik döşemeli sandalyeler.',
    detailDescription:
      'Ahşap kaplama ve mat lake yüzeyleri pirinç detaylarla buluşturan yemek odası koleksiyonumuz; hem kalabalık davetlere hem günlük kullanıma uygun dayanıklı üst yüzeyler ve sırt destekli tasarım sandalyeler sunar.',
    materialLine: 'Doğal kaplama · Lake konsol · Bukle & deri sandalye',
    image: '/images/yemek-tv-genis.jpg',
    secondaryImage: '/images/mimari-proje.jpg',
    specs: [
      '6, 8 ve 10 kişilik sabit veya açılır masa seçenekleri',
      'Çizilmeye dirençli doğal kaplama ve mat ipek lake yüzeyler',
      'Konyak deri ve krem bukle döşemeli ergonomik sandalye serisi',
      'Frenli menteşe ve gizli bölmeli uyumlu konsol tasarımları',
    ],
  },
  {
    id: 'tv-unitesi',
    number: '03',
    title: 'TV Ünitesi & Duvar Sistemleri',
    shortDescription:
      'Duvar ölçüsüne göre şekillenen entegre kitaplıklı, gizli aydınlatmalı ve panelli mimari TV üniteleri.',
    detailDescription:
      'Kablo karmaşasını tamamen gizleyen, akustik çıta paneller ve cam/metal vitrin raflarıyla bütünleşen duvar sistemlerimizi doğrudan evinizin duvar ölçüsüne göre projelendirip Ankara Siteler’de üretiyoruz.',
    materialLine: 'Özel ölçü duvar paneli · Entegre vitrin & aydınlatma',
    image: '/images/tv-duvar-unite.jpg',
    secondaryImage: '/images/yemek-tv-genis.jpg',
    specs: [
      'Duvar genişliği ve tavan yüksekliğine birebir proje üretimi',
      'Gizli kablo kanalı, dokunmatik kapak ve yumuşak kapanış mekanizması',
      'Sıcak LED vitrin aydınlatması ve bronz cam kapak opsiyonları',
      'Uzman montaj ekibi ile temiz ve hassas duvar kurulumu',
    ],
  },
  {
    id: 'sehpa-koleksiyonu',
    number: '04',
    title: 'Orta & Yan Sehpa Koleksiyonu',
    shortDescription:
      'Doğal traverten silindir sehpalar, çift katmanlı ceviz orta sehpalar ve deri gazetelikli füme cam yan sehpalar.',
    detailDescription:
      'Salonun odak noktasını belirleyen sehpa koleksiyonumuzda doğal taşın ağırlığını, masif ahşabın sıcaklığını ve füme camın hafifliğini bir araya getiriyoruz.',
    materialLine: 'Doğal traverten · Ceviz kaplama · Füme cam & deri',
    image: '/images/sehpa-katalog.jpg',
    secondaryImage: '/images/sehpa-deri-cam.jpg',
    specs: [
      'Tek parça doğal traverten ve mermer silindir yan sehpalar',
      'İç içe geçen çift katlı veya kademeli orta sehpa modülleri',
      'Temperli füme cam, mat siyah metal ve saraç dikişli deri detaylar',
      'Oturma grubu ölçüsüne uyumlu özel ebat üretim imkanı',
    ],
  },
  {
    id: 'aksesuar-aydinlatma',
    number: '05',
    title: 'Aksesuar & Aydınlatma Kürasyonu',
    shortDescription:
      'Mekanın atmosferini tamamlayan özel tasarım sarkıt avizeler, heykelsi objeler, aynalar ve halılar.',
    detailDescription:
      'Mobilya seçimini tek başına bırakmıyor; Karacakaya Caddesi showroom’umuzda pirinç işlemeli sarkıt avizelerden seramik vazolar ve tasarım heykellere kadar mekanı bütünleyen tüm detayları birlikte kurguluyoruz.',
    materialLine: 'Özel sarkıt aydınlatma · Dekoratif obje & ayna',
    image: '/images/aksesuar-detay.jpg',
    secondaryImage: '/images/salon-genel.jpg',
    specs: [
      'Geometrik pirinç sarkıt avize ve yemek masası üstü aydınlatmalar',
      'Boy aynası seperatör sistemleri ve metal çerçeveli duvar aynaları',
      'El yapımı seramik vazolar, şamdanlar ve heykelsi masa üstü objeler',
      'Mobilya paletiyle birebir eşleşen özel dokuma salon halıları',
    ],
  },
  {
    id: 'ic-mimari-proje',
    number: '06',
    title: 'İç Mimari Proje & Özel Üretim',
    shortDescription:
      'Konut, villa ve ofisler için yerinden keşif, malzeme kombinasyonu, 3D yerleşim ve özel imalat.',
    detailDescription:
      'Yeni taşınacağınız veya yenileyeceğiniz yaşam alanları için yalnızca parça mobilya değil, tüm evin renk, doku ve ölçü uyumunu planlayan kapsamlı iç mimari danışmanlık ve üretim hizmeti sunuyoruz.',
    materialLine: 'Yerinde keşif · Özel imalat · Anahtar teslim kurulum',
    image: '/images/mimari-proje.jpg',
    secondaryImage: '/images/showroom-panorama.jpg',
    specs: [
      'Ankara içi ücretsiz keşif, rölöve ve mekan yerleşim planlaması',
      'Kumaş, deri, ahşap cila ve metal renk kartelası eşleştirme',
      'Türkiye geneli sigortalı sevkiyat ve profesyonel montaj ekibi',
      'Mimar ve iç mimarlık ofislerine özel proje bazlı üretim desteği',
    ],
  },
]

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Emre K.',
    role: 'Çankaya · Salon & Yemek Odası',
    rating: 5,
    text: 'Siteler’de onlarca mağaza gezdikten sonra malzeme kalitesi ve modern çizgisiyle hemen ayrıldı. Masif ceviz bazalı koltuk takımımız ve orta sehpamız tam konuştuğumuz tarihte ve kusursuz işçilikle teslim edildi.',
    project: 'Oturma Grubu & Sehpa',
  },
  {
    id: 'r2',
    author: 'Selin A.',
    role: 'İç Mimar · İncek Villa Projesi',
    rating: 5,
    text: 'Müşterimizin salonu için özel ölçü TV ünitesi ve yemek masasını birlikte çalıştık. Cila tonundan kumaş dikişine kadar teknik çizime sadık kaldılar; proje ortağı olarak çalışması çok rahat bir ekip.',
    project: 'Özel Ölçü TV Ünitesi',
  },
  {
    id: 'r3',
    author: 'Murat & Deniz Y.',
    role: 'Ümitköy · Ev Yenileme',
    rating: 5,
    text: 'Konyak deri detaylı koltuk takımı ve oval yemek masasını showroom’da görüp kendi salon ölçümüze göre uyarlattık. Kumaş seçimi konusunda çok sabırlı yönlendirdiler, eve yerleşince bütünlük harika oldu.',
    project: 'Salon & Yemek Takımı',
  },
  {
    id: 'r4',
    author: 'Hakan T.',
    role: 'Beysukent · Konut Projesi',
    rating: 5,
    text: 'Sadece mobilya değil; traverten yan sehpalar, pirinç aydınlatma ve masa üstü aksesuarlara kadar tek yerden çözüm aldık. İmalattan doğrudan iletişim kurabilmek güven veriyor.',
    project: 'Aksesuar & Aydınlatma',
  },
  {
    id: 'r5',
    author: 'Zeynep Ö.',
    role: 'Oran · Daire Dekorasyonu',
    rating: 5,
    text: 'Showroom atmosferi zaten kalitesini ilk adımda hissettiriyor. Teslimat ve kurulum ekibi de çok özenliydi; kapı girişinden montaja kadar tek bir çizik olmadan her şeyi yerleştirip teslim ettiler.',
    project: 'Anahtar Teslim Salon',
  },
  {
    id: 'r6',
    author: 'Burak D.',
    role: 'Çayyolu · Yönetici Ofisi',
    rating: 5,
    text: 'Ofisimizin bekleme alanı ve toplantı bölümü için özel ölçü sehpa ve oturma grupları yaptırdık. Deri işçiliği ve metal aksam kalitesi beklediğimizin üzerinde çıktı.',
    project: 'Ofis Özel Üretim',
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
    title: 'Konyak Deri & Yemek Alanı',
    subtitle: 'Oval yemek masası, bukle sandalyeler ve entegre mimari TV duvar sistemi',
    image: '/images/yemek-tv-genis.jpg',
    featured: true,
  },
  {
    id: 'g3',
    number: '03',
    title: 'Krem Dokuma & Masif Baza',
    subtitle: 'Doğal ceviz alt kasa ve hakiki kahve deri kırlent detayı',
    image: '/images/koltuk-krem-ceviz.jpg',
    featured: true,
  },
  {
    id: 'g4',
    number: '04',
    title: 'Antrasit Oturma & Ayna Seperatör',
    subtitle: 'Pirinç çerçeveli boy aynaları önünde modern antrasit salon kurgusu',
    image: '/images/koltuk-antrasit-ayna.jpg',
    featured: true,
  },
  {
    id: 'g5',
    number: '05',
    title: 'Mimari TV Duvar Ünitesi',
    subtitle: 'Özel ölçü niş kitaplık, mat lake modüller ve sıcak LED vurgular',
    image: '/images/tv-duvar-unite.jpg',
    featured: false,
  },
  {
    id: 'g6',
    number: '06',
    title: 'Traverten & Füme Cam Sehpalar',
    subtitle: 'Doğal taş silindir sehpa, deri gazetelikli füme cam tasarım ve katalog',
    image: '/images/sehpa-deri-cam.jpg',
    featured: false,
  },
  {
    id: 'g7',
    number: '07',
    title: 'Aksesuar & Pirinç Detaylar',
    subtitle: 'El işçiliği sarkıt avizeler, heykelsi objeler ve tamamlayıcı dokular',
    image: '/images/aksesuar-detay.jpg',
    featured: false,
  },
  {
    id: 'g8',
    number: '08',
    title: 'Dikiş & Malzeme İşçiliği',
    subtitle: 'Yakın plan dokuma kumaş biye dikişleri ve hakiki deri yastık detayı',
    image: '/images/kumas-deri-detay.jpg',
    featured: false,
  },
]
