import { Link, Navigate, useParams } from 'react-router-dom'
import { categories, getCategory } from '../data/categories'
import { categoryStyles } from '../data/categoryStyles'
import ProductCard from '../components/ProductCard'
import { site } from '../data/site'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = getCategory(slug ?? '')

  if (!category) return <Navigate to="/products" replace />

  const styles = categoryStyles[category.slug]
  const otherCategories = categories.filter((c) => c.slug !== category.slug)

  return (
    <>
      <section className="relative overflow-hidden bg-mm-ink">
        <img
          src={category.heroImage}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className={`absolute inset-0 ${styles.bg} opacity-60 mix-blend-multiply`} />
        <div className="container-page relative py-16 md:py-20 text-center text-white">
          <nav className="text-sm text-white/70 mb-4">
            <Link to="/products" className="hover:text-white">Products</Link>
            <span className="mx-2">/</span>
            <span>{category.name}</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-extrabold">{category.name}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-white/85 text-base md:text-lg leading-relaxed">
            {category.summary}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-white">
        <div className="container-page">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map((p) => (
              <ProductCard key={p.name} product={p} />
            ))}
          </div>

          {category.note && (
            <div className={`mt-10 rounded-2xl border ${styles.border}/30 ${styles.bgSoft} p-6 text-sm text-mm-ink/70`}>
              {category.note}
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-neutral-50 border border-black/5 p-7">
            <div>
              <h2 className="font-bold text-mm-ink">Need a full quote or spec sheet?</h2>
              <p className="text-sm text-mm-ink/65 mt-1">
                Call {site.phone} or email us and we'll put together pricing for your business.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <a href={site.phoneHref} className="rounded-full bg-mm-blue-dark px-6 py-3 font-semibold text-white hover:bg-mm-blue-darker transition-colors">
                Call Us
              </a>
              <Link to="/contact" className="rounded-full border-2 border-mm-blue/30 px-6 py-3 font-semibold text-mm-blue-dark hover:bg-mm-blue/5 transition-colors">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-neutral-50 border-t border-black/5">
        <div className="container-page">
          <h2 className="text-xl font-bold text-mm-ink mb-6">Browse other categories</h2>
          <div className="flex flex-wrap gap-3">
            {otherCategories.map((c) => (
              <Link
                key={c.slug}
                to={`/products/${c.slug}`}
                className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-mm-ink/80 hover:border-mm-blue hover:text-mm-blue transition-colors"
              >
                {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
