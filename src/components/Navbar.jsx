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
    <header className="sticky top-0 z-40 pt-[env(safe-area-inset-top)] border-b border-snow/[0.08] bg-night/95 text-snow backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-8">
        <Link to="/" className="font-wide text-base font-bold sm:text-lg">
          OETAMA <span className="text-dusk">APPAREL</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `text-[15px] transition-colors ${isActive ? 'text-snow' : 'text-mist hover:text-snow'}`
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
            className="hidden h-9 items-center gap-2 rounded-lg bg-snow px-4 text-sm font-medium text-night transition-colors hover:bg-white sm:inline-flex"
          >
            <WhatsAppIcon /> WhatsApp
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat WhatsApp"
            className="grid h-11 w-11 place-items-center rounded-lg border border-snow/10 bg-night-raised sm:hidden"
          >
            <WhatsAppIcon />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-lg border border-snow/10 bg-night-raised md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-px w-4 bg-snow transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`absolute left-0 top-1.5 h-px w-4 bg-snow transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-3 h-px w-4 bg-snow transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-snow/[0.08] px-6 py-2 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) => `flex h-12 items-center text-lg ${isActive ? 'text-snow' : 'text-mist'}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
