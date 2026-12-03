import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories as CATS, products as ALL_PRODUCTS } from '../data/products'
import { buildSearchIndex, rankBySearch, searchTerms } from '../lib/search'
import ProductCard from '../components/ProductCard'

const ALL = 'All' as const
const PAGE_SIZE = 24

export default function Products() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ALL
  const query = params.get('q') || ''
  const [visible, setVisible] = useState(PAGE_SIZE)

  useEffect(() => setVisible(PAGE_SIZE), [category, query])

  function writeParams(changes: Record<string, string | null>) {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === '' || v === ALL) next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }

  const searchIndex = useMemo(
    () =>
      new Map(
        ALL_PRODUCTS.map((p) => [
          p,
          buildSearchIndex({
            name: p.name,
            identifiers: [p.sku, p.category],
            details: [p.description, ...Object.values(p.specs || {})],
          }),
        ]),
      ),
    [],
  )

  const filtered = useMemo(() => {
    const list = ALL_PRODUCTS.filter((p) => category === ALL || p.category === category)
    if (searchTerms(query).length > 0) {
      return rankBySearch(list, query, (p) => searchIndex.get(p)!)
    }
    return list
  }, [category, query, searchIndex])

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-mm-ink py-16 text-white">
        <div className="pointer-events-none absolute -top-24 -right-16 h-96 w-96 rounded-full bg-mm-blue/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-96 w-96 rounded-full bg-mm-green/25 blur-3xl" />
        <div className="container-page relative">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-mm-green">
            Complete product range
          </span>
          <h1 className="mt-3 font-heading text-4xl md:text-6xl">Every product. One catalogue.</h1>
          <p className="mt-3 max-w-2xl text-white/70">
            Brushware, chemicals, dispensers, floor care, paper products and safety wear — browse the
            range and build a quote.
          </p>
        </div>
      </section>

      <section className="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="container-page py-3">
          <input
            value={query}
            onChange={(e) => writeParams({ q: e.target.value })}
            placeholder="Search products, categories, codes…"
            className="w-full rounded-full border border-black/10 px-5 py-2.5 text-sm outline-none focus:border-mm-blue"
          />
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {[ALL, ...CATS.map((c) => c.name)].map((c) => (
              <button
                key={c}
                onClick={() => writeParams({ category: c === ALL ? null : c })}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  category === c ? 'bg-mm-ink text-white' : 'bg-neutral-100 text-mm-ink hover:bg-mm-ink/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="mb-6 text-sm text-mm-ink/65">
          Showing {Math.min(visible, filtered.length)} of {filtered.length} products
        </div>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-black/10 bg-neutral-50 p-16 text-center">
            <h2 className="font-heading text-2xl text-mm-ink">No products match your search.</h2>
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.slice(0, visible).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            {visible < filtered.length && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  className="rounded-full bg-mm-ink px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-mm-ink/85"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}
