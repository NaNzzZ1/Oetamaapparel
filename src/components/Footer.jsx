import { Link } from 'react-router-dom'
import { INSTAGRAM, waLink } from '../config.js'

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-wide text-xl font-extrabold">
            OETAMA <span className="text-white/45">APPAREL</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/50">
            Denim yang dirancang, bukan sekadar diproduksi.
          </p>
        </div>
        <div>
          <p className="eyebrow text-white/40">Navigasi</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link to="/" className="hover:text-white">Beranda</Link></li>
            <li><Link to="/katalog" className="hover:text-white">Katalog</Link></li>
            <li><Link to="/tentang" className="hover:text-white">Tentang</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-white/40">Kontak</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <a href={waLink()} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp</a>
            </li>
            <li>
              <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noreferrer" className="hover:text-white">
                @{INSTAGRAM}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-white/35 md:px-8">
          © {new Date().getFullYear()} Oetama Apparel. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  )
}
