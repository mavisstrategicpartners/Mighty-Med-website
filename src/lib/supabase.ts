import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!url || !key) {
  // eslint-disable-next-line no-console
  console.warn(
    '[mighty-med] Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY — quotes will not be saved to the database until these are set.',
  )
}

export const supabase = createClient(url || 'https://placeholder.supabase.co', key || 'placeholder', {
  auth: { persistSession: false },
})

export type DbQuote = {
  id: string
  reference: string
  customer_name: string | null
  customer_email: string | null
  customer_phone: string | null
  company: string | null
  notes: string | null
  items: Array<{ name: string; qty: number; price: number; sku?: string; variant?: string }>
  total: number
  status: 'new' | 'contacted' | 'closed'
  emailed: boolean
  created_at: string
}
