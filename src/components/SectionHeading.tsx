export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow?: string
  title: string
  description?: string
  center?: boolean
}) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''} mb-10`}>
      {eyebrow && (
        <span className={`eyebrow text-mm-green-dark ${center ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-mm-green-dark/60" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-3xl md:text-4xl font-bold text-mm-ink leading-tight">{title}</h2>
      {description && <p className="mt-4 text-mm-ink/65 text-base md:text-lg leading-relaxed">{description}</p>}
    </div>
  )
}
