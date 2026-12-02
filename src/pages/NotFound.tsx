import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-24 text-center container-page">
      <p className="text-mm-green-dark font-bold tracking-widest uppercase text-xs">404</p>
      <h1 className="mt-3 text-3xl md:text-4xl font-bold text-mm-ink">Page not found</h1>
      <p className="mt-4 text-mm-ink/65">The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-mm-blue-dark px-7 py-3 font-semibold text-white hover:bg-mm-blue-darker transition-colors">
        Back to Home
      </Link>
    </section>
  )
}
