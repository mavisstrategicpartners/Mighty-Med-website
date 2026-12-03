import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { site } from '../data/site'
import { categories } from '../data/products'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Supplying the products that keep businesses clean"
        description="Mighty Med is a cleaning and hygiene products supplier based in Linbro Park, Johannesburg."
        image="/images/hero/chemical.jpg"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container-page grid md:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A single source for cleaning and hygiene supplies"
            />
            <div className="space-y-4 text-mm-ink/70 leading-relaxed text-[15px]">
              <p>
                Mighty Med supplies a wide range of cleaning, hygiene and safety products across seven
                categories — Brushware, Chemicals, Dispensers, Floor Care equipment, Paper Products,
                Accessories &amp; Safety Wear, and an Environmentally Friendly range.
              </p>
              <p>
                Our product range covers everyday essentials — from brooms, mops and scrubbing brushes to
                industrial-strength chemicals, washroom dispensers, carpet extractors, vacuum cleaners,
                paper products and personal protective equipment — making it possible for businesses to
                source everything they need from one supplier.
              </p>
              <p>
                We are based at Lincorp Industrial Park in Linbro Park, Johannesburg, and supply businesses
                of every size, from single offices to multi-site operations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img src="/images/products/chem-c-gel-1.jpg" alt="Mighty Med chemical product" className="rounded-2xl h-48 w-full object-cover shadow-md" />
            <img src="/images/products/toilet-brush-set.jpg" alt="Mighty Med brushware" className="rounded-2xl h-48 w-full object-cover shadow-md translate-y-6" />
            <img src="/images/products/dust-mask-1.jpg" alt="Mighty Med safety wear" className="rounded-2xl h-48 w-full object-cover shadow-md" />
            <img src="/images/products/chem-rustpro-1.jpg" alt="Mighty Med automotive chemical" className="rounded-2xl h-48 w-full object-cover shadow-md translate-y-6" />
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our range"
            title={`${categories.length} categories, one supplier`}
            center
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/products/${c.slug}`}
                className="card-surface group p-6 transition hover:-translate-y-1"
              >
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ background: `var(--color-${c.color})` }}
                >
                  {c.name.charAt(0)}
                </span>
                <h2 className="mt-4 font-heading text-lg text-mm-ink">{c.name}</h2>
                <p className="mt-2 text-sm text-mm-ink/65 leading-relaxed">{c.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-mm-blue-dark">
                  View range
                  <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="py-14 bg-white border-t border-black/5">
        <div className="container-page flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-xl font-bold text-mm-ink">Visit or contact us</h2>
            <p className="text-mm-ink/65 mt-1">{site.address}</p>
          </div>
          <div className="flex gap-3">
            <a href={site.phoneHref} className="btn-primary btn-sm">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="btn-outline-dark btn-sm">
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
