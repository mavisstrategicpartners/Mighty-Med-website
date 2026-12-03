import { useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ShoppingCart, ChevronDown, FileText } from 'lucide-react'
import { site } from '../data/site'
import { categories } from '../data/products'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
]

function NavItem({ to, label, end }: { to: string; label: string; end?: boolean }) {
  return (
    <NavLink to={to} end={end} className="group relative text-[15px] font-medium text-mm-ink/80 transition-colors hover:text-mm-ink">
      {({ isActive }) => (
        <>
          <span className={isActive ? 'text-mm-blue-darker' : ''}>{label}</span>
          <span
            className={`absolute -bottom-1.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-mm-green-dark to-mm-blue-dark transition-transform duration-200 group-hover:scale-x-100 ${
              isActive ? 'scale-x-100' : ''
            }`}
          />
        </>
      )}
    </NavLink>
  )
}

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
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 shadow-sm backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between">
        <NavLink to="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
          <img src="/images/brand/mightymed-logo.png" alt="Mighty Med logo" className="h-10 w-auto md:h-12" />
        </NavLink>

        <nav className="hidden items-center gap-9 md:flex">
          <NavItem to="/" label="Home" end />
          <NavItem to="/about" label="About Us" />

          <div className="relative" onMouseEnter={enterMenu} onMouseLeave={leaveMenu}>
            <NavLink
              to="/products"
              className={`group relative inline-flex items-center gap-1 text-[15px] font-medium transition-colors ${
                pathname.startsWith('/products') || menuOpen ? 'text-mm-blue-darker' : 'text-mm-ink/80 hover:text-mm-ink'
              }`}
            >
              Products
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
              <span
                className={`absolute -bottom-1.5 left-0 h-[2px] w-[calc(100%-18px)] origin-left bg-gradient-to-r from-mm-green-dark to-mm-blue-dark transition-transform duration-200 ${
                  pathname.startsWith('/products') || menuOpen ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </NavLink>
            {menuOpen && (
              <div className="absolute left-1/2 top-full z-40 mt-4 w-[640px] -translate-x-1/2 rounded-2xl border border-black/5 bg-white p-5 shadow-2xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="eyebrow text-mm-ink/50">Shop by category</span>
                  <Link
                    to="/products"
                    onClick={() => setMenuOpen(false)}
                    className="text-xs font-bold uppercase tracking-widest text-mm-blue-darker hover:underline"
                  >
                    View full catalogue →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/products?category=${encodeURIComponent(c.name)}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-neutral-50"
                    >
                      <span
                        className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-cover bg-center ring-1 ring-black/5"
                        style={{ backgroundImage: `url(${c.image})` }}
                        aria-hidden
                      />
                      <span>
                        <span className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: `var(--color-${c.color})` }} />
                          <span className="block text-sm font-semibold text-mm-ink">{c.shortName}</span>
                        </span>
                        <span className="mt-0.5 block line-clamp-1 text-xs text-mm-ink/60">{c.summary}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavItem to="/gallery" label="Gallery" />
          <NavItem to="/contact" label="Contact Us" />
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/cart"
            className="relative hidden items-center gap-1.5 rounded-full border border-black/10 px-3.5 py-2 text-sm font-semibold text-mm-ink transition-colors hover:border-mm-blue hover:text-mm-blue-darker sm:inline-flex"
            aria-label="View cart"
          >
            <ShoppingCart size={16} strokeWidth={2.2} />
            <span className="hidden lg:inline">Cart</span>
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-mm-blue-darker px-1 text-[11px] font-bold text-white ring-2 ring-white">
                {count}
              </span>
            )}
          </Link>
          <Link to="/checkout" className="btn-primary btn-sm hidden md:inline-flex">
            <FileText size={14} strokeWidth={2.4} />
            Request a Quote
          </Link>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 flex-col justify-center gap-1.5 md:hidden"
          >
            <span className={`h-0.5 w-6 bg-mm-ink transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-6 bg-mm-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-mm-ink transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="max-h-[85vh] overflow-y-auto border-t border-black/5 bg-white md:hidden">
          <div className="container-page flex flex-col py-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `border-b border-black/5 py-3 text-base font-medium ${isActive ? 'text-mm-blue-darker' : 'text-mm-ink/80'}`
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
                <div className="space-y-1 pb-2 pl-2">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/products?category=${encodeURIComponent(c.name)}`}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 text-sm text-mm-ink/70 hover:text-mm-blue-darker"
                    >
                      {c.shortName}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/cart" onClick={() => setOpen(false)} className="border-b border-black/5 py-3 text-base font-medium text-mm-ink/80">
              Cart {count > 0 ? `(${count})` : ''}
            </Link>
            <Link to="/checkout" onClick={() => setOpen(false)} className="btn-primary mb-2 mt-4">
              <FileText size={15} strokeWidth={2.4} />
              Request a Quote
            </Link>
            <a href={site.phoneHref} className="btn-outline-dark mb-2">
              Call {site.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
