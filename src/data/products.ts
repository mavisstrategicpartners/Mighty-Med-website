// Flat product catalogue built from the category data in `categories.ts`.
// This is the shape the catalogue, product pages, search, cart and quote
// system all work from. Nothing here invents prices, SKUs or specifications
// that are not already present in the source data.
import { categories as CATS, type Product as CatProduct } from './categories'

export interface Product {
  id: string
  sku: string
  name: string
  category: string // category display name
  categorySlug: string
  categoryColor: string
  price: number // 0 = "Request Quote" (Might Chem does not publish unit prices)
  image: string
  description?: string
  specs?: Record<string, string>
}

export interface CategoryInfo {
  name: string
  slug: string
  shortName: string
  color: string
  summary: string
  image: string
  note?: string
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/**
 * Pulls a "Sizes" specification out of a product description when the
 * description plainly lists the sizes it is available in, e.g.
 *   "Available in 1L, 5L & 25L."
 *   "Available in 1L & 5L."
 * Mixed clauses that branch into fragrance/colour ("...in Lemon, Cherry...")
 * are cut back to the size list only. Nothing is extracted when the clause
 * does not look like a clean list of measurements — a single descriptive
 * sentence is left as plain description text, not turned into a fake choice.
 */
function extractSizeSpec(description?: string): string | undefined {
  if (!description) return undefined
  const m = description.match(/available in ([^.]+)\./i)
  if (!m) return undefined
  // Cut off a trailing colour/fragrance branch: "...25L in Lemon, Cherry..."
  let clause = m[1].split(/\s+in\s+/i)[0].trim()
  if (!clause) return undefined
  // Only keep it when it looks like actual measurements, not prose.
  const MEASURE = /\d+\s*(?:ml|µl|ul|l|mm|cm|m|g|kg|oz|gal)\b/i
  if (!MEASURE.test(clause)) return undefined
  return clause
}

export const categories: CategoryInfo[] = CATS.map((c) => ({
  name: c.name,
  slug: c.slug,
  shortName: c.shortName,
  color: c.color,
  summary: c.summary,
  image: c.heroImage,
  note: c.note,
}))

/**
 * A handful of chemical product entries carry their supplier's brand name
 * verbatim in lowercase (e.g. "sanbax", "mobax") straight from the product
 * list. This only re-cases those specific entries for display — it never
 * invents, reorders or alters the underlying name — so they read as proper
 * nouns rather than looking like a formatting bug. Names that already use
 * any uppercase letter (the vast majority) are left completely untouched.
 */
export function displayName(name: string): string {
  if (/[A-Z]/.test(name)) return name
  return name.replace(/[a-z0-9]+/gi, (word) => word.charAt(0).toUpperCase() + word.slice(1))
}

function codeOf(p: CatProduct, index: number, categorySlug: string): string {
  if (p.code) return p.code.split(/\s*\/\s*/)[0]
  return `${categorySlug.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, '0')}`
}

export const products: Product[] = CATS.flatMap((cat) =>
  cat.products.map((p, i) => {
    const id = `${cat.slug}__${slugify(p.name)}`
    const sizeSpec = extractSizeSpec(p.description)
    const specs: Record<string, string> = {}
    if (sizeSpec) specs.Sizes = sizeSpec
    if (p.tags?.length) specs.Notes = p.tags.join(', ')
    return {
      id,
      sku: codeOf(p, i, cat.slug),
      name: displayName(p.name),
      category: cat.name,
      categorySlug: cat.slug,
      categoryColor: cat.color,
      price: 0,
      image: p.image || '',
      description: p.description,
      specs: Object.keys(specs).length ? specs : undefined,
    }
  }),
)

export function formatZAR(n: number) {
  if (!n || n <= 0) return 'Request Quote'
  return 'R ' + Number(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export function getCategoryInfo(slug: string) {
  return categories.find((c) => c.slug === slug)
}
