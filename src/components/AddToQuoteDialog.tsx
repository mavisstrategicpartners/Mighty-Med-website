import { useEffect, useState } from 'react'
import { formatZAR, type Product } from '../data/products'
import VariantPicker from './VariantPicker'
import { defaultSelection, missingChoices, variantGroups, type VariantSelection } from '../lib/variants'

interface Props {
  product: Product
  mode: 'add' | 'quote'
  onCancel: () => void
  onConfirm: (variant: VariantSelection | undefined, qty: number) => void
}

/**
 * Popup opened by "Add to Quote" / "Quote Now" for products that come in more
 * than one size or variation. Nothing is added until the customer confirms.
 */
export default function AddToQuoteDialog({ product, mode, onCancel, onConfirm }: Props) {
  const groups = variantGroups(product.specs)
  const [choice, setChoice] = useState<VariantSelection>({})
  const [missing, setMissing] = useState<string[]>([])
  const [qty, setQty] = useState(1)
  const selection: VariantSelection = { ...defaultSelection(groups), ...choice }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  const confirm = () => {
    const need = missingChoices(groups, selection)
    setMissing(need)
    if (need.length) return
    onConfirm(Object.keys(selection).length ? selection : undefined, Math.max(1, qty))
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-mm-ink/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Choose options for ${product.name}`}
      onClick={onCancel}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-auto rounded-3xl bg-white p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-mm-blue">Choose options</div>
            <h3 className="mt-2 font-heading text-xl leading-tight text-mm-ink">{product.name}</h3>
            {product.sku && <div className="mt-1 text-xs text-mm-ink/65">SKU: {product.sku}</div>}
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-black/10 px-3 py-1 text-sm font-bold text-mm-ink"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="mt-4">
          <VariantPicker
            groups={groups}
            value={selection}
            missing={missing}
            compact
            onChange={(next) => {
              setChoice(next)
              setMissing(missingChoices(groups, next))
            }}
          />
          {missing.length > 0 && (
            <p className="mt-3 text-sm font-semibold text-mm-red" role="alert">
              Please choose a {missing.join(' and ').toLowerCase()} first.
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-black/5 pt-4">
          <label className="text-xs font-bold uppercase tracking-widest text-mm-ink">
            Quantity
            <input
              type="number"
              min={1}
              inputMode="numeric"
              value={qty}
              onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
              className="mt-2 block w-24 rounded-md border border-black/10 px-2 py-1.5 text-center text-sm font-semibold normal-case tracking-normal text-mm-ink"
              aria-label="Quantity"
            />
          </label>
          <div className="text-right">
            <div className="text-xs text-mm-ink/65">Price</div>
            <div className="font-bold text-mm-ink">
              {formatZAR(product.price)}
              {product.price > 0 && <span className="text-xs font-normal text-mm-ink/65"> each</span>}
            </div>
            {product.price > 0 && qty > 1 && (
              <div className="text-xs text-mm-ink/65">Total: {formatZAR(product.price * qty)}</div>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-mm-ink px-4 py-2 text-xs font-bold uppercase tracking-widest text-mm-ink transition hover:bg-mm-ink hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirm}
            className="rounded-full bg-mm-green-dark px-4 py-2 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-mm-green-darker"
          >
            {mode === 'quote' ? 'Add & Request Quote' : 'Add to Quote'}
          </button>
        </div>
      </div>
    </div>
  )
}
