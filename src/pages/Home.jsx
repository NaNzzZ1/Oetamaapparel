import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_PRODUCT, products } from '../data/products.js'
import { waLink } from '../config.js'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'
import ProductPhoto from '../components/ProductPhoto.jsx'
import HangTag from '../components/HangTag.jsx'

const newArrivals = products.filter((p) => p.isNew)

// Hanya fakta yang terlihat di foto produk
const details = [
  ['Jahitan kontras', 'Benang tebal putih, krem, merah, atau navy, tergantung model. Terlihat jelas di saku dan sisi celana.'],
  ['Saku flap berkancing', 'Saku belakang berpenutup dengan kancing logam, ditambah kancing kecil di saku koin depan.'],
  ['Empat jenis wash', 'Light wash vintage, medium blue, indigo gelap, dan washed black.'],
  ['Potongan straight', 'Straight dan slim straight, ukuran pinggang 28 sampai 38.'],
]

export default function Home() {
  const [active, setActive] = useState(null)

  return (
    <>
      {/* Hero */}
      <section className="bg-night text-snow">
        <div className="mx-auto grid md:min-h-[min(calc(100svh-4rem),880px)] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-8">
          <div className="rise">
            <p className="flex items-center gap-2 font-mono text-xs text-mist">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              Rilisan baru: {newArrivals.map((p) => p.code).join(', ')}
            </p>
            <h1 className="font-wide mt-6 text-[34px] font-semibold leading-[1.04] sm:text-[40px] tracking-[-0.02em] md:text-[64px] md:tracking-[-0.03em]">
              Jeans straight berjahitan tebal
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[1.6] text-mist">
              Dirancang dari detail: saku flap berkancing, jahitan kontras, dan wash dari light sampai washed black. Pilih
              modelnya, pesan langsung lewat WhatsApp.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn-snow">
                <WhatsAppIcon /> Tanya via WhatsApp
              </a>
              <Link to="/katalog" className="btn-night-raised">
                Lihat katalog
              </Link>
            </div>
          </div>

          <div className="relative pb-24 md:pb-0">
            <ProductPhoto product={HERO_PRODUCT} eager className="rounded-2xl" />
            <HangTag product={HERO_PRODUCT} className="absolute bottom-0 left-4 md:-bottom-8 md:-left-8" />
          </div>
        </div>
      </section>

      {/* Rilisan baru */}
      <section className="bg-night-card py-24 text-snow md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs text-dusk">Rilisan baru</p>
              <h2 className="font-wide mt-3 text-3xl font-semibold tracking-[-0.02em] md:text-4xl">Model terbaru</h2>
            </div>
            <Link to="/katalog" className="text-[15px] text-mist underline decoration-snow/20 underline-offset-4 transition-colors hover:text-snow hover:decoration-copper">
              Semua model
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-8">
            {newArrivals.map((p) => (
              <ProductCard key={p.code} product={p} onOpen={setActive} dark />
            ))}
          </div>
        </div>
      </section>

      {/* Tentang singkat */}
      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-8">
          <div>
            <p className="font-mono text-xs text-ink-3">Tentang Oetama</p>
            <h2 className="font-wide mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-[44px]">
              Denim yang dirancang, bukan sekadar diproduksi
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-[1.6] text-ink-2">
              Celana jeans yang baik tidak dikejar tren, ia dibangun dari detail. Setiap model kami pilihkan kainnya,
              tentukan siluetnya, dan periksa jahitannya sebelum layak menyandang nama Oetama.
            </p>
            <Link to="/tentang" className="btn-cotton-raised mt-8">
              Cerita kami
            </Link>
          </div>

          <dl className="text-ink">
            {details.map(([title, text], i) => (
              <div key={title}>
                {i > 0 && <div className="stitch text-thread" />}
                <div className="grid gap-2 py-6 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="font-medium">{title}</dt>
                  <dd className="leading-relaxed text-ink-2">{text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Ajakan */}
      <section className="bg-night py-24 text-snow md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 md:grid-cols-[1fr_auto] md:px-8">
          <div>
            <h2 className="font-wide text-3xl font-semibold tracking-[-0.02em] md:text-4xl">Ragu soal ukuran?</h2>
            <p className="mt-4 max-w-xl text-lg leading-[1.6] text-mist">
              Kirim tinggi, berat badan, dan ukuran pinggang yang biasa Anda pakai. Admin bantu pilihkan ukurannya.
            </p>
          </div>
          <a
            href={waLink('Halo Oetama Apparel, saya butuh bantuan memilih ukuran jeans.')}
            target="_blank"
            rel="noreferrer"
            className="btn-snow"
          >
            <WhatsAppIcon /> Tanya ukuran
          </a>
        </div>
      </section>

      {active && <ProductModal product={active} onClose={() => setActive(null)} />}
    </>
  )
}
