import { useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ShoppingCart, ChevronDown } from 'lucide-react'
import { site } from '../data/site'
import { categories } from '../data/products'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { pathname } = useLocation()
  const { count } = useCart()

  const enterMenu = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setMenuOpen(true)
  }
  const leaveMenu = () => {
    timeoutRef.current = setTimeout(() => setMenuOpen(false), 180)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/5 shadow-sm">
      <div className="container-page flex items-center justify-between h-20">
        <NavLink to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <img src="/images/brand/mightymed-logo.png" alt="Mighty Med logo" className="h-10 md:h-12 w-auto" />
        </NavLink>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-[15px] font-medium transition-colors ${isActive ? 'text-mm-blue' : 'text-mm-ink/80 hover:text-mm-blue'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `text-[15px] font-medium transition-colors ${isActive ? 'text-mm-blue' : 'text-mm-ink/80 hover:text-mm-blue'}`
            }
          >
            About Us
          </NavLink>

          <div className="relative" onMouseEnter={enterMenu} onMouseLeave={leaveMenu}>
            <NavLink
              to="/products"
              className={`inline-flex items-center gap-1 text-[15px] font-medium transition-colors ${
                pathname.startsWith('/products') || menuOpen ? 'text-mm-blue' : 'text-mm-ink/80 hover:text-mm-blue'
              }`}
            >
              Products
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
            </NavLink>
            {menuOpen && (
              <div className="absolute left-1/2 top-full z-40 mt-3 w-[560px] -translate-x-1/2 rounded-2xl border border-black/5 bg-white p-4 shadow-xl">
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/products?category=${encodeURIComponent(c.name)}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-neutral-50"
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: `var(--color-${c.color})` }}
                      />
                      <span>
                        <span className="block text-sm font-semibold text-mm-ink">{c.shortName}</span>
                        <span className="block text-xs text-mm-ink/65 line-clamp-1">{c.summary}</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  to="/products"
                  onClick={() => setMenuOpen(false)}
                  className="mt-3 block rounded-xl bg-mm-ink/5 px-3 py-2 text-center text-xs font-bold uppercase tracking-widest text-mm-ink hover:bg-mm-ink hover:text-white"
                >
                  View full catalogue →
                </Link>
              </div>
            )}
          </div>

          {links.slice(2).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors ${isActive ? 'text-mm-blue' : 'text-mm-ink/80 hover:text-mm-blue'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative hidden sm:inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-2 text-sm font-semibold text-mm-ink hover:border-mm-blue hover:text-mm-blue" aria-label="View cart">
            <ShoppingCart size={16} strokeWidth={2.2} />
            Cart
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-mm-blue px-1 text-[11px] font-bold text-white ring-2 ring-white">
                {count}
              </span>
            )}
          </Link>
          <a
            href={site.phoneHref}
            className="hidden md:inline-block rounded-full bg-mm-green-dark px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-mm-green-darker transition-colors"
          >
            Call {site.phone}
          </a>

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
      </div>

      {open && (
        <nav className="md:hidden border-t border-black/5 bg-white max-h-[85vh] overflow-y-auto">
          <div className="container-page flex flex-col py-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-3 text-base font-medium border-b border-black/5 ${isActive ? 'text-mm-blue' : 'text-mm-ink/80'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="border-b border-black/5 py-1">
              <div className="flex items-center justify-between">
                <Link to="/products" onClick={() => setOpen(false)} className="py-3 text-base font-medium text-mm-ink/80">
                  Products
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileCatsOpen((v) => !v)}
                  aria-label="Toggle categories"
                  className="p-2 text-mm-ink/65"
                >
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileCatsOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
              {mobileCatsOpen && (
                <div className="pb-2 pl-2 space-y-1">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/products?category=${encodeURIComponent(c.name)}`}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 text-sm text-mm-ink/70 hover:text-mm-blue"
                    >
                      {c.shortName}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/cart" onClick={() => setOpen(false)} className="py-3 text-base font-medium text-mm-ink/80 border-b border-black/5">
              Cart {count > 0 ? `(${count})` : ''}
            </Link>
            <a href={site.phoneHref} className="mt-4 mb-2 rounded-full bg-mm-green-dark px-5 py-3 text-center text-sm font-semibold text-white hover:bg-mm-green-darker">
              Call {site.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
