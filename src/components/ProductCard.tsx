import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { Product } from '../data/products'
import { formatZAR } from '../data/products'
import { useCart } from '../context/CartContext'
import { choiceGroups, variantGroups, type VariantSelection } from '../lib/variants'
import AddToQuoteDialog from './AddToQuoteDialog'
import ProductImage from './ProductImage'

export default function ProductCard({ product }: { product: Product }) {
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
