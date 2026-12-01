// Data katalog. Ubah nama, deskripsi, dan ukuran sesuai stok.
// crop: bagian foto kolase yang tampil di kartu ('bottom' = tampak belakang & depan, 'top' = bagian atas).
export const SIZES = [28, 29, 30, 31, 32, 33, 34, 36, 38]

export const WASHES = [
  { id: 'all', label: 'Semua' },
  { id: 'light', label: 'Light wash' },
  { id: 'medium', label: 'Medium wash' },
  { id: 'dark', label: 'Dark wash' },
  { id: 'black', label: 'Black' },
]

export const products = [
  {
    code: 'TR6555',
    name: 'Vintage light wash',
    wash: 'light',
    fit: 'Straight',
    stitch: 'Rope stitch krem',
    hardware: 'Kancing tembaga',
    description:
      'Light wash pudar bernuansa vintage. Jahitan rope krem membentuk tapal kuda di saku belakang, saku flap berkancing, dan kancing logam warna tembaga.',
    image: '/products/tr6555.jpg',
    crop: 'bottom',
    isNew: true,
  },
  {
    code: 'TR6333',
    name: 'Stone blue flap',
    wash: 'medium',
    fit: 'Slim straight',
    stitch: 'Jahitan ganda putih',
    hardware: 'Kancing perak',
    description:
      'Medium blue dengan whiskers jelas di paha. Jahitan putih tebal yang kontras, saku flap di belakang, dan kancing perak di saku koin depan.',
    image: '/products/tr6333.jpg',
    crop: 'bottom',
    isNew: true,
  },
  {
    code: 'TR888N',
    name: 'Indigo navy stitch',
    wash: 'dark',
    fit: 'Straight',
    stitch: 'Putih dan navy',
    hardware: 'Kancing perunggu',
    description:
      'Indigo gelap dengan jahitan dua warna, putih dan navy. Kancing perunggu, saku flap di belakang, dan efek pudar di paha dan lutut.',
    image: '/products/tr888n.jpg',
    crop: 'bottom',
    isNew: false,
  },
  {
    code: 'TR6111',
    name: 'Washed black red',
    wash: 'black',
    fit: 'Straight',
    stitch: 'Rope stitch merah',
    hardware: 'Kancing hitam',
    description:
      'Washed black bernuansa keunguan dengan jahitan merah tebal. Kancing hitam doff dan saku flap di belakang.',
    image: '/products/tr6111.jpg',
    crop: 'bottom',
    isNew: false,
  },
  {
    code: 'TR-CONTRAST',
    name: 'Contrast edition',
    wash: 'dark',
    fit: 'Straight',
    stitch: 'Putih atau merah',
    hardware: 'Kancing perak',
    description:
      'Dua varian: raw navy dengan jahitan putih dan aksen merah, atau black dengan jahitan merah tebal. Sebutkan varian yang Anda pilih saat memesan.',
    image: '/products/tr-contrast.jpg',
    crop: 'top',
    isNew: false,
    variants: ['Navy / putih', 'Black / merah'],
  },
]

export const HERO_PRODUCT = products.find((p) => p.code === 'TR888N')

