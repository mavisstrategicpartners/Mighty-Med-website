import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { categories as CATS, products as ALL_PRODUCTS, formatZAR, type Product } from '../data/products'
import { useCart } from '../context/CartContext'
import { buildSearchIndex, rankBySearch, searchTerms } from '../lib/search'
import { choiceGroups, variantGroups, type VariantSelection } from '../lib/variants'
import AddToQuoteDialog from '../components/AddToQuoteDialog'
import ProductImage from '../components/ProductImage'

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

function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const navigate = useNavigate()
  const [added, setAdded] = useState(false)
  const [choosing, setChoosing] = useState<null | 'add' | 'quote'>(null)
  const groups = useMemo(() => variantGroups(product.specs), [product.specs])
  const needsChoice = choiceGroups(groups).length > 0

  const payload = (variant?: VariantSelection) => ({
    productId: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    sku: product.sku || undefined,
    variant,
  })
  const singleOption = (): VariantSelection | undefined => {
    const one = Object.fromEntries(
      groups.filter((g) => g.options.length === 1).map((g) => [g.label, g.options[0]]),
    )
    return Object.keys(one).length ? one : undefined
  }
  const doAdd = (variant = singleOption(), qty = 1) => {
    add(payload(variant), qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }
  const doQuote = (variant = singleOption(), qty = 1) => {
    add(payload(variant), qty)
    navigate('/checkout')
  }
  const onAdd = () => (needsChoice ? setChoosing('add') : doAdd())
  const onQuote = () => (needsChoice ? setChoosing('quote') : doQuote())

  return (
    <>
      <div className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
        <Link
          to={`/products/item/${product.id}`}
          className="relative flex h-56 items-center justify-center overflow-hidden bg-white p-3 ring-1 ring-black/5"
          aria-label={`View ${product.name}`}
        >
          <ProductImage src={product.image} alt={product.name} className="transition duration-500 group-hover:scale-110" />
        </Link>
        <div className="flex flex-1 flex-col p-4">
          <span
            className="inline-block w-fit rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white"
            style={{ background: `var(--color-${product.categoryColor})` }}
          >
            {product.category}
          </span>
          <Link
            to={`/products/item/${product.id}`}
            className="mt-2 flex-1 font-heading text-sm leading-tight text-mm-ink line-clamp-3 transition hover:text-mm-blue"
          >
            {product.name}
          </Link>
          {product.sku && <div className="mt-2 text-[11px] text-mm-ink/65">SKU: {product.sku}</div>}
          <div className="mt-3 font-bold text-lg text-mm-ink">{formatZAR(product.price)}</div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={onAdd}
              className={`rounded-full px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-white transition ${
                added ? 'bg-mm-green-darker' : 'bg-mm-green-dark hover:bg-mm-green-darker'
              }`}
            >
              {added ? 'Added ✓' : 'Add to Quote'}
            </button>
            <button
              onClick={onQuote}
              className="rounded-full border border-mm-ink bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-mm-ink transition hover:bg-mm-ink hover:text-white"
            >
              Quote Now
            </button>
          </div>
        </div>
      </div>

      {choosing && (
        <AddToQuoteDialog
          product={product}
          mode={choosing}
          onCancel={() => setChoosing(null)}
          onConfirm={(variant, qty) => {
            const mode = choosing
            setChoosing(null)
            if (mode === 'quote') doQuote(variant, qty)
            else doAdd(variant, qty)
          }}
        />
      )}
    </>
  )
}
