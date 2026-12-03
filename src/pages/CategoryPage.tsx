import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getCategory } from '../data/categories'
import { categories, products as ALL_PRODUCTS } from '../data/products'
import { categoryStyles } from '../data/categoryStyles'
import ProductCard from '../components/ProductCard'
import { site } from '../data/site'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = getCategory(slug ?? '')

  if (!category) return <Navigate to="/products" replace />

  const styles = categoryStyles[category.slug]
  const otherCategories = categories.filter((c) => c.slug !== category.slug)
  const categoryProducts = ALL_PRODUCTS.filter((p) => p.categorySlug === category.slug)

  return (
    <>
      <section className="relative overflow-hidden bg-mm-ink">
        <img
          src={category.heroImage}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className={`absolute inset-0 bg-gradient-to-br from-mm-ink via-mm-ink/90 to-mm-ink/70`} />
        <div className={`absolute inset-0 ${styles.bg} opacity-40 mix-blend-multiply`} />
        <div className="bg-dot-grid absolute inset-0 opacity-30" />
        <div className="container-page relative py-16 md:py-24 text-center text-white">
          <nav className="text-sm text-white/60 mb-5">
            <Link to="/products" className="hover:text-white transition-colors">
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/90">{category.name}</span>
          </nav>
          <span className="eyebrow justify-center text-mm-green">
            <span className="h-px w-8 bg-mm-green/60" />
            Product category
            <span className="h-px w-8 bg-mm-green/60" />
          </span>
          <h1 className="mt-4 font-heading text-4xl md:text-6xl">{category.name}</h1>
          <p className="mt-5 max-w-2xl mx-auto text-white/80 text-base md:text-lg leading-relaxed">
            {category.summary}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-white">
        <div className="container-page">
          <div className="mb-8 text-sm font-semibold uppercase tracking-wider text-mm-ink/50">
            {categoryProducts.length} product{categoryProducts.length === 1 ? '' : 's'} in this range
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categoryProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {category.note && (
            <div className={`mt-10 rounded-2xl border ${styles.border}/30 ${styles.bgSoft} p-6 text-sm text-mm-ink/70`}>
              {category.note}
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl card-surface p-8">
            <div>
              <h2 className="font-heading text-xl text-mm-ink">Need a full quote or spec sheet?</h2>
              <p className="text-sm text-mm-ink/65 mt-1.5">
                Call {site.phone} or request a quote and we'll put together pricing for your business.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <a href={site.phoneHref} className="btn-outline-dark btn-sm">
                Call Us
              </a>
              <Link to="/checkout" className="btn-primary btn-sm">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-neutral-50 border-t border-black/5">
        <div className="container-page">
          <h2 className="font-heading text-xl text-mm-ink mb-6">Browse other categories</h2>
          <div className="flex flex-wrap gap-3">
            {otherCategories.map((c) => (
              <Link
                key={c.slug}
                to={`/products/${c.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-mm-ink/80 hover:border-mm-blue hover:text-mm-blue transition-colors"
              >
                {c.shortName}
                <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
