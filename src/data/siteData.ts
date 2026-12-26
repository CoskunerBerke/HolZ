export * from './products'
import type { PillarItem, ReviewItem } from './products'

export const SITE_INFO = {
  brand: 'HOLZ',
  tagline: 'Mimarlık · Üretim · Proje · Tasarım',
  websiteUrl: 'https://www.holz.com.tr',
  websiteDisplay: 'www.holz.com.tr',
  phoneDisplay: '0312 350 00 58',
  phoneCompact: '0312 350 00 58',
  phoneHref: 'tel:+903123500058',
  mobileDisplay: '0532 678 08 27',
  mobileHref: 'tel:+905326780827',
  email: 'info@holz.com.tr',
  emailHref: 'mailto:info@holz.com.tr',
  whatsappNumber: '905326780827',
  whatsappHref:
    'https://wa.me/905326780827?text=Merhaba%20HOLZ%2C%20%C3%B6zel%20%C3%B6l%C3%A7%C3%BC%20mobilya%20%C3%BCretimi%20ve%20showroom%20randevusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.',
  instagramHandle: '@holzmobilya',
  instagramUrl: 'https://www.instagram.com/holzmobilya/',
  instagramReelsUrl: 'https://www.instagram.com/holzmobilya/reels/',
  addressShort: 'Karacakaya Cd. No:174, Siteler / Ankara',
  addressFull: 'Altınpark, Karacakaya Cd. No:174, 06160 Altındağ / Ankara',
  factoryAddressShort: 'Demirhendek Cd. No:20, Siteler / Ankara',
  factoryAddressFull: 'Demirhendek Cd. No:20, Siteler / Altındağ / Ankara',
  factoryMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Demirhendek+Cd.+No:20,+Siteler,+Altindag,+Ankara',
  workingHoursWeekday: 'Pazartesi – Cumartesi: 09:00 – 19:00',
  workingHoursSunday: 'Pazar: 12:00 – 18:00',
  googleRating: '4.8',
  googleReviewCount: 29,
  googleMapsUrl:
    'https://www.google.com/maps/place/HOLZ/@39.9559305,32.9055805,17z/data=!3m1!4b1!4m6!3m5!1s0x14d34df12923750b:0x5bbae07d3c9c8720!8m2!3d39.9559305!4d32.9055805!16s%2Fg%2F11g6nz1prd',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=39.9559305,32.9055805&hl=tr&z=16&output=embed',
  mapsSatelliteEmbedUrl:
    'https://maps.google.com/maps?q=39.9559305,32.9055805&hl=tr&t=k&z=19&output=embed',
  mapsStreetViewUrl:
    'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=39.9559305,32.9055805',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=39.9559305,32.9055805',
} as const

export const NAV_LINKS = [
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Ürünler', href: '#urunler' },
  { label: 'Showroom', href: '#showroom' },
  { label: 'Yorumlar', href: '#yorumlar' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'İletişim', href: '#iletisim' },
] as const

export const CORPORATE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Mimarlık',
    description:
      'Bir mühendis gözüyle önce ergonomi gelir. İç mimar ekibimiz hayal gücünüzü bozmadan, mekânınıza en doğru ve yaşanabilir ölçüyü kazandırır.',
  },
  {
    number: '02',
    title: 'Üretim',
    description:
      'İşin mutfağından gelen 10 yılı aşkın üretim müdürlüğü birikimiyle, bir evin A’dan Z’ye tüm mobilyalarını kendi Siteler atölyemizde imal ediyoruz.',
  },
  {
    number: '03',
    title: 'Proje',
    description:
      'Özel yaşam alanları ve giyinme odalarının yanı sıra otel, villa ve mimarlık ofisi projelerine teknik üretim ve corner desteği sağlıyoruz.',
  },
  {
    number: '04',
    title: 'Tasarım',
    description:
      'Modern Luxury çizgimizi doğal masif ahşabın kalıcılığıyla buluşturuyor; satış öncesinden teslim sonrasına kadar süren şeffaf bir güven sunuyoruz.',
  },
]

// 100% REAL VERBATIM GOOGLE MAPS REVIEWS FROM HOLZ (Altınpark, Karacakaya Cd. No:174, Siteler / Ankara)
export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'gm-2',
    author: 'Busra Caliskan',
    rating: 5,
    date: 'Google Haritalar · 3 yıl önce',
    text: 'İbrahim beyin ilgisi desteği için öncelikle tüm süreç için teşekkür ediyoruz. Beğendiğimiz hayalimizdeki karyolanın tamamen aynısını yaptılar. İşçilik malzeme teslimat her şey o kadar kusursuzdu ki, iyiki bu firmayı tercih etmişiz. İyi çalışmalar ve başarılarınızın devamını dilerim.',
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
    text: 'HOLZ “Luxury Modern tarzda Kaliteye ulaşabileceğiniz, hayallerinizi evinize kuracak Ankara’daki adresiniz”',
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
    id: 'gm-14',
    author: 'AMJAD NAJJAR',
    rating: 5,
    date: 'Google Haritalar · 8 yıl önce',
    text: 'مكان جيد فيه أفضل البضائع ويوجد شحن لجميع انحاء العالم',
    translation: 'En kaliteli ürünlerin bulunduğu harika bir yer ve dünyanın her yerine sevkiyat mevcut.',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const HOLZ_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'HOLZ Ankara Siteler mağaza ve fabrika adresleri ile çalışma saatleri nedir?',
    answer:
      'Mağaza / Showroom’umuz Altınpark, Karacakaya Cd. No:174, 06160 Altındağ / Ankara adresinde; üretim fabrikamız ise Demirhendek Cd. No:20, Siteler / Altındağ / Ankara adresinde yer alır. Pazartesi – Cumartesi 09:00 – 19:00, Pazar 12:00 – 18:00 saatleri arasında hizmet veriyoruz.',
  },
  {
    question: 'Showroom koleksiyonlarını evimin ölçüsüne ve rengine göre uyarlayabilir miyim?',
    answer:
      'Evet. Giorno, Moncloud, Gusto, Gogan, Rocci ve Suma koleksiyonlarımız ile 32 parçalık katalog seçkimizi kendi atölyemizde odanızın ölçüsüne, seçtiğiniz kumaşa ve 80 renkli Kastamonu Entegre Vision 2026 kartelasına göre uyarlıyoruz.',
  },
  {
    question: 'Beğendiğim bir tasarım fotoğrafını göndersem üretebilir misiniz?',
    answer:
      'Evet. Sitemizdeki Tasarım & Proje alanından veya WhatsApp (0532 678 08 27) üzerinden görsel ve ölçülerinizi paylaştığınızda iç mimar ekibimiz aynı gün teknik değerlendirme ve üretim planını iletir.',
  },
  {
    question: 'Üretim ve teslimat süresi ne kadar, Ankara dışına sevkiyat var mı?',
    answer:
      'Koleksiyon ve kişiselleştirme kapsamına göre üretim süresi ortalama 15–35 iş günüdür. Ankara içinde kendi ekibimizle kurulum yapıyor, Türkiye geneli ve yurt dışına güvenli sevkiyat gerçekleştiriyoruz.',
  },
  {
    question: 'HOLZ mobilya fiyatlarını nasıl öğrenebilirim?',
    answer:
      'Fiyatlarımız seçilen ölçü, kumaş ve ahşap/mermer yüzeyine göre şekillendiği için güncel teklif bilgisini 0312 350 00 58, 0532 678 08 27 veya info@holz.com.tr üzerinden doğrudan paylaşıyoruz.',
  },
  {
    question: 'HOLZ showroom’unda hangi malzeme ve yüzey seçenekleri sunuluyor?',
    answer:
      'Yağlı Amerikan cevizi, fırçalı füme meşe, doğal Roma traverteni, Calacatta damarlı porselen/mermer, temperli füme cam, ekru bukle/nubuk/ipek kadife kumaşlar ve 80 resmi Kastamonu Entegre Vision 2026 & Fantasy Colors yüzeyi sunulur.',
  },
]


