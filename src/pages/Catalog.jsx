import { useMemo, useState } from 'react'
import { WASHES, products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'

export default function Catalog() {
  const [wash, setWash] = useState('all')
  const [active, setActive] = useState(null)

  const list = useMemo(() => (wash === 'all' ? products : products.filter((p) => p.wash === wash)), [wash])

  return (
    <>
      <section className="bg-ink pb-14 pt-16 text-white md:pb-20 md:pt-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="eyebrow text-white/40">Katalog · {products.length} Model</p>
          <h1 className="mt-5 font-wide text-6xl font-black leading-[0.9] md:text-8xl">
            KOLEKSI
            <br />
            <span className="text-outline">DENIM.</span>
          </h1>
          <p className="mt-6 max-w-lg text-white/55">
            Klik salah satu model untuk melihat detail, pilih ukuran, dan pesan langsung via WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            {WASHES.map((w) => (
              <button
                key={w.id}
                onClick={() => setWash(w.id)}
                className={`eyebrow shrink-0 border px-4 py-3 text-[10px] transition-colors ${
                  wash === w.id ? 'border-ink bg-ink text-white' : 'border-ink/15 text-ink/60 hover:border-ink hover:text-ink'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <p className="py-24 text-center text-stone">Belum ada model untuk kategori ini.</p>
          ) : (
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-8 lg:grid-cols-3">
              {list.map((p) => (
                <ProductCard key={p.code} product={p} onOpen={setActive} />
              ))}
            </div>
          )}
        </div>
      </section>

      {active && <ProductModal product={active} onClose={() => setActive(null)} />}
    </>
  )
}
