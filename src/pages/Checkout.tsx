import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { productIdOf, useCart } from '../context/CartContext'
import { formatZAR, products as ALL_PRODUCTS } from '../data/products'
import { supabase } from '../lib/supabase'
import { buildQuotePdf } from '../lib/quote'
import { describeSelection, missingChoices, variantGroups } from '../lib/variants'
import { site } from '../data/site'

interface FormState {
  name: string
  email: string
  phone: string
  company: string
  notes: string
}

const initial: FormState = { name: '', email: '', phone: '', company: '', notes: '' }

export default function Checkout() {
  const { items, total, clear } = useCart()
  const nav = useNavigate()
  const [form, setForm] = useState<FormState>(initial)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (items.length === 0) return
    if (!form.name.trim() || !form.email.trim()) {
      setErr('Please enter your name and email.')
      return
    }
    setLoading(true)
    setErr(null)

    const unchosen = items.filter((i) => {
      const product = ALL_PRODUCTS.find((p) => p.id === productIdOf(i))
      return missingChoices(variantGroups(product?.specs), i.variant || {}).length > 0
    })
    if (unchosen.length) {
      setLoading(false)
      setErr(`Please choose a size for: ${unchosen.map((i) => i.name).join(', ')}. You can do this in your cart.`)
      return
    }

    const reference = 'QUOTE-' + Date.now().toString(36).toUpperCase()
    const quotePayload = {
      reference,
      customer: { ...form },
      items: items.map((i) => ({
        name: i.name,
        qty: i.qty,
        price: i.price,
        sku: i.sku || productIdOf(i),
        variant: describeSelection(i.variant) || undefined,
      })),
      total,
      date: new Date().toISOString(),
    }

    try {
      const pdf = await buildQuotePdf(quotePayload)
      const pdfBase64 = pdf
        .output('datauristring')
        .replace(/^data:application\/pdf;filename=generated\.pdf;base64,/, '')
        .replace(/^data:application\/pdf;base64,/, '')

      try {
        localStorage.setItem('mightymed:last-quote', JSON.stringify(quotePayload))
      } catch {
        /* ignore */
      }

      // Save to Supabase — best effort; email delivery below is the real
      // fallback if the database is unreachable or not yet configured.
      try {
        await supabase.from('quotes').insert({
          reference,
          customer_name: form.name,
          customer_email: form.email,
          customer_phone: form.phone,
          company: form.company,
          notes: form.notes,
          items: quotePayload.items,
          total,
          status: 'new',
        })
      } catch {
        /* ignore */
      }

      try {
        const res = await fetch('/api/send-quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reference, customer: form, items: quotePayload.items, total, pdfBase64 }),
        })
        if (!res.ok) {
          // eslint-disable-next-line no-console
          console.warn('[send-quote] non-2xx response, continuing', res.status)
        }
      } catch (emailErr) {
        // eslint-disable-next-line no-console
        console.warn('[send-quote] request failed, continuing', emailErr)
      }

      clear()
      nav(`/success?ref=${encodeURIComponent(reference)}`)
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="container-page max-w-4xl py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-mm-blue-dark">Request a quotation</span>
          <h1 className="mt-2 font-heading text-4xl text-mm-ink">Send us your list</h1>
          <p className="mt-2 max-w-xl text-mm-ink/65">
            Fill in your details and we'll email you a PDF quotation and get back to you shortly.
          </p>
        </div>
        <Link to="/cart" className="text-sm font-semibold text-mm-ink hover:text-mm-blue">
          Edit cart
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-neutral-50 p-12 text-center">
          <p className="text-mm-ink/65">Your cart is empty.</p>
          <Link to="/products" className="mt-6 inline-block rounded-full bg-mm-blue-dark px-6 py-3 text-sm font-bold text-white hover:bg-mm-blue-darker transition-colors">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_360px]">
          <form onSubmit={submit} className="space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name" required value={form.name} onChange={(v) => update('name', v)} />
              <Field label="Email" required type="email" value={form.email} onChange={(v) => update('email', v)} />
              <Field label="Phone" value={form.phone} onChange={(v) => update('phone', v)} />
              <Field label="Company" value={form.company} onChange={(v) => update('company', v)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-mm-ink">Notes for our team</label>
              <textarea
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                rows={4}
                placeholder="Delivery address, preferred sizes, extra items, deadlines…"
                className="w-full rounded-xl border border-black/10 p-3 text-sm outline-none focus:border-mm-blue"
              />
            </div>
            {err && <p className="rounded-xl bg-mm-red/10 px-4 py-3 text-sm font-semibold text-mm-red">{err}</p>}
            <button
              disabled={loading}
              className="w-full rounded-full bg-mm-green-dark px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-mm-green-darker disabled:opacity-60"
            >
              {loading ? 'Sending quote…' : 'Send my quote'}
            </button>
            <p className="text-center text-xs text-mm-ink/65">
              Your PDF quote will be emailed to <b>{site.email}</b> and to you.
            </p>
          </form>

          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
            <h2 className="font-heading text-xl text-mm-ink">Your items ({items.length})</h2>
            <div className="mt-4 space-y-3 text-sm">
              {items.map((i) => (
                <div key={i.id} className="flex justify-between gap-3 border-b border-black/5 pb-2">
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-mm-ink">{i.name}</div>
                    {describeSelection(i.variant) && <div className="text-xs text-mm-ink/70">{describeSelection(i.variant)}</div>}
                    <div className="text-xs text-mm-ink/65">
                      {i.qty} × {formatZAR(i.price)}
                    </div>
                  </div>
                  <div className="whitespace-nowrap font-bold text-mm-ink">{formatZAR(i.price * i.qty)}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between text-lg font-bold text-mm-ink">
              <span>Est. total</span>
              <span>{formatZAR(total)}</span>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}

function Field({
  label,
  value,
  onChange,
  required,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  required?: boolean
  type?: string
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-mm-ink">
        {label}
        {required && <span className="ml-1 text-mm-red">*</span>}
      </span>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-black/10 p-3 text-sm outline-none focus:border-mm-blue"
      />
    </label>
  )
}
