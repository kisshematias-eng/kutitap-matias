import { useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert, LoaderCircle } from 'lucide-react'
import { site } from '../../data/site.js'
import { submitForm } from '../../lib/forms.js'
import { validateNewsletter } from '../../lib/validation.js'
import Button from '../ui/Button.jsx'
import Eyebrow from '../ui/Eyebrow.jsx'
import Starfield from '../ui/Starfield.jsx'
import Twinkle from '../ui/Twinkle.jsx'

/**
 * Newsletter sign-up ("Abangan!").
 * ⚠ BACKEND REQUIRED: connect VITE_NEWSLETTER_ENDPOINT to a mailing-list service.
 */
export default function NewsletterSignup({ id = 'newsletter' }) {
  const uid = useId()
  const emailRef = useRef(null)
  const [values, setValues] = useState({ email: '', role: site.audiences[0], website: '' })
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | success | failed
  const [demo, setDemo] = useState(false)

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    const errors = validateNewsletter(values)
    if (errors.email) {
      setError(errors.email)
      emailRef.current?.focus()
      return
    }
    setError('')
    setStatus('submitting')
    try {
      const result = await submitForm('newsletter', { ...values, source: 'website' })
      setDemo(result.demo)
      setStatus('success')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section id={id} aria-labelledby={`${uid}-title`} className="grain relative overflow-hidden bg-ink text-cream">
      <Starfield className="opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow tone="light">Stay in the loop</Eyebrow>
          <h2 id={`${uid}-title`} className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1] tracking-tight">
            <em className="text-sun">Abangan!</em> Be the first to know.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
            Leave your email to hear first about workshops, events and creator applications. Who knows, you might be
            the next big thing.
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          {status === 'success' ? (
            <div role="status" className="border border-sun/40 bg-ink-2 p-8 md:p-10">
              <Twinkle className="h-10 w-10 text-sun animate-twinkle" />
              <p className="mt-6 font-display text-3xl">Salamat! You’re on the list.</p>
              <p className="mt-2 text-cream/70">
                We’ll send updates to <strong className="text-cream">{values.email}</strong>.
              </p>
              {demo && (
                <p className="mt-6 border border-dashed border-cream/30 px-3 py-2 text-xs text-cream/70">
                  Demo mode: this form is not yet connected to a mailing list, so nothing was sent.
                </p>
              )}
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="border border-cream/15 bg-ink-2/80 p-7 backdrop-blur md:p-10">
              <div>
                <label htmlFor={`${uid}-email`} className="text-sm font-semibold">
                  Email address
                </label>
                <input
                  ref={emailRef}
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={update}
                  aria-invalid={!!error}
                  aria-describedby={error ? `${uid}-email-error` : undefined}
                  placeholder="you@example.com"
                  className={`mt-2 block w-full border-b-2 bg-transparent py-3 text-lg text-cream placeholder:text-cream/35 focus:border-sun focus:outline-none ${
                    error ? 'border-[#ff8a9a]' : 'border-cream/30'
                  }`}
                />
                {error && (
                  <p id={`${uid}-email-error`} className="mt-2 flex items-center gap-2 text-sm text-[#ffb3be]">
                    <CircleAlert className="h-4 w-4" aria-hidden="true" />
                    {error}
                  </p>
                )}
              </div>

              <div className="mt-7">
                <label htmlFor={`${uid}-role`} className="text-sm font-semibold">
                  I’m interested as a
                </label>
                <select
                  id={`${uid}-role`}
                  name="role"
                  value={values.role}
                  onChange={update}
                  className="mt-2 block w-full cursor-pointer border-b-2 border-cream/30 bg-transparent py-3 text-lg text-cream focus:border-sun focus:outline-none [&>option]:text-ink"
                >
                  {site.audiences.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </div>

              {/* Honeypot: hidden from people, catches spam bots */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label>
                  Leave this empty
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} />
                </label>
              </div>

              {status === 'failed' && (
                <p role="alert" className="mt-6 text-sm text-[#ffb3be]">
                  Sorry, something went wrong. Please try again, or email us at {site.email}.
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                className="mt-8 w-full"
                disabled={status === 'submitting'}
                icon={status === 'submitting' ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : 'arrow'}
              >
                {status === 'submitting' ? 'Signing you up…' : 'Keep me updated'}
              </Button>
              <p className="mt-4 text-xs text-cream/60">
                We’ll only email you about Kutitap news.{' '}
                <Link to="/privacy" className="underline underline-offset-2 hover:text-cream">
                  Privacy notice
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
