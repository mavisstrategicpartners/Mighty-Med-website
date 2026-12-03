import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ShoppingCart, ChevronDown, FileText, ArrowRight } from 'lucide-react'
import { site } from '../data/site'
import { categories, products as ALL_PRODUCTS } from '../data/products'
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
  const menuWrapRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const { count } = useCart()

  const enterMenu = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setMenuOpen(true)
  }
  const leaveMenu = () => {
    timeoutRef.current = setTimeout(() => setMenuOpen(false), 180)
  }

  // Close the mega-menu whenever the route changes (e.g. a link was
  // activated via keyboard Enter, or the user navigated some other way).
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Escape-to-close and click-outside-to-close, only wired up while open.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onPointerDown = (e: MouseEvent) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 shadow-sm backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between">
        <NavLink to="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
          <img src="/images/brand/mightymed-logo.png" alt="Mighty Med logo" className="h-10 w-auto md:h-12" />
        </NavLink>

        <nav className="hidden items-center gap-9 md:flex">
          <NavItem to="/" label="Home" end />
          <NavItem to="/about" label="About Us" />

          <div
            ref={menuWrapRef}
            className="relative"
            onMouseEnter={enterMenu}
            onMouseLeave={leaveMenu}
            onFocus={enterMenu}
            onBlur={leaveMenu}
          >
            <NavLink
              to="/products"
              aria-haspopup="true"
              aria-expanded={menuOpen}
              aria-controls="products-mega-menu"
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

            <div
              id="products-mega-menu"
              role="menu"
              aria-label="Product categories"
              aria-hidden={!menuOpen}
              className={`absolute left-1/2 top-full z-40 mt-3 w-[min(92vw,680px)] origin-top -translate-x-1/2 rounded-2xl border border-black/5 bg-white p-5 shadow-xl ring-1 ring-black/5 transition-all duration-200 ease-out ${
                menuOpen
                  ? 'pointer-events-auto translate-y-0 opacity-100'
                  : 'pointer-events-none -translate-y-1.5 opacity-0'
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="eyebrow text-mm-ink/50">Shop by category</span>
                <span className="text-xs text-mm-ink/40">{categories.length} categories</span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    role="menuitem"
                    tabIndex={menuOpen ? 0 : -1}
                    to={`/products?category=${encodeURIComponent(c.name)}`}
                    onClick={() => setMenuOpen(false)}
                    className="group/item flex flex-col gap-2 rounded-xl p-2 transition-colors hover:bg-neutral-50"
                  >
                    <span
                      className="block aspect-[4/3] w-full overflow-hidden rounded-lg bg-neutral-100 bg-cover bg-center ring-1 ring-black/5 transition group-hover/item:ring-mm-blue/40"
                      style={{ backgroundImage: `url(${c.image})` }}
                      aria-hidden
                    />
                    <span className="block">
                      <span className="block truncate text-[13px] font-semibold leading-tight text-mm-ink">
                        {c.shortName}
                      </span>
                      <span className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-mm-ink/55">
                        {c.summary}
                      </span>
                    </span>
                  </Link>
                ))}
                <Link
                  role="menuitem"
                  tabIndex={menuOpen ? 0 : -1}
                  to="/products"
                  onClick={() => setMenuOpen(false)}
                  className="group/item flex flex-col justify-between gap-2 rounded-xl bg-mm-ink p-3 text-white transition-colors hover:bg-mm-ink/90"
                >
                  <span className="flex aspect-[4/3] w-full items-center justify-center rounded-lg bg-white/10">
                    <ArrowRight className="h-5 w-5 transition-transform group-hover/item:translate-x-1" />
                  </span>
                  <span className="block">
                    <span className="block text-[13px] font-semibold leading-tight">View full catalogue</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-white/60">
                      {ALL_PRODUCTS.length}+ products
                    </span>
                  </span>
                </Link>
              </div>
            </div>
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
