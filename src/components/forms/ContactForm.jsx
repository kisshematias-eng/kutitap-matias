import { useEffect, useId, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CircleAlert, LoaderCircle, Send } from 'lucide-react'
import { site } from '../../data/site.js'
import { programmes } from '../../data/programmes.js'
import { submitForm } from '../../lib/forms.js'
import { validateContact } from '../../lib/validation.js'
import Button from '../ui/Button.jsx'
import Twinkle from '../ui/Twinkle.jsx'
import Field, { describedBy, inputClass } from './Field.jsx'

export const topics = [
  { value: 'creator', label: 'I’m a creator (services, training or applications)' },
  { value: 'partnership', label: 'Partnership or collaboration' },
  { value: 'brand', label: 'Brand enquiry' },
  { value: 'programme', label: 'A specific programme' },
  { value: 'accommodation', label: 'Accommodation' },
  { value: 'parent', label: 'Parent or guardian enquiry' },
  { value: 'media', label: 'Media or press' },
  { value: 'other', label: 'Something else' },
]

const ORG_TOPICS = ['partnership', 'brand', 'media']
const FIELD_ORDER = ['name', 'email', 'topic', 'message', 'consent']

/**
 * Contact & partnership form with client-side validation.
 * ⚠ BACKEND REQUIRED: connect VITE_CONTACT_ENDPOINT (see src/lib/forms.js).
 */
export default function ContactForm() {
  const uid = useId()
  const [params] = useSearchParams()
  const initialTopic = topics.some((t) => t.value === params.get('topic')) ? params.get('topic') : ''
  const initialProgramme = programmes.find((p) => p.slug === params.get('programme'))

  const [values, setValues] = useState({
    name: '',
    email: '',
    topic: initialTopic,
    organisation: '',
    message: initialProgramme ? `I’d like to know more about ${initialProgramme.name}.\n\n` : '',
    consent: false,
    website: '',
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | failed
  const [demo, setDemo] = useState(false)
  const refs = useRef({})
  const summaryRef = useRef(null)

  // Keep the topic in sync if the query string changes (e.g. clicking another CTA)
  useEffect(() => {
    if (initialTopic) setValues((v) => ({ ...v, topic: initialTopic }))
  }, [initialTopic])

  // After a failed submit, move focus to the error summary (rendered on the next pass)
  const [failedAttempts, setFailedAttempts] = useState(0)
  useEffect(() => {
    if (failedAttempts > 0) summaryRef.current?.focus()
  }, [failedAttempts])

  const id = (name) => `${uid}-${name}`

  const onChange = (e) => {
    const { name, type, value, checked } = e.target
    const next = { ...values, [name]: type === 'checkbox' ? checked : value }
    setValues(next)
    if (touched[name]) setErrors(validateContact(next))
  }

  const onBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validateContact(values))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])))
    if (Object.keys(found).length) {
      setFailedAttempts((n) => n + 1)
      return
    }
    setStatus('submitting')
    try {
      const result = await submitForm('contact', values)
      setDemo(result.demo)
      setStatus('success')
    } catch {
      setStatus('failed')
    }
  }

  const err = (name) => (touched[name] ? errors[name] : undefined)
  const errorList = FIELD_ORDER.filter((f) => touched[f] && errors[f])

  if (status === 'success') {
    return (
      <div role="status" className="border border-ink/15 bg-paper p-8 md:p-12">
        <Twinkle className="h-12 w-12 text-gold animate-twinkle" />
        <h2 className="mt-8 font-display text-4xl">Salamat, {values.name.split(' ')[0]}!</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Thanks for reaching out. We’ll reply to <strong className="text-ink">{values.email}</strong> as soon as we
          can.
        </p>
        {demo && (
          <p className="mt-6 border border-dashed border-ink/30 px-4 py-3 text-sm text-muted">
            Demo mode: this form is not yet connected to an inbox, so your message was not sent. Please email{' '}
            <a className="underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>{' '}
            directly.
          </p>
        )}
        <Button to="/" variant="outline" className="mt-8">
          Back to home
        </Button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="border border-ink/15 bg-paper p-6 sm:p-8 md:p-12" aria-describedby={`${uid}-required`}>
      <p id={`${uid}-required`} className="text-sm text-muted">
        Fields marked <span className="text-gold-deep">*</span> are required.
      </p>

      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 border-l-4 border-berry bg-berry/5 p-5 focus:outline-none">
          <p className="flex items-center gap-2 font-bold text-berry">
            <CircleAlert className="h-5 w-5" aria-hidden="true" />
            Please check {errorList.length === 1 ? 'this field' : `these ${errorList.length} fields`}:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-10 text-sm">
            {errorList.map((f) => (
              <li key={f}>
                <a
                  href={`#${id(f)}`}
                  onClick={(e) => {
                    e.preventDefault()
                    refs.current[f]?.focus()
                  }}
                  className="underline underline-offset-2"
                >
                  {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Field id={id('name')} label="Your name" required error={err('name')}>
          <input
            ref={(el) => (refs.current.name = el)}
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={!!err('name')}
            aria-describedby={describedBy(id('name'), { error: err('name') })}
            className={inputClass(err('name'))}
          />
        </Field>

        <Field id={id('email')} label="Email address" required error={err('email')}>
          <input
            ref={(el) => (refs.current.email = el)}
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={!!err('email')}
            aria-describedby={describedBy(id('email'), { error: err('email') })}
            className={inputClass(err('email'))}
          />
        </Field>

        <Field id={id('topic')} label="What is this about?" required error={err('topic')} className="md:col-span-2">
          <select
            ref={(el) => (refs.current.topic = el)}
            id={id('topic')}
            name="topic"
            value={values.topic}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={!!err('topic')}
            aria-describedby={describedBy(id('topic'), { error: err('topic') })}
            className={`${inputClass(err('topic'))} cursor-pointer`}
          >
            <option value="">Choose a topic…</option>
            {topics.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>

        {ORG_TOPICS.includes(values.topic) && (
          <Field id={id('organisation')} label="Organisation or brand" optional className="md:col-span-2">
            <input
              id={id('organisation')}
              name="organisation"
              type="text"
              autoComplete="organization"
              value={values.organisation}
              onChange={onChange}
              className={inputClass()}
            />
          </Field>
        )}

        <Field
          id={id('message')}
          label="Message"
          required
          hint={`${values.message.trim().length} / 3,000 characters (minimum 20)`}
          error={err('message')}
          className="md:col-span-2"
        >
          <textarea
            ref={(el) => (refs.current.message = el)}
            id={id('message')}
            name="message"
            rows={6}
            value={values.message}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={!!err('message')}
            aria-describedby={describedBy(id('message'), { hint: true, error: err('message') })}
            className={`${inputClass(err('message'))} resize-y`}
          />
        </Field>

        <div className="md:col-span-2">
          <label htmlFor={id('consent')} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <input
              ref={(el) => (refs.current.consent = el)}
              id={id('consent')}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={!!err('consent')}
              aria-describedby={describedBy(id('consent'), { error: err('consent') })}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-ink"
            />
            <span>
              I agree that Kutitap Collective may use these details to reply to my enquiry. See our{' '}
              <Link to="/privacy" className="underline underline-offset-2">
                privacy notice
              </Link>
              . <span className="text-gold-deep" aria-hidden="true">*</span>
            </span>
          </label>
          {err('consent') && (
            <p id={`${id('consent')}-error`} className="mt-2 flex items-center gap-2 text-sm font-medium text-berry">
              <CircleAlert className="h-4 w-4" aria-hidden="true" />
              {err('consent')}
            </p>
          )}
        </div>

        {/* Honeypot */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>
            Leave this empty
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
          </label>
        </div>
      </div>

      {status === 'failed' && (
        <p role="alert" className="mt-8 text-sm font-medium text-berry">
          Sorry, your message couldn’t be sent. Please try again, or email us at{' '}
          <a href={`mailto:${site.email}`} className="underline">
            {site.email}
          </a>
          .
        </p>
      )}

      <Button
        type="submit"
        variant="dark"
        className="mt-10 w-full sm:w-auto"
        disabled={status === 'submitting'}
        icon={
          status === 'submitting' ? (
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )
        }
      >
        {status === 'submitting' ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  )
}
