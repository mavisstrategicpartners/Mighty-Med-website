import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { categories } from '../data/categories'

export default function Footer() {
  return (
    <footer className="bg-mm-ink text-white/80">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div>
          <img
            src="/images/brand/mightchem-logo.png"
            alt="Might Chem logo"
            className="h-10 w-auto mb-4 brightness-0 invert opacity-90"
          />
          <p className="text-sm leading-relaxed text-white/60">
            Cleaning, hygiene and safety supplies for businesses across South Africa.
          </p>
        </div>

        <div>
          <h2 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Products</h2>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/products/${c.slug}`} className="hover:text-white transition-colors">
                  {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Company</h2>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Get in touch</h2>
          <ul className="space-y-2 text-sm text-white/70">
            <li>{site.address}</li>
            <li>
              <a href={site.phoneHref} className="hover:text-white transition-colors">{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white transition-colors break-all">{site.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs text-white/50 flex flex-col sm:flex-row gap-2 justify-between">
          <span>&copy; {new Date().getFullYear()} Might Chem. All rights reserved.</span>
          <span>Website by Mavis Strategic Partners</span>
        </div>
      </div>
    </footer>
  )
}
