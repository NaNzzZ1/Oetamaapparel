import { Link } from 'react-router-dom'
import { INSTAGRAM, waLink } from '../config.js'

export default function Footer() {
  return (
    <footer className="bg-night-deep text-snow">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-wide text-lg font-bold">
            OETAMA <span className="text-dusk">APPAREL</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">Denim yang dirancang, bukan sekadar diproduksi</p>
        </div>
        <div>
          <p className="font-mono text-xs text-dusk">Halaman</p>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            <li><Link to="/" className="transition-colors hover:text-snow">Beranda</Link></li>
            <li><Link to="/katalog" className="transition-colors hover:text-snow">Katalog</Link></li>
            <li><Link to="/tentang" className="transition-colors hover:text-snow">Tentang</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs text-dusk">Kontak</p>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            <li>
              <a href={waLink()} target="_blank" rel="noreferrer" className="transition-colors hover:text-snow">WhatsApp</a>
            </li>
            <li>
              <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noreferrer" className="transition-colors hover:text-snow">
                @{INSTAGRAM}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-snow/[0.08]">
        <p className="mx-auto max-w-7xl px-6 py-6 font-mono text-xs text-dusk md:px-8">
          © {new Date().getFullYear()} Oetama Apparel
        </p>
      </div>
    </footer>
  )
}
