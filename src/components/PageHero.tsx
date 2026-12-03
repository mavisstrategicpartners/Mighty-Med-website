export default function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow?: string
  title: string
  description?: string
  /** Optional background photograph, rendered behind a dark gradient wash. */
  image?: string
}) {
  return (
    <section className="relative overflow-hidden bg-mm-ink">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-[0.28]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-mm-ink via-mm-ink/95 to-mm-blue-darker" />
      <div className="bg-dot-grid absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-80 w-80 rounded-full bg-mm-green/25 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-24 left-[-10%] h-80 w-80 rounded-full bg-mm-blue/20 blur-[90px]" />

      <div className="container-page relative py-20 text-center md:py-28">
        {eyebrow && (
          <span className="eyebrow justify-center text-mm-green">
            <span className="h-px w-6 bg-mm-green/70" />
            {eyebrow}
            <span className="h-px w-6 bg-mm-green/70" />
          </span>
        )}
        <h1 className="mx-auto mt-4 max-w-3xl font-heading text-4xl leading-[1.08] text-white md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
