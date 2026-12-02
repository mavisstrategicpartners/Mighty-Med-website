import PageHero from '../components/PageHero'
import CategoryCard from '../components/CategoryCard'
import { categories } from '../data/categories'

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Our Range"
        title="Products"
        description="Seven categories of cleaning, hygiene and safety products — select a category to view the full range."
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="container-page grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>
    </>
  )
}
