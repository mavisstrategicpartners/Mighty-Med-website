import { Link } from 'react-router-dom'
import { ArrowRight, Boxes, ShieldCheck, Building2, HeadsetIcon, Sparkles } from 'lucide-react'
import { categories } from '../data/categories'
import { products } from '../data/products'
import { site } from '../data/site'
import CategoryCard from '../components/CategoryCard'
import SectionHeading from '../components/SectionHeading'

const whyChooseUs = [
  {
    icon: Boxes,
    title: 'One supplier, every category',
    body: 'From brushware and chemicals to dispensers, floor care machines, paper products and safety wear — source it all from a single, reliable supplier.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified & trusted products',
    body: 'Our chemical range includes SABS-approved and Food Safe certified products, so you can clean with confidence in food, healthcare and industrial environments.',
  },
  {
    icon: Building2,
    title: 'Built for business',
    body: 'We supply businesses of every size — from single-site offices to multi-branch operations — with consistent stock and reliable service.',
  },
  {
    icon: HeadsetIcon,
    title: 'Real people, real support',
    body: 'Based in Linbro Park, Johannesburg, our team is on hand by phone and email to help you find the right product for the job.',
  },
]

const stats = [
  { value: `${products.length}+`, label: 'Products across the catalogue' },
  { value: `${categories.length}`, label: 'Dedicated product categories' },
  { value: 'SA', label: 'Delivery across South Africa & Zimbabwe' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-mm-ink">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121a24] via-mm-blue-darker to-mm-ink" />
        <div className="bg-hero-sheen absolute inset-0" />
        <div className="bg-dot-grid absolute inset-0 opacity-[0.15]" />
        <div className="pointer-events-none absolute -top-40 right-[-8rem] h-[32rem] w-[32rem] rounded-full bg-mm-blue/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-mm-green/15 blur-[120px]" />

        <div className="container-page relative grid gap-14 py-20 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:py-28">
          <div className="flex flex-col justify-center text-white">
            <span className="eyebrow text-mm-green">
              <span className="h-px w-6 bg-mm-green/70" />
              Cleaning &amp; Hygiene Supplies
            </span>
            <h1 className="mt-5 max-w-xl font-heading text-[2.35rem] leading-[1.2] tracking-tight md:text-5xl lg:text-[3.1rem]">
              Everything your business needs to keep{' '}
              <span className="bg-gradient-to-r from-mm-green to-mm-skyblue bg-clip-text italic text-transparent">
                clean, safe
              </span>{' '}
              and running.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              Mighty Med supplies brushware, chemicals, dispensers, floor care equipment, paper products and
              safety wear to businesses across South Africa.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/products" className="btn-light">
                Browse Our Range
                <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
              <Link to="/checkout" className="btn-outline-light">
                Request a Quote
              </Link>
            </div>

            <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/15 pt-7">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-2xl text-white md:text-3xl">{s.value}</div>
                  <div className="mt-1 text-xs leading-snug text-white/60">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative mx-auto aspect-[4/5] max-w-[18rem] lg:max-w-[23rem]">
              <img
                src="/images/products/chem-sanbax.jpg"
                alt="Mighty Med chemical and disinfectant range"
                className="absolute inset-0 h-full w-full rounded-[1.75rem] object-cover shadow-[0_35px_70px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
              />
              <div className="absolute -left-3 top-10 w-28 -rotate-6 rounded-2xl bg-white p-2 shadow-2xl transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0 lg:w-36">
                <img
                  src="/images/products/platform-brooms.jpg"
                  alt="Mighty Med brushware"
                  className="h-16 w-full rounded-xl object-cover lg:h-24"
                />
              </div>
              <div className="absolute -right-2 bottom-28 w-24 rotate-3 rounded-2xl bg-white p-2 shadow-2xl transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0 lg:w-32">
                <img
                  src="/images/products/glove-nitrile-blue-1.jpg"
                  alt="Mighty Med safety gloves"
                  className="h-14 w-full rounded-xl object-cover lg:h-20"
                />
              </div>
              <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 shadow-xl">
                <Sparkles size={16} className="text-mm-green-dark" />
                <span className="text-xs font-bold uppercase tracking-wider text-mm-ink">Trusted business supplier</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="overflow-hidden border-y border-white/10 bg-mm-blue-darker py-3.5">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...categories, ...categories].map((c, i) => (
            <span key={`${c.slug}-${i}`} className="flex items-center gap-10 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
              {c.shortName}
              <span className="text-white/40">+</span>
            </span>
          ))}
        </div>
      </div>

      {/* Category highlights */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-page">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="What we supply"
              title="A complete range, organised for your business"
              description="Explore our product categories — each stocked with trusted brands and everyday essentials."
            />
            <Link to="/products" className="btn-outline-dark btn-sm shrink-0">
              View all products
              <ArrowRight size={14} strokeWidth={2.4} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-neutral-50 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Mighty Med"
            title="Why businesses choose us"
            description="We make sourcing cleaning and hygiene supplies simple, reliable and consistent."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="card-surface flex flex-col gap-4 p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-mm-green-dark to-mm-blue-dark text-white">
                  <item.icon size={20} strokeWidth={2} />
                </div>
                <h3 className="font-heading text-lg leading-snug text-mm-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-mm-ink/65">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-mm-ink py-16 md:py-20">
        <div className="bg-dot-grid absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute -top-16 right-10 h-64 w-64 rounded-full bg-mm-green/20 blur-[90px]" />
        <div className="container-page relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="font-heading text-2xl text-white md:text-3xl">Ready to stock up?</h2>
            <p className="mt-2 text-white/60">
              Call {site.phone} or send us a message — we&rsquo;ll help you find the right products.
            </p>
          </div>
          <div className="flex shrink-0 gap-4">
            <a href={site.phoneHref} className="btn-primary">
              Call Us
            </a>
            <Link to="/checkout" className="btn-outline-light">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
