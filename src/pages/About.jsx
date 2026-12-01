import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { waLink } from '../config.js'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const newCodes = products.filter((p) => p.isNew)

const process = [
  { title: 'Pilih kain', text: 'Kami menguji berat dan karakter denim sebelum memutuskan satu model diproduksi.' },
  { title: 'Tentukan siluet', text: 'Pola dipotong untuk jatuh rapi: tidak terlalu ketat, tidak kedodoran.' },
  { title: 'Jahit & detail', text: 'Rope stitch, saku flap berkancing, dan bartack di titik tekanan.' },
  { title: 'Periksa satu per satu', text: 'Setiap pasang dicek jahitan, kancing, dan wash-nya sebelum dikirim.' },
]

export default function About() {
  return (
    <>
      <section className="py-16 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="eyebrow fade-up text-stone">Tentang Oetama</p>
          <h1 className="fade-up mt-6 max-w-5xl font-wide text-[11vw] font-black leading-[0.92] [animation-delay:120ms] md:text-8xl">
            DENIM YANG DIRANCANG, BUKAN SEKADAR DIPRODUKSI.
          </h1>

          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-20">
            <div className="space-y-6 text-lg leading-relaxed text-ink/70">
              <p>
                Oetama Apparel dibangun dari keyakinan sederhana: celana jeans yang baik tidak dikejar tren — ia dibangun
                dari detail. Setiap model kami pilihkan kainnya, tentukan siluetnya, dan periksa jahitannya sebelum layak
                menyandang nama Oetama.
              </p>
              <p>
                Kami tidak mengejar kuantitas. Koleksi kami kecil dan pilihan kami terukur — setiap pasang dikerjakan agar
                kian baik seiring waktu: memudar dengan karakter, bukan dengan kerusakan.
              </p>
            </div>
            <div className="md:pt-2">
              <blockquote className="border-l-2 border-ink pl-6 text-xl font-medium leading-relaxed">
                New Arrival kali ini:{' '}
                {newCodes.map((p, i) => (
                  <span key={p.code}>
                    {p.code} — {p.name.toLowerCase()}
                    {i < newCodes.length - 1 ? ', dan ' : '.'}
                  </span>
                ))}
              </blockquote>
              <Link to="/katalog" className="btn-dark mt-10">
                Lihat Katalog →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="eyebrow text-white/40">Proses</p>
          <h2 className="mt-4 font-wide text-4xl font-black leading-none md:text-6xl">
            DARI KAIN <span className="text-outline">KE TANGAN ANDA.</span>
          </h2>
          <ol className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((s, i) => (
              <li key={s.title} className="bg-ink p-6 md:p-8">
                <span className="font-wide text-5xl font-black text-white/15">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 font-wide text-xl font-extrabold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-white/55">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
          <h2 className="font-wide text-3xl font-black leading-none md:text-5xl">ADA PERTANYAAN?</h2>
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn-dark">
            <WhatsAppIcon /> Chat Admin
          </a>
        </div>
      </section>
    </>
  )
}
