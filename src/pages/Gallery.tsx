import { useState } from 'react'
import PageHero from '../components/PageHero'

const images = [
  { src: '/images/products/platform-brooms.jpg', alt: 'Platform brooms' },
  { src: '/images/products/chem-carpro.jpg', alt: 'Carpro automotive cleaner' },
  { src: '/images/products/angle-broom-green.jpg', alt: 'Angle broom' },
  { src: '/images/products/chem-pinegel.jpg', alt: 'Pinegel disinfectant gel' },
  { src: '/images/products/dustpan-set-assorted.jpg', alt: 'Colour-coded dustpan sets' },
  { src: '/images/products/chem-sanbax.jpg', alt: 'Sanbax sanitiser' },
  { src: '/images/products/feather-duster-set.jpg', alt: 'Feather duster set' },
  { src: '/images/products/chem-citrobrite.jpg', alt: 'Citrobrite detergent' },
  { src: '/images/products/toilet-brush-set.jpg', alt: 'Toilet brush set' },
  { src: '/images/products/chem-wave-plus.jpg', alt: 'Wave Plus laundry powder' },
  { src: '/images/products/green-scourers-bag.jpg', alt: 'Green scourers' },
  { src: '/images/products/chem-glasspro.jpg', alt: 'Glasspro glass cleaner' },
  { src: '/images/products/steel-wool-pot-scourers.jpg', alt: 'Steel wool and pot scourers' },
  { src: '/images/products/chem-steelpro.jpg', alt: 'Steelpro stainless steel cleaner' },
  { src: '/images/products/glove-nitrile-blue-1.jpg', alt: 'Nitrile gloves' },
  { src: '/images/products/chem-tyre-shine.jpg', alt: 'Tyre shine products' },
  { src: '/images/products/dust-mask-1.jpg', alt: 'Dust masks' },
  { src: '/images/products/chem-c-gel-1.jpg', alt: 'C-Gel cleaner' },
  { src: '/images/products/scrub-brush-natural.jpg', alt: 'Scrub brush' },
  { src: '/images/products/chem-caustic-soda.jpg', alt: 'Caustic soda flakes' },
  { src: '/images/products/kitchen-wipes-blue-1.jpg', alt: 'Kitchen wipe rolls' },
  { src: '/images/products/chem-leatherpro.jpg', alt: 'Leatherpro leather cleaner' },
  { src: '/images/products/mop-caps-assorted.jpg', alt: 'Disposable mop caps' },
  { src: '/images/products/chem-mobax.jpg', alt: 'Mobax mould remover' },
]

export default function Gallery() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A look at our products"
        description="A selection of the brushware, chemicals, and accessories we supply every day."
        image="/images/hero/brushware.jpg"
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
            {images.map((img) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(img.src)}
                className="mb-4 block w-full break-inside-avoid rounded-xl overflow-hidden border border-black/5 shadow-sm hover:shadow-lg transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-blue"
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <img src={active} alt="" className="max-h-[85vh] max-w-full rounded-lg shadow-2xl" />
          <button
            type="button"
            aria-label="Close"
            onClick={() => setActive(null)}
            className="absolute top-6 right-6 text-white/80 hover:text-white text-3xl leading-none"
          >
            &times;
          </button>
        </div>
      )}
    </>
  )
}
