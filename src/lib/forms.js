/**
 * Form submission service.
 *
 * ⚠ BACKEND REQUIRED
 * Set VITE_NEWSLETTER_ENDPOINT and VITE_CONTACT_ENDPOINT (see .env.example)
 * to POST JSON to a real service. Until then the forms run in DEMO MODE:
 * they validate and show a success state labelled as a demo, but nothing is
 * stored or sent.
 */
const ENDPOINTS = {
  newsletter: import.meta.env.VITE_NEWSLETTER_ENDPOINT,
  contact: import.meta.env.VITE_CONTACT_ENDPOINT,
}

export async function submitForm(kind, data) {
  // Honeypot: real people never fill this hidden field; bots do.
  if (data.website) return { ok: true, demo: false }

  const endpoint = ENDPOINTS[kind]
  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (import.meta.env.DEV) {
      console.info(`[Kutitap forms] DEMO MODE – "${kind}" not sent. Configure an endpoint in .env.local.`, data)
    }
    return { ok: true, demo: true }
  }

  const { website: _honeypot, ...payload } = data
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString() }),
  })
  if (!res.ok) throw new Error(`Submission failed (${res.status})`)
  return { ok: true, demo: false }
}
