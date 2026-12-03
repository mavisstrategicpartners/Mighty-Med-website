import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="container-page relative overflow-hidden py-28 text-center">
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 font-heading text-[14rem] font-bold leading-none text-mm-ink/[0.04] md:text-[20rem]">
        404
      </div>
      <div className="relative">
        <span className="eyebrow justify-center text-mm-green-dark">
          <span className="h-px w-6 bg-mm-green-dark/60" />
          Page not found
        </span>
        <h1 className="mt-4 font-heading text-3xl text-mm-ink md:text-5xl">This page took a wrong turn.</h1>
        <p className="mx-auto mt-4 max-w-md text-mm-ink/65">
          The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved. Let&rsquo;s get you back on track.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
          <Link to="/products" className="btn-outline-dark">
            Browse Products
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
        </div>
      </div>
    </section>
  )
}
