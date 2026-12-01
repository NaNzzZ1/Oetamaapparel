import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { waLink } from '../config.js'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/katalog', label: 'Katalog' },
  { to: '/tentang', label: 'Tentang' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <Link to="/" className="font-wide text-lg font-extrabold tracking-tight md:text-xl">
          OETAMA <span className="font-bold text-white/45">APPAREL</span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `eyebrow transition-colors ${isActive ? 'text-white' : 'text-white/50 hover:text-white'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat WhatsApp"
            className="grid h-11 w-11 place-items-center border border-white/20 transition-colors hover:border-white"
          >
            <WhatsAppIcon />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center border border-white/20 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-white transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-px w-4 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-px w-4 bg-white transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-5 py-4 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `block py-3 font-wide text-2xl font-extrabold ${isActive ? 'text-white' : 'text-white/40'}`
              }
            >
              {l.label.toUpperCase()}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
