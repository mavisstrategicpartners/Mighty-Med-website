import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Truck, PackageCheck } from 'lucide-react'
import { products as ALL_PRODUCTS, formatZAR, type Product } from '../data/products'
import { useCart } from '../context/CartContext'
import { choiceGroups, variantGroups, type VariantSelection } from '../lib/variants'
import AddToQuoteDialog from '../components/AddToQuoteDialog'
import VariantPicker from '../components/VariantPicker'
import ProductImage from '../components/ProductImage'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const [choosing, setChoosing] = useState<null | 'add' | 'quote'>(null)
  const [selection, setSelection] = useState<VariantSelection>({})

  const product: Product | undefined = useMemo(() => ALL_PRODUCTS.find((p) => p.id === id), [id])

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-heading text-3xl text-mm-ink">Product not found</h1>
        <p className="mt-3 text-sm text-mm-ink/65">This item may have been renamed or removed from the catalogue.</p>
        <Link
          to="/products"
          className="mt-8 inline-block rounded-full bg-mm-ink px-8 py-3 text-sm font-bold uppercase tracking-wider text-white"
        >
          Browse all products
        </Link>
      </div>
    )
  }

  const related = ALL_PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const groups = variantGroups(product.specs)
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
    const one = Object.fromEntries(groups.filter((g) => g.options.length === 1).map((g) => [g.label, g.options[0]]))
    return Object.keys(one).length ? one : undefined
  }
  const doAdd = (variant = needsChoice ? selection : singleOption(), qty = 1) => {
    add(payload(variant), qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }
  const doQuote = (variant = needsChoice ? selection : singleOption(), qty = 1) => {
    add(payload(variant), qty)
    navigate('/checkout')
  }
  const onAdd = () => (needsChoice && choiceGroups(groups).some((g) => !selection[g.label]) ? setChoosing('add') : doAdd())
  const onQuote = () => (needsChoice && choiceGroups(groups).some((g) => !selection[g.label]) ? setChoosing('quote') : doQuote())

  return (
    <div className="bg-white">
      <section className="border-b border-black/5 bg-neutral-50">
        <div className="container-page py-5">
          <button
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mm-ink/65 transition hover:text-mm-blue"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <nav className="mt-2 text-xs text-mm-ink/65">
            <Link to="/products" className="hover:text-mm-blue">
              Products
            </Link>
            <span className="px-2">/</span>
            <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-mm-blue">
              {product.category}
            </Link>
          </nav>
        </div>
      </section>

      <section className="container-page py-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex h-80 items-center justify-center rounded-3xl bg-neutral-50 p-6 ring-1 ring-black/5 md:h-[420px]">
            <ProductImage src={product.image} alt={product.name} loading="eager" />
          </div>
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white"
              style={{ background: `var(--color-${product.categoryColor})` }}
            >
              {product.category}
            </span>
            <h1 className="mt-3 font-heading text-3xl leading-tight text-mm-ink md:text-4xl">{product.name}</h1>
            {product.sku && <div className="mt-2 text-sm text-mm-ink/65">SKU: {product.sku}</div>}
            <div className="mt-4 font-heading text-2xl text-mm-ink">{formatZAR(product.price)}</div>
            {product.description && <p className="mt-4 leading-relaxed text-mm-ink/70">{product.description}</p>}

            {groups.length > 0 && (
              <div className="mt-6">
                <VariantPicker groups={groups} value={selection} onChange={setSelection} />
              </div>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={onAdd}
                className={`rounded-full px-5 py-3 text-sm font-bold uppercase tracking-widest text-white transition ${
                  added ? 'bg-mm-green-darker' : 'bg-mm-green-dark hover:bg-mm-green-darker'
                }`}
              >
                {added ? 'Added ✓' : 'Add to Quote'}
              </button>
              <button
                onClick={onQuote}
                className="rounded-full border border-mm-ink bg-white px-5 py-3 text-sm font-bold uppercase tracking-widest text-mm-ink transition hover:bg-mm-ink hover:text-white"
              >
                Quote Now
              </button>
            </div>

            <div className="mt-8 grid gap-3 border-t border-black/5 pt-6 text-sm text-mm-ink/70 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Truck size={16} className="text-mm-blue" /> Delivery across South Africa & Zimbabwe
              </div>
              <div className="flex items-center gap-2">
                <PackageCheck size={16} className="text-mm-green" /> Bulk & trade pricing on request
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-heading text-2xl text-mm-ink">More from {product.category}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/item/${p.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-36 items-center justify-center bg-white p-3 ring-1 ring-black/5">
                    <ProductImage src={p.image} alt={p.name} />
                  </div>
                  <div className="p-3">
                    <div className="line-clamp-2 text-xs font-semibold text-mm-ink group-hover:text-mm-blue">{p.name}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {choosing && (
        <AddToQuoteDialog
          product={product}
          mode={choosing}
          onCancel={() => setChoosing(null)}
          onConfirm={(variant, qty) => {
            const mode = choosing
            setChoosing(null)
            setSelection(variant || {})
            if (mode === 'quote') doQuote(variant, qty)
            else doAdd(variant, qty)
          }}
        />
      )}
    </div>
  )
}
