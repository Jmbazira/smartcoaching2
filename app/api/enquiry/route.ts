import { NextResponse } from 'next/server'
import {
  formatEnquiry,
  pickEnquiryRecipient,
  validateEnquiry,
  type EnquiryPayload,
} from '@/lib/enquiry'

/*
 * Enquiry endpoint.
 *
 * Validation always runs here, so the under-16 rule holds even if the client
 * bundle is tampered with. Delivery is separate: until RESEND_API_KEY is set
 * the route validates and tells the client to fall back to a mailto link, so
 * nothing is ever stored or sent to a third party. Adding the env vars in
 * Vercel switches on real delivery with no code change.
 *
 * Required to enable delivery:
 *   RESEND_API_KEY   — from resend.com
 *   ENQUIRY_TO       — the default inbox, and the fallback for either region
 *   ENQUIRY_FROM     — e.g. enquiries@send.smart-coaching.co.uk (verified domain)
 *
 * Optional:
 *   ENQUIRY_TO_UK      — inbox for enquiries from the /uk pages
 *   ENQUIRY_TO_GLOBAL  — inbox for enquiries from the /global pages
 *                      Either one absent falls back to ENQUIRY_TO, so routing
 *                      can be introduced or rolled back one region at a time
 *                      and an enquiry is never dropped for want of a variable.
 *   ENQUIRY_CC       — extra recipients, comma-separated. Kept separate from
 *                      ENQUIRY_TO so the primary recipient is never disturbed
 *                      when adding or removing someone; deleting this variable
 *                      is enough to stop the copies.
 */

/*
 * Best-effort per-IP throttle. In-memory, so on serverless it only protects a
 * warm instance — it is a speed bump, not a guarantee. Vercel WAF or a KV store
 * is the real answer if abuse becomes a problem.
 */
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

export async function POST(request: Request) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'

  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, errors: { _form: 'Too many attempts. Please try again shortly.' } },
      { status: 429 },
    )
  }

  let payload: EnquiryPayload
  try {
    payload = (await request.json()) as EnquiryPayload
  } catch {
    return NextResponse.json(
      { ok: false, errors: { _form: 'Malformed request.' } },
      { status: 400 },
    )
  }

  const { ok, errors } = validateEnquiry(payload)
  if (!ok) {
    return NextResponse.json({ ok: false, errors }, { status: 422 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.ENQUIRY_FROM

  // UK -> Anthony, Global -> Thomas. See pickEnquiryRecipient for the rules.
  const { to, region: regionKey } = pickEnquiryRecipient(payload.region, process.env)

  // Not configured yet — validated, but the client sends it via the user's own
  // email client instead. No data is stored or transmitted by us.
  if (!apiKey || !to || !from) {
    return NextResponse.json({
      ok: true,
      delivered: false,
      fallback: 'mailto',
      reason: 'not-configured',
    })
  }

  const replyTo =
    payload.enquirerType === 'player' ? payload.email : payload.adultEmail

  /*
   * Split on commas and drop blanks, so a trailing comma or a stray space in
   * the dashboard can't produce an empty recipient that Resend rejects with a
   * 422 — which would fail the whole send, not just the copy.
   */
  const cc = (process.env.ENQUIRY_CC ?? '')
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean)

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      ...(cc.length > 0 && { cc }),
      reply_to: replyTo,
      subject: `${regionKey === 'global' ? 'Global' : 'UK'} analysis enquiry — ${payload.firstName} ${payload.lastName} (${payload.ageGroup})`,
      text: formatEnquiry(payload),
    }),
  })

  if (!response.ok) {
    /*
     * Don't lose the enquiry — the client falls back to the visitor's own mail
     * client either way. But report *why* separately from the unconfigured case:
     * both used to return an identical body, which made a provider rejection
     * indistinguishable from missing env vars without reading server logs.
     */
    const detail = await response.text()
    console.error('Resend delivery failed', response.status, detail)
    return NextResponse.json({
      ok: true,
      delivered: false,
      fallback: 'mailto',
      reason: 'provider-error',
      status: response.status,
    })
  }

  return NextResponse.json({ ok: true, delivered: true })
}
