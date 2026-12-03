import { Link } from 'react-router-dom'
import type { Category } from '../data/categories'
import { categoryStyles } from '../data/categoryStyles'
import { displayName } from '../data/products'

export default function CategoryCard({ category }: { category: Category }) {
  const styles = categoryStyles[category.slug]
  const sample = category.products
    .slice(0, 3)
    .map((p) => displayName(p.name.split(',')[0].split('(')[0].trim()))

  return (
    <Link
      to={`/products/${category.slug}`}
      className="group relative flex h-80 flex-col overflow-hidden rounded-2xl shadow-sm transition-shadow duration-300 hover:shadow-2xl"
    >
      <img
        src={category.heroImage}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className={`absolute inset-0 ${styles.bg} opacity-60 mix-blend-multiply`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

      <div className="relative mt-auto flex flex-col gap-3 p-6 text-white">
        <span className="eyebrow text-white/80">Category</span>
        <h3 className="font-heading text-2xl leading-tight">{category.name}</h3>
        <p className="line-clamp-2 text-sm text-white/80">{category.summary}</p>

        <div className="mt-1 flex flex-wrap gap-1.5">
          {sample.map((name) => (
            <span
              key={name}
              className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm"
            >
              {name}
            </span>
          ))}
        </div>

        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
          View range
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="transition-transform group-hover:translate-x-1"
          >
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  )
}
