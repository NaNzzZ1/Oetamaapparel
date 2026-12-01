// Ganti dengan nomor WhatsApp toko (format internasional, tanpa + atau spasi)
export const WHATSAPP_NUMBER = '6281234567890'
export const INSTAGRAM = 'oetamaapparel.id'

export function waLink(message = 'Halo Oetama Apparel, saya ingin bertanya tentang koleksi jeans.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
