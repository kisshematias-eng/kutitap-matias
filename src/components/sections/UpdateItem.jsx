import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/** A single announcement / news row. */
export default function UpdateItem({ update, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  return (
    <article className="group border-b border-ink/15 py-7">
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
        {update.category}
        {update.date && (
          <time dateTime={update.date} className="font-medium text-muted">
            {new Date(`${update.date}T00:00:00`).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
        )}
      </p>
      <Heading className="mt-2 font-display text-2xl leading-snug md:text-3xl">{update.title}</Heading>
      <p className="mt-2 max-w-xl leading-relaxed text-muted">{update.body}</p>
      {update.link && (
        <Link to={update.link.to} className="mt-4 inline-flex items-center gap-2 text-sm font-bold">
          <span className="link-underline">{update.link.label}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
    </article>
  )
}
