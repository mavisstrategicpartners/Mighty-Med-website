import { useState, type FormEvent } from 'react'
import PageHero from '../components/PageHero'
import { site } from '../data/site'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')

  const validate = (): Errors => {
    const next: Errors = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!values.message.trim()) next.message = 'Please enter a short message.'
    return next
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const subject = encodeURIComponent(`Website enquiry from ${values.name}`)
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || '—'}\n\nMessage:\n${values.message}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-mm-blue focus:ring-2 focus:ring-mm-blue/20 ${
      hasError ? 'border-mm-red' : 'border-black/10'
    }`

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Get in touch"
        description="Have a question or need a quote? Send us a message or reach out directly — we're happy to help."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container-page grid md:grid-cols-5 gap-10">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="font-bold text-mm-ink text-lg mb-1">Address</h2>
              <p className="text-mm-ink/65">{site.address}</p>
            </div>
            <div>
              <h2 className="font-bold text-mm-ink text-lg mb-1">Phone</h2>
              <a href={site.phoneHref} className="text-mm-blue-dark hover:underline">{site.phone}</a>
            </div>
            <div>
              <h2 className="font-bold text-mm-ink text-lg mb-1">Email</h2>
              <a href={`mailto:${site.email}`} className="text-mm-blue-dark hover:underline break-all">{site.email}</a>
            </div>
            <div className="rounded-2xl overflow-hidden border border-black/5 h-64">
              <iframe
                title="Mighty Med location"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="md:col-span-3 bg-neutral-50 rounded-2xl p-7 md:p-9 border border-black/5">
            <h2 className="font-bold text-mm-ink text-xl mb-6">Send us a message</h2>

            {status === 'sent' && (
              <div className="mb-6 rounded-xl bg-mm-green/10 border border-mm-green/30 px-4 py-3 text-sm text-mm-green-dark">
                Your email app should now be open with your message ready to send. If nothing opened,
                please email us directly at {site.email}.
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-mm-ink/80 mb-1.5">Name *</label>
                <input
                  id="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  className={inputClass(!!errors.name)}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 text-xs text-mm-red">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-mm-ink/80 mb-1.5">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                  className={inputClass()}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="email" className="block text-sm font-medium text-mm-ink/80 mb-1.5">Email *</label>
              <input
                id="email"
                type="email"
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                className={inputClass(!!errors.email)}
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="mt-1 text-xs text-mm-red">{errors.email}</p>}
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="block text-sm font-medium text-mm-ink/80 mb-1.5">Message *</label>
              <textarea
                id="message"
                rows={5}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                className={inputClass(!!errors.message)}
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="mt-1 text-xs text-mm-red">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="mt-7 w-full sm:w-auto rounded-full bg-mm-green-dark px-8 py-3.5 font-semibold text-white hover:bg-mm-green-darker transition-colors"
            >
              Send Message
            </button>
            <p className="mt-3 text-xs text-mm-ink/65">
              This form opens your email app with your message pre-filled. To collect messages directly on
              the server instead, connect an email service (such as Formspree or EmailJS) to this form.
            </p>
          </form>
        </div>
      </section>
    </>
  )
}
