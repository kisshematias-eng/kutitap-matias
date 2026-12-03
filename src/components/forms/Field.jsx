import { CircleAlert } from 'lucide-react'

/** Labelled form field wrapper with accessible hint + error wiring. */
export default function Field({ id, label, required, optional, hint, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-sm font-bold">
        <span>
          {label}
          {required && (
            <span className="text-gold-deep" aria-hidden="true">
              {' '}*
            </span>
          )}
        </span>
        {optional && <span className="text-xs font-medium text-muted">Optional</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-sm font-medium text-berry">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export const inputClass = (error) =>
  `mt-2 block w-full border-b-2 bg-transparent py-3 text-base text-ink placeholder:text-muted/60 transition-colors focus:outline-none ${
    error ? 'border-berry focus:border-berry' : 'border-ink/25 focus:border-gold'
  }`

export const describedBy = (id, { hint, error }) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
