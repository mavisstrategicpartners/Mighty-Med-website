import { Link } from 'react-router-dom'
import { categories } from '../data/categories'
import { site } from '../data/site'
import CategoryCard from '../components/CategoryCard'
import SectionHeading from '../components/SectionHeading'

const whyChooseUs = [
  {
    title: 'One supplier, every category',
    body: 'From brushware and chemicals to dispensers, floor care machines, paper products and safety wear — source it all from a single, reliable supplier.',
  },
  {
    title: 'Certified & trusted products',
    body: 'Our chemical range includes SABS-approved and Food Safe certified products, so you can clean with confidence in food, healthcare and industrial environments.',
  },
  {
    title: 'Built for business',
    body: 'We supply businesses of every size — from single-site offices to multi-branch operations — with consistent stock and reliable service.',
  },
  {
    title: 'Real people, real support',
    body: 'Based in Linbro Park, Johannesburg, our team is on hand by phone and email to help you find the right product for the job.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-mm-blue via-mm-blue to-mm-green-dark">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 10% 10%, white 0, transparent 20%), radial-gradient(circle at 90% 30%, white 0, transparent 15%), radial-gradient(circle at 30% 90%, white 0, transparent 20%)'
        }} />
        <div className="container-page relative grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">
          <div className="text-white">
            <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold tracking-wide uppercase backdrop-blur">
              Cleaning &amp; Hygiene Supplies
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-[1.1]">
              Everything your business needs to keep clean, safe and running.
            </h1>
            <p className="mt-5 text-white/85 text-lg leading-relaxed max-w-lg">
              Mighty Med supplies brushware, chemicals, dispensers, floor care equipment, paper products and
              safety wear to businesses across South Africa.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="rounded-full bg-white px-7 py-3.5 font-semibold text-mm-blue-dark shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                Browse Our Range
              </Link>
              <Link
                to="/contact"
                className="rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>
          <div className="hidden md:grid grid-cols-2 gap-4">
            <img src="/images/products/chem-carpro.jpg" alt="Mighty Med chemical products" className="rounded-2xl h-44 w-full object-cover shadow-xl translate-y-4" />
            <img src="/images/products/platform-brooms.jpg" alt="Mighty Med brushware" className="rounded-2xl h-44 w-full object-cover shadow-xl" />
            <img src="/images/products/glove-nitrile-blue-1.jpg" alt="Mighty Med safety gloves" className="rounded-2xl h-44 w-full object-cover shadow-xl" />
            <img src="/images/products/chem-sanbax.jpg" alt="Mighty Med disinfectant" className="rounded-2xl h-44 w-full object-cover shadow-xl translate-y-4" />
          </div>
        </div>
      </section>

      {/* Category highlights */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we supply"
            title="A complete range, organised for your business"
            description="Explore our seven product categories — each stocked with trusted brands and everyday essentials."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Mighty Med"
            title="Why businesses choose us"
            description="We make sourcing cleaning and hygiene supplies simple, reliable and consistent."
          />
          <div className="grid sm:grid-cols-2 gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white border border-black/5 p-7 shadow-sm">
                <h3 className="font-bold text-lg text-mm-ink mb-2">{item.title}</h3>
                <p className="text-mm-ink/65 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-mm-ink">
        <div className="container-page flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Ready to stock up?</h2>
            <p className="text-white/60 mt-2">
              Call {site.phone} or send us a message — we'll help you find the right products.
            </p>
          </div>
          <div className="flex gap-4">
            <a href={site.phoneHref} className="rounded-full bg-mm-green-dark px-7 py-3.5 font-semibold text-white hover:bg-mm-green-darker transition-colors">
              Call Us
            </a>
            <Link to="/contact" className="rounded-full border-2 border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
