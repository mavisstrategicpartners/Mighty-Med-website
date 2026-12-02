// Vercel serverless function (Node runtime). Deployed when the site is
// hosted on Vercel — see netlify/functions/send-quote.mts for the Netlify
// equivalent. Both wrap the shared handler in ../server/send-quote-handler.ts.
import { handleSendQuote } from '../server/send-quote-handler'

export const config = { runtime: 'nodejs' }

export default async function handler(req: Request): Promise<Response> {
  return handleSendQuote(req)
}
