// Netlify Function (v2, Web-standard Request/Response). Deployed when the
// site is hosted on Netlify — see api/send-quote.ts for the Vercel
// equivalent. Both wrap the shared handler in ../../server/send-quote-handler.ts.
import type { Config } from '@netlify/functions'
import { handleSendQuote } from '../../server/send-quote-handler'

export default async (req: Request): Promise<Response> => {
  return handleSendQuote(req)
}

export const config: Config = {
  path: '/api/send-quote',
}
