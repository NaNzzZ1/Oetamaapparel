// Data katalog. Ubah nama, deskripsi, harga, dan ukuran sesuai stok.
// price: isi angka (mis. 450000) untuk menampilkan harga, atau null untuk "Tanya harga".
export const SIZES = [28, 29, 30, 31, 32, 33, 34, 36, 38]

export const WASHES = [
  { id: 'all', label: 'Semua' },
  { id: 'light', label: 'Light Wash' },
  { id: 'medium', label: 'Medium Wash' },
  { id: 'dark', label: 'Dark Wash' },
  { id: 'black', label: 'Black' },
]

export const products = [
  {
    code: 'TR6555',
    name: 'Vintage Light Wash',
    wash: 'light',
    fit: 'Straight',
    stitch: 'Cream rope stitch',
    hardware: 'Kancing tembaga antik',
    description:
      'Light wash pudar dengan efek vintage halus. Jahitan rope warna krem di saku belakang berbentuk tapal kuda, saku flap berkancing, dan kancing logam bernuansa antik.',
    image: '/products/tr6555.jpg',
    price: null,
    isNew: true,
  },
  {
    code: 'TR6333',
    name: 'Stone Blue Flap',
    wash: 'medium',
    fit: 'Slim Straight',
    stitch: 'White double stitch',
    hardware: 'Kancing perak',
    description:
      'Medium blue dengan whiskers tegas di area paha. Jahitan putih tebal kontras, saku flap belakang, dan kancing perak di saku koin depan.',
    image: '/products/tr6333.jpg',
    price: null,
    isNew: true,
  },
  {
    code: 'TR888N',
    name: 'Indigo Navy Stitch',
    wash: 'dark',
    fit: 'Straight',
    stitch: 'Putih + navy',
    hardware: 'Kancing perunggu',
    description:
      'Indigo gelap dengan detail jahitan dua warna — putih dan navy. Kancing perunggu, saku flap belakang, dan fading natural yang makin berkarakter seiring dipakai.',
    image: '/products/tr888n.jpg',
    price: null,
    isNew: false,
  },
  {
    code: 'TR6111',
    name: 'Washed Black Red',
    wash: 'black',
    fit: 'Straight',
    stitch: 'Red rope stitch',
    hardware: 'Kancing hitam',
    description:
      'Washed black dengan sentuhan keunguan dan jahitan merah tebal yang mencolok. Kancing hitam doff dan saku flap — pilihan paling statement di koleksi.',
    image: '/products/tr6111.jpg',
    price: null,
    isNew: false,
  },
  {
    code: 'TR-CONTRAST',
    name: 'Contrast Edition',
    wash: 'dark',
    fit: 'Straight',
    stitch: 'Putih / merah',
    hardware: 'Kancing perak',
    description:
      'Tersedia dua varian: raw navy dengan jahitan putih & logo merah, serta black dengan jahitan merah tebal. Sebutkan varian yang diinginkan saat memesan.',
    image: '/products/tr-contrast.jpg',
    price: null,
    isNew: false,
    variants: ['Navy / White', 'Black / Red'],
  },
]

export function formatPrice(price) {
  if (price == null) return 'Tanya harga'
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)
}
