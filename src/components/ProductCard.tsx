import type { Product } from '../data/categories'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-black/5 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
      <div className="aspect-[4/3] bg-neutral-50 flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-neutral-300 text-sm">
            Photo available on request
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-mm-ink leading-snug">{product.name}</h3>
        {product.code && (
          <p className="text-xs font-mono text-mm-blue-dark/80 tracking-tight">{product.code}</p>
        )}
        {product.description && (
          <p className="text-sm text-mm-ink/65 leading-relaxed">{product.description}</p>
        )}
      </div>
    </div>
  )
}
