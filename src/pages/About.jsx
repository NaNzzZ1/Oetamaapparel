import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { waLink } from '../config.js'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const newCodes = products.filter((p) => p.isNew)

// Cara memesan, sesuai alur di website ini
const steps = [
  ['Pilih model', 'Buka katalog, saring berdasarkan wash, lalu klik model untuk melihat foto dan detailnya.'],
  ['Pilih ukuran', 'Tentukan ukuran pinggang 28 sampai 38, dan varian bila modelnya punya lebih dari satu.'],
  ['Kirim lewat WhatsApp', 'Tombol pesan membuka WhatsApp dengan kode, varian, dan ukuran yang sudah terisi.'],
  ['Konfirmasi admin', 'Admin membalas pesan Anda untuk mengonfirmasi stok dan pesanan.'],
]

export default function About() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="rise max-w-4xl">
            <p className="font-mono text-xs text-ink-3">Tentang Oetama</p>
            <h1 className="font-wide mt-4 text-[34px] font-semibold leading-[1.04] sm:text-[40px] tracking-[-0.02em] md:text-[64px] md:tracking-[-0.03em]">
              Denim yang dirancang, bukan sekadar diproduksi
            </h1>
          </div>

          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-16">
            <div className="space-y-6 text-lg leading-[1.6] text-ink-2">
              <p>
                Oetama Apparel dibangun dari keyakinan sederhana: celana jeans yang baik tidak dikejar tren, ia dibangun dari
                detail. Setiap model kami pilihkan kainnya, tentukan siluetnya, dan periksa jahitannya sebelum layak
                menyandang nama Oetama.
              </p>
              <p>
                Kami tidak mengejar kuantitas. Koleksi kami kecil dan pilihan kami terukur, setiap pasang dikerjakan agar kian
                baik seiring waktu: memudar dengan karakter, bukan dengan kerusakan.
              </p>
            </div>
            <div>
              <div className="rounded-xl border border-ink/[0.08] bg-cotton-card p-6">
                <p className="font-mono text-xs text-ink-3">Rilisan baru</p>
                <ul className="mt-4 space-y-3">
                  {newCodes.map((p) => (
                    <li key={p.code} className="flex items-baseline justify-between gap-4">
                      <span className="font-mono font-medium">{p.code}</span>
                      <span className="text-ink-2">
                        {p.name}, {p.fit.toLowerCase()}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/katalog" className="btn-ink mt-6">
                Lihat katalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-night py-24 text-snow md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8">
          <div>
            <p className="font-mono text-xs text-dusk">Cara memesan</p>
            <h2 className="font-wide mt-3 text-3xl font-semibold tracking-[-0.02em] md:text-4xl">Empat langkah</h2>
          </div>
          <ol>
            {steps.map(([title, text], i) => (
              <li key={title}>
                {i > 0 && <div className="stitch text-thread/50" />}
                <div className="grid grid-cols-[48px_1fr] gap-4 py-6">
                  <span className="font-mono text-sm tabular-nums text-dusk">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-lg font-medium">{title}</h3>
                    <p className="mt-1 leading-relaxed text-mist">{text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center md:px-8">
          <h2 className="font-wide text-3xl font-semibold tracking-[-0.02em] md:text-4xl">Ada pertanyaan?</h2>
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn-ink">
            <WhatsAppIcon /> Chat admin
          </a>
        </div>
      </section>
    </>
  )
}
