// Foto produk dipotong dari kolase supaya teks kode yang tertanam di pojok atas tidak ikut terlihat.
// 'bottom': tampak belakang & depan di setengah bawah kolase.
// 'top': panel atas pada kolase 2 varian (panel setinggi setengah gambar).
export default function ProductPhoto({ product, className = '', eager = false }) {
  const isTop = product.crop === 'top'
  return (
    <div className={`relative aspect-square overflow-hidden bg-white ${className}`}>
      <img
        src={product.image}
        alt={`${product.code} ${product.name}, tampak belakang dan depan`}
        loading={eager ? 'eager' : 'lazy'}
        className={
          isTop
            ? 'absolute -top-1 left-[-6.25%] w-[112.5%] max-w-none'
            : 'h-full w-full scale-[1.04] object-cover object-bottom'
        }
      />
    </div>
  )
}
