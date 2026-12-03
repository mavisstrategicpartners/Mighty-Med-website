import { useEffect, useState } from 'react'

interface Props {
  src?: string | null
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  fallbackText?: string
}

/**
 * Product photo that fits any shape of image into its container the same way
 * everywhere on the site: fills the box without cropping/stretching, and a
 * missing or broken image falls back to a neutral "No image" placeholder
 * instead of a broken-image icon.
 */
export default function ProductImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackText = 'text-xs',
}: Props) {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [src])

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl bg-neutral-100 text-mm-ink/65">
        <span className={`${fallbackText} uppercase tracking-widest`}>No image</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      width={400}
      height={400}
      onError={() => setFailed(true)}
      className={`h-full w-full object-contain ${className}`}
    />
  )
}
