import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { site } from '../data/site'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Supplying the products that keep businesses clean"
        description="Mighty Med is a cleaning and hygiene products supplier based in Linbro Park, Johannesburg."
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
            title="Seven categories, one supplier"
            center
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              ['Brushware', 'Brooms, mops, brushes, dusters, dustpans, squeegees and window tools.'],
              ['Chemicals', 'Bathroom, kitchen, floor, laundry, automotive and disinfection chemicals.'],
              ['Dispensers', 'Soap, air care, toilet and paper dispensers plus hand dryers.'],
              ['Floor Care', 'Carpet extractors, vacuums, polishers, sweepers and mopping systems.'],
              ['Paper Products', 'Hand towels, garage rolls, serviettes, tissue and toilet paper.'],
              ['Accessories & Safety Wear', 'Bins, cloths, scourers, gloves, masks and protective wear.'],
              ['Environmentally Friendly Range', 'Biodegradable cleaning products including eco detergents.'],
            ].map(([title, body]) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-black/5 shadow-sm">
                <h2 className="font-bold text-mm-ink mb-2">{title}</h2>
                <p className="text-sm text-mm-ink/65 leading-relaxed">{body}</p>
              </div>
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
            <a href={site.phoneHref} className="rounded-full bg-mm-blue-dark px-6 py-3 font-semibold text-white hover:bg-mm-blue-darker transition-colors">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="rounded-full border-2 border-mm-blue/30 px-6 py-3 font-semibold text-mm-blue-dark hover:bg-mm-blue/5 transition-colors">
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
