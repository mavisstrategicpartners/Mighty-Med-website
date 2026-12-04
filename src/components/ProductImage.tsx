import { useEffect, useState } from 'react'
import { ImageOff } from 'lucide-react'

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
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-mm-ink/15 bg-neutral-100 text-mm-ink/50 ${fallbackText}`}
      >
        <ImageOff className="h-[1.6em] w-[1.6em]" strokeWidth={1.5} aria-hidden />
        <span className="font-semibold uppercase tracking-widest text-mm-ink/60">No image</span>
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
