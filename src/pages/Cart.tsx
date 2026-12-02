import { Link } from 'react-router-dom'
import { ShoppingCart, ArrowRight } from 'lucide-react'
import { productIdOf, useCart } from '../context/CartContext'
import { formatZAR, products as ALL_PRODUCTS } from '../data/products'
import { choiceGroups, describeSelection, variantGroups } from '../lib/variants'
import ProductImage from '../components/ProductImage'

export default function Cart() {
  const { items, setQty, setVariant, remove, total, clear } = useCart()
  const groupsFor = (productId: string) => choiceGroups(variantGroups(ALL_PRODUCTS.find((p) => p.id === productId)?.specs))

  return (
    <section className="container-page py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-mm-blue-dark">Your quote basket</span>
          <h1 className="mt-2 font-heading text-4xl text-mm-ink">Cart</h1>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 overflow-hidden rounded-3xl border border-dashed border-mm-ink/15 bg-neutral-50 p-14 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mm-blue/10 text-mm-blue">
            <ShoppingCart size={36} strokeWidth={1.6} />
          </div>
          <h2 className="mt-6 font-heading text-3xl text-mm-ink">Your cart is empty</h2>
          <p className="mx-auto mt-3 max-w-md text-mm-ink/65">
            Nothing here yet — start browsing our catalogue and add products to build a quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-mm-blue-dark px-6 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-mm-blue-darker"
            >
              Browse products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-8 divide-y divide-black/5 rounded-2xl border border-black/5 bg-white">
            {items.map((i) => (
              <div key={i.id} className="flex items-center gap-4 p-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1 ring-1 ring-black/5 sm:h-24 sm:w-24">
                  <ProductImage src={i.image} alt={i.name} fallbackText="text-[9px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold text-mm-ink">{i.name}</div>
                  {i.sku && <div className="text-xs text-mm-ink/65">SKU: {i.sku}</div>}
                  {groupsFor(productIdOf(i)).length > 0 ? (
                    <div className="mt-1 flex flex-wrap gap-2">
                      {groupsFor(productIdOf(i)).map((g) => (
                        <label key={g.label} className="flex items-center gap-1 text-xs text-mm-ink/70">
                          <span className="font-semibold text-mm-ink">{g.label}:</span>
                          <select
                            value={i.variant?.[g.label] || ''}
                            onChange={(e) => setVariant(i.id, { ...(i.variant || {}), [g.label]: e.target.value })}
                            className="max-w-[16rem] rounded-md border border-black/10 bg-white px-2 py-1 text-xs"
                          >
                            {!i.variant?.[g.label] && <option value="">Choose {g.label.toLowerCase()}…</option>}
                            {g.options.map((o) => (
                              <option key={o} value={o}>
                                {o}
                              </option>
                            ))}
                          </select>
                        </label>
                      ))}
                    </div>
                  ) : (
                    describeSelection(i.variant) && <div className="text-xs text-mm-ink/70">{describeSelection(i.variant)}</div>
                  )}
                  <div className="text-sm text-mm-ink/65">{formatZAR(i.price)} each</div>
                </div>
                <input
                  type="number"
                  min={1}
                  value={i.qty}
                  onChange={(e) => setQty(i.id, parseInt(e.target.value) || 1)}
                  className="w-16 rounded-md border border-black/10 px-2 py-1 text-center"
                />
                <div className="w-24 text-right font-bold text-mm-ink">{formatZAR(i.price * i.qty)}</div>
                <button onClick={() => remove(i.id)} className="ml-2 text-sm text-mm-red hover:underline">
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <button onClick={clear} className="text-sm text-mm-ink/65 hover:underline">
              Clear cart
            </button>
            <div className="text-right">
              <div className="text-sm text-mm-ink/65">Estimated total</div>
              <div className="font-heading text-3xl text-mm-ink">{formatZAR(total)}</div>
              <div className="mt-1 text-xs text-mm-ink/65">Items marked "Request Quote" are priced on request.</div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <Link
              to="/products"
              className="rounded-full border border-mm-ink bg-white px-6 py-3 text-sm font-bold uppercase tracking-widest text-mm-ink hover:bg-mm-ink hover:text-white"
            >
              Continue shopping
            </Link>
            <Link
              to="/checkout"
              className="rounded-full bg-mm-blue-dark px-8 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-mm-blue-darker"
            >
              Request quote
            </Link>
          </div>
        </>
      )}
    </section>
  )
}
