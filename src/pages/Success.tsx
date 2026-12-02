import { Link, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { CheckCircle2, Download } from 'lucide-react'
import { formatZAR } from '../data/products'
import { downloadQuote } from '../lib/quote'
import { site } from '../data/site'

interface QuoteLine {
  name: string
  price: number
  qty: number
  sku?: string
}
interface LocalQuote {
  reference: string
  customer: { name: string; email?: string; company?: string; phone?: string; notes?: string }
  items: QuoteLine[]
  total: number
  date: string
}

export default function Success() {
  const [params] = useSearchParams()
  const [quote, setQuote] = useState<LocalQuote | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('mightymed:last-quote')
      if (raw) setQuote(JSON.parse(raw))
    } catch {
      /* ignore */
    }
  }, [])

  async function onDownload() {
    if (!quote) return
    setBusy(true)
    try {
      await downloadQuote(quote)
    } finally {
      setBusy(false)
    }
  }

  const reference = quote?.reference || params.get('ref') || 'QUOTE'

  return (
    <section className="container-page max-w-3xl py-20 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mm-green/15 text-mm-green">
        <CheckCircle2 size={44} strokeWidth={2} />
      </div>
      <span className="mt-6 inline-block text-xs font-bold uppercase tracking-[0.3em] text-mm-blue-dark">Quote received</span>
      <h1 className="mt-2 font-heading text-4xl text-mm-ink md:text-5xl">Thanks — we've got it.</h1>
      <p className="mx-auto mt-3 max-w-lg text-mm-ink/65">
        Your reference is <b>{reference}</b>. A PDF quotation has been sent to <b>{site.email}</b>
        {quote?.customer?.email ? (
          <>
            {' '}
            and to <b>{quote.customer.email}</b>
          </>
        ) : null}
        . Our team will follow up shortly.
      </p>

      {quote && (
        <div className="mx-auto mt-8 max-w-xl rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-black/5">
          <div className="text-xs font-bold uppercase tracking-widest text-mm-ink/65">Summary</div>
          <div className="mt-3 space-y-2 text-sm">
            {quote.items.map((i, ix) => (
              <div key={ix} className="flex justify-between border-b border-black/5 pb-1">
                <span className="truncate pr-3">
                  {i.qty} × {i.name}
                </span>
                <span className="font-semibold text-mm-ink">{formatZAR(i.price * i.qty)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between text-base font-bold text-mm-ink">
            <span>Est. total</span>
            <span>{formatZAR(quote.total)}</span>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {quote && (
          <button
            onClick={onDownload}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-full bg-mm-blue-dark px-6 py-3 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-mm-blue-darker disabled:opacity-60"
          >
            <Download size={16} /> {busy ? 'Preparing…' : 'Download PDF'}
          </button>
        )}
        <Link
          to="/products"
          className="rounded-full border border-mm-ink px-6 py-3 text-sm font-bold uppercase tracking-widest text-mm-ink hover:bg-mm-ink hover:text-white"
        >
          Keep browsing
        </Link>
      </div>
    </section>
  )
}
