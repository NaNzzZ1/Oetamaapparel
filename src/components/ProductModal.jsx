import { useEffect, useState } from 'react'
import { SIZES } from '../data/products.js'
import { waLink, waProductMessage } from '../config.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function ProductModal({ product, onClose }) {
  const [size, setSize] = useState(null)
  const [variant, setVariant] = useState(product.variants?.[0] ?? null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    // Kunci scroll halaman di belakang (juga di iOS Safari)
    const scrollY = window.scrollY
    const { style } = document.body
    style.position = 'fixed'
    style.top = `-${scrollY}px`
    style.left = '0'
    style.right = '0'
    return () => {
      document.removeEventListener('keydown', onKey)
      style.position = ''
      style.top = ''
      style.left = ''
      style.right = ''
      window.scrollTo(0, scrollY)
    }
  }, [onClose])

  const message = waProductMessage({ code: product.code, name: product.name, variant, size })

  const specs = [
    ['Fit', product.fit],
    ['Jahitan', product.stitch],
    ['Kancing', product.hardware],
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-night-deep/80 md:items-center md:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.code} ${product.name}`}
        onClick={(e) => e.stopPropagation()}
        className="rise flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-cotton md:grid md:max-h-[90dvh] md:grid-cols-2 md:rounded-2xl"
      >
        {/* Bagian yang bisa di-scroll */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain md:contents">
          <div className="relative bg-white md:overflow-y-auto">
            <span className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-ink/15 md:hidden" />
            <img
              src={product.image}
              alt={`${product.code} ${product.name}`}
              className="mx-auto max-h-[56dvh] w-auto object-contain md:max-h-none md:w-full"
            />
          </div>

          <div className="relative flex flex-col p-6 md:overflow-y-auto md:p-10">
            <button
              onClick={onClose}
              aria-label="Tutup"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-lg border border-ink/10 bg-cotton-raised text-ink-2 transition-colors hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <p className="font-mono text-xs text-ink-3">{product.isNew ? 'Rilisan baru' : 'Koleksi'}</p>
            <h2 className="mt-3 pr-14 font-mono text-2xl font-medium md:text-3xl">{product.code}</h2>
            <p className="mt-1 text-lg text-ink-2">{product.name}</p>

            <p className="mt-6 leading-relaxed text-ink-2">{product.description}</p>

            <div className="stitch mt-8 text-thread" />
            <dl className="grid grid-cols-3 gap-4 py-5 text-sm">
              {specs.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-xs text-ink-3">{k}</dt>
                  <dd className="mt-1.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="stitch text-thread" />

            {product.variants && (
              <div className="mt-8">
                <p className="font-mono text-xs text-ink-3">Varian</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v}
                      onClick={() => setVariant(v)}
                      aria-pressed={variant === v}
                      className={`h-11 rounded-lg border px-4 text-sm transition-colors ${
                        variant === v ? 'border-ink bg-ink text-cotton-card' : 'border-ink/10 bg-cotton-card hover:border-ink/30'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <p className="font-mono text-xs text-ink-3">Ukuran pinggang</p>
              <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-9 md:grid-cols-5 lg:grid-cols-9">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={`h-11 rounded-lg border font-mono text-sm tabular-nums transition-colors ${
                      size === s ? 'border-ink bg-ink text-cotton-card' : 'border-ink/10 bg-cotton-card hover:border-ink/30'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Tombol pesan versi desktop */}
            <a href={waLink(message)} target="_blank" rel="noreferrer" className="btn-ink mt-10 hidden w-full md:inline-flex">
              <WhatsAppIcon /> Tanya via WhatsApp
            </a>
          </div>
        </div>

        {/* Tombol pesan menempel di bawah pada HP, di atas home indicator iOS */}
        <div className="pb-safe border-t border-ink/[0.08] bg-cotton px-6 pt-4 md:hidden">
          <a href={waLink(message)} target="_blank" rel="noreferrer" className="btn-ink w-full">
            <WhatsAppIcon /> Tanya via WhatsApp{size ? ` · ukuran ${size}` : ''}
          </a>
        </div>
      </div>
    </div>
  )
}
