import { useMemo, useState } from 'react'
import { SIZES, WASHES, products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'

export default function Catalog() {
  const [wash, setWash] = useState('all')
  const [active, setActive] = useState(null)

  const list = useMemo(() => (wash === 'all' ? products : products.filter((p) => p.wash === wash)), [wash])
  const countOf = (id) => (id === 'all' ? products.length : products.filter((p) => p.wash === id).length)

  return (
    <>
      <section className="bg-night pb-16 pt-24 text-snow md:pt-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="font-mono text-xs text-dusk">
            {products.length} model · ukuran {SIZES[0]}–{SIZES[SIZES.length - 1]}
          </p>
          <h1 className="font-wide mt-4 text-[34px] font-semibold leading-[1.04] sm:text-[40px] tracking-[-0.02em] md:text-[56px] md:tracking-[-0.03em]">
            Katalog
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-[1.6] text-mist">
            Klik model untuk melihat detail, pilih ukuran, lalu pesan lewat WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0" role="group" aria-label="Saring berdasarkan wash">
            {WASHES.map((w) => (
              <button
                key={w.id}
                onClick={() => setWash(w.id)}
                aria-pressed={wash === w.id}
                className={`flex h-11 shrink-0 items-center gap-2 rounded-lg md:h-9 border px-4 text-sm transition-colors ${
                  wash === w.id
                    ? 'border-ink bg-ink text-cotton-card'
                    : 'border-ink/10 bg-cotton-card text-ink-2 hover:border-ink/30 hover:text-ink'
                }`}
              >
                {w.label}
                <span className={`font-mono text-xs tabular-nums ${wash === w.id ? 'text-cotton-card/60' : 'text-ink-3'}`}>
                  {countOf(w.id)}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-8 lg:grid-cols-3">
            {list.map((p) => (
              <ProductCard key={p.code} product={p} onOpen={setActive} />
            ))}
          </div>
        </div>
      </section>

      {active && <ProductModal product={active} onClose={() => setActive(null)} />}
    </>
  )
}
