import { Link } from 'react-router-dom'
import type { Category } from '../data/categories'
import { categoryStyles } from '../data/categoryStyles'

export default function CategoryCard({ category }: { category: Category }) {
  const styles = categoryStyles[category.slug]

  return (
    <Link
      to={`/products/${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 h-72"
    >
      <img
        src={category.heroImage}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className={`absolute inset-0 ${styles.bg} opacity-70 mix-blend-multiply`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="relative mt-auto p-6 text-white">
        <h3 className="text-xl font-bold mb-1">{category.name}</h3>
        <p className="text-sm text-white/85 line-clamp-2">{category.summary}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">
          View range
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  )
}
