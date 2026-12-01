// Nomor WhatsApp toko: 0881-0825-65159, ditulis format internasional (62 + nomor tanpa 0 di depan)
export const WHATSAPP_NUMBER = '62881082565159'
export const INSTAGRAM = 'oetamaapparel.id'

// Ubah kalimat di bawah ini sesuai keinginan
export const WA_DEFAULT_MESSAGE =
  'Halo Oetama Apparel, saya lihat katalog jeans di website dan ingin bertanya lebih lanjut.'

export function waProductMessage({ code, name, variant, size }) {
  return [
    'Halo Oetama Apparel, saya tertarik dengan model ini dari katalog:',
    `• Kode: ${code} (${name})`,
    variant ? `• Varian: ${variant}` : null,
    `• Ukuran: ${size ?? 'belum dipilih'}`,
    '',
    'Apakah masih tersedia?',
  ]
    .filter((l) => l !== null)
    .join('\n')
}

export function waLink(message = WA_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
