import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { site } from '../data/site'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/5 shadow-sm">
      <div className="container-page flex items-center justify-between h-20">
        <NavLink to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <img
            src="/images/brand/mightymed-logo.png"
            alt="Mighty Med logo"
            className="h-10 md:h-12 w-auto"
          />
        </NavLink>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors ${
                  isActive ? 'text-mm-blue' : 'text-mm-ink/80 hover:text-mm-blue'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={site.phoneHref}
            className="rounded-full bg-mm-green px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-mm-green-dark transition-colors"
          >
            Call {site.phone}
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex flex-col justify-center gap-1.5 h-10 w-10"
        >
          <span className={`h-0.5 w-6 bg-mm-ink transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-6 bg-mm-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 bg-mm-ink transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-black/5 bg-white">
          <div className="container-page flex flex-col py-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-3 text-base font-medium border-b border-black/5 last:border-none ${
                    isActive ? 'text-mm-blue' : 'text-mm-ink/80'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href={site.phoneHref}
              className="mt-4 mb-2 rounded-full bg-mm-green px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Call {site.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
