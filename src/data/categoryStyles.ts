// Static Tailwind class lookups per category so JIT can see the full class names.
export const categoryStyles: Record<
  string,
  { bg: string; bgSoft: string; text: string; border: string; ring: string }
> = {
  brushware: {
    bg: 'bg-mm-pink',
    bgSoft: 'bg-mm-pink/10',
    text: 'text-mm-pink',
    border: 'border-mm-pink',
    ring: 'ring-mm-pink',
  },
  chemical: {
    bg: 'bg-mm-red',
    bgSoft: 'bg-mm-red/10',
    text: 'text-mm-red',
    border: 'border-mm-red',
    ring: 'ring-mm-red',
  },
  dispensers: {
    bg: 'bg-mm-skyblue',
    bgSoft: 'bg-mm-skyblue/10',
    text: 'text-mm-skyblue',
    border: 'border-mm-skyblue',
    ring: 'ring-mm-skyblue',
  },
  'floor-care': {
    bg: 'bg-mm-orange',
    bgSoft: 'bg-mm-orange/10',
    text: 'text-mm-orange',
    border: 'border-mm-orange',
    ring: 'ring-mm-orange',
  },
  'paper-products': {
    bg: 'bg-mm-purple',
    bgSoft: 'bg-mm-purple/10',
    text: 'text-mm-purple',
    border: 'border-mm-purple',
    ring: 'ring-mm-purple',
  },
  other: {
    bg: 'bg-mm-black',
    bgSoft: 'bg-mm-black/10',
    text: 'text-mm-black',
    border: 'border-mm-black',
    ring: 'ring-mm-black',
  },
  'environmentally-friendly': {
    bg: 'bg-mm-green',
    bgSoft: 'bg-mm-green/10',
    text: 'text-mm-green',
    border: 'border-mm-green',
    ring: 'ring-mm-green',
  },
}
