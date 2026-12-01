import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { INSTAGRAM, waLink } from '../config.js'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'

const newArrivals = products.filter((p) => p.isNew)

const pillars = [
  { no: '01', title: 'Bahan', text: 'Denim dipilih berdasarkan berat, tekstur, dan cara ia memudar — bukan sekadar harga per meter.' },
  { no: '02', title: 'Siluet', text: 'Potongan straight dan slim straight yang jatuh rapi, nyaman dipakai seharian.' },
  { no: '03', title: 'Jahitan', text: 'Rope stitch tebal, saku flap berkancing, dan bartack di titik tekanan. Diperiksa satu per satu.' },
]

export default function Home() {
  const [active, setActive] = useState(null)

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="pointer-events-none absolute -right-40 top-10 h-[620px] w-[620px] rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute -left-60 top-40 h-[760px] w-[760px] rounded-full border border-white/[0.05]" />

        <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col items-center justify-center px-5 py-20 text-center md:min-h-[calc(100svh-5rem)] md:px-8">
          <p className="eyebrow fade-up text-white/45">Denim Premium &nbsp;—&nbsp; New Arrival</p>

          <h1 className="fade-up mt-8 font-wide font-black leading-[0.9] [animation-delay:120ms]">
            <span className="block text-[15vw] md:text-[9.5rem]">OETAMA</span>
            <span className="text-outline block text-[15vw] md:text-[9.5rem]">APPAREL</span>
          </h1>

          <p className="fade-up mt-8 max-w-xl text-lg leading-relaxed text-white/60 [animation-delay:240ms] md:text-xl">
            Jeans premium yang dirancang dari detail — bahan, siluet, dan jahitan yang berbicara lebih keras daripada tren.
          </p>

          <div className="fade-up mt-12 flex w-full max-w-md flex-col gap-3 [animation-delay:360ms] sm:max-w-none sm:flex-row sm:justify-center">
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn-light">
              <WhatsAppIcon /> Pesan via WhatsApp
            </a>
            <Link to="/katalog" className="btn-ghost-light">
              Lihat Koleksi <span aria-hidden="true">↓</span>
            </Link>
          </div>

          <p className="eyebrow mt-16 text-white/25">
            {newArrivals.map((p) => p.code).join('  ·  ')} &nbsp;·&nbsp; @{INSTAGRAM}
          </p>
        </div>
      </section>

      {/* NEW ARRIVAL */}
      <section className="bg-coal py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-white/40">New Arrival</p>
              <h2 className="mt-4 font-wide text-4xl font-black leading-none md:text-6xl">
                RILISAN
                <br />
                <span className="text-outline">TERBARU.</span>
              </h2>
            </div>
            <Link to="/katalog" className="eyebrow self-start border-b border-white/30 pb-1 text-white/70 hover:text-white md:self-auto">
              Semua koleksi →
            </Link>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:gap-14">
            {newArrivals.map((p) => (
              <ProductCard key={p.code} product={p} onOpen={setActive} dark />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-[1.1fr_1fr] md:px-8">
          <div>
            <p className="eyebrow text-stone">Tentang Oetama</p>
            <h2 className="mt-6 font-wide text-4xl font-black leading-[0.95] md:text-6xl">
              DENIM YANG DIRANCANG, BUKAN SEKADAR DIPRODUKSI.
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-lg leading-relaxed text-ink/70">
              Oetama Apparel dibangun dari keyakinan sederhana: celana jeans yang baik tidak dikejar tren — ia dibangun dari
              detail. Setiap model kami pilihkan kainnya, tentukan siluetnya, dan periksa jahitannya sebelum layak menyandang
              nama Oetama.
            </p>
            <Link to="/tentang" className="btn-ghost-dark mt-8 self-start">
              Cerita Kami →
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-20 grid max-w-7xl gap-px border-y border-ink/10 bg-ink/10 px-0 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.no} className="bg-paper px-5 py-10 md:px-8">
              <p className="font-wide text-sm font-bold text-stone">{p.no}</p>
              <h3 className="mt-4 font-wide text-2xl font-extrabold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/65">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <h2 className="font-wide text-4xl font-black leading-none md:text-6xl">
            TEMUKAN <span className="text-outline">UKURANMU.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-white/55">
            Bingung pilih ukuran? Kirim tinggi, berat badan, dan ukuran pinggang biasa Anda — admin kami bantu pilihkan.
          </p>
          <a
            href={waLink('Halo Oetama Apparel, saya butuh bantuan memilih ukuran jeans.')}
            target="_blank"
            rel="noreferrer"
            className="btn-light mt-10"
          >
            <WhatsAppIcon /> Konsultasi Ukuran
          </a>
        </div>
      </section>

      {active && <ProductModal product={active} onClose={() => setActive(null)} />}
    </>
  )
}
