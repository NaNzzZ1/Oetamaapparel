import { useEffect, useState } from 'react'
import { SIZES, formatPrice } from '../data/products.js'
import { waLink } from '../config.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function ProductModal({ product, onClose }) {
  const [size, setSize] = useState(null)
  const [variant, setVariant] = useState(product.variants?.[0] ?? null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const message = [
    'Halo Oetama Apparel, saya ingin memesan:',
    `• Kode: ${product.code} — ${product.name}`,
    variant ? `• Varian: ${variant}` : null,
    `• Ukuran: ${size ?? '(belum dipilih)'}`,
    '',
    'Apakah stoknya tersedia?',
  ]
    .filter((l) => l !== null)
    .join('\n')

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 md:items-center md:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.code}
        onClick={(e) => e.stopPropagation()}
        className="fade-up grid max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-paper md:grid-cols-2"
      >
        <div className="bg-white">
          <img src={product.image} alt={`${product.code} ${product.name}`} className="h-full w-full object-contain" />
        </div>

        <div className="relative flex flex-col p-6 md:p-10">
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center border border-ink/15 text-lg hover:border-ink"
          >
            ×
          </button>

          <p className="eyebrow text-stone">{product.isNew ? 'New Arrival' : 'Koleksi'}</p>
          <h2 className="mt-3 font-wide text-4xl font-extrabold leading-none">{product.code}</h2>
          <p className="mt-2 text-stone">{product.name}</p>
          <p className="mt-6 text-2xl font-semibold">{formatPrice(product.price)}</p>

          <p className="mt-6 leading-relaxed text-ink/75">{product.description}</p>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-y border-ink/10 py-5 text-sm">
            <div>
              <dt className="eyebrow text-[10px] text-stone">Fit</dt>
              <dd className="mt-1.5 font-medium">{product.fit}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[10px] text-stone">Jahitan</dt>
              <dd className="mt-1.5 font-medium">{product.stitch}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[10px] text-stone">Hardware</dt>
              <dd className="mt-1.5 font-medium">{product.hardware}</dd>
            </div>
          </dl>

          {product.variants && (
            <div className="mt-8">
              <p className="eyebrow text-stone">Varian</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setVariant(v)}
                    className={`border px-4 py-2.5 text-sm transition-colors ${
                      variant === v ? 'border-ink bg-ink text-white' : 'border-ink/20 hover:border-ink'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <p className="eyebrow text-stone">Ukuran (pinggang)</p>
            <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-9 md:grid-cols-5 lg:grid-cols-9">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`border py-2.5 text-sm transition-colors ${
                    size === s ? 'border-ink bg-ink text-white' : 'border-ink/20 hover:border-ink'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <a href={waLink(message)} target="_blank" rel="noreferrer" className="btn-dark mt-10 w-full">
            <WhatsAppIcon /> Pesan via WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-stone">Pesanan dikonfirmasi langsung oleh admin via WhatsApp.</p>
        </div>
      </div>
    </div>
  )
}
