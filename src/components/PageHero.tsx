export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <section className="relative bg-mm-ink overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #5bb24a 0, transparent 35%), radial-gradient(circle at 80% 60%, #3f93c4 0, transparent 40%)',
        }}
      />
      <div className="container-page relative py-16 md:py-24 text-center">
        {eyebrow && (
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-mm-green">{eyebrow}</span>
        )}
        <h1 className="mt-3 text-3xl md:text-5xl font-extrabold text-white leading-tight">{title}</h1>
        {description && (
          <p className="mt-5 text-white/70 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
