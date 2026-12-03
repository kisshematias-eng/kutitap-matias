import { CalendarDays, MapPin } from 'lucide-react'
import { events } from '../../data/updates.js'
import Button from '../ui/Button.jsx'
import Twinkle from '../ui/Twinkle.jsx'

const fmt = (iso, opts) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', opts)

/** Upcoming events, or a designed "Abangan!" empty state while none are announced. */
export default function EventsList({ limit }) {
  const today = new Date().toISOString().slice(0, 10)
  const upcoming = events
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, limit)

  if (upcoming.length === 0) {
    return (
      <div className="grain relative overflow-hidden bg-ink p-8 text-cream md:p-12">
        <Twinkle className="absolute -right-10 -top-10 h-52 w-52 text-sun/15 animate-spin-slow" />
        <CalendarDays className="h-7 w-7 text-sun" aria-hidden="true" />
        <p className="mt-8 font-display text-5xl italic text-sun md:text-6xl">Abangan!</p>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/80">
          No upcoming events have been announced yet. Leave your email to hear first about workshops, events and
          meet-ups.
        </p>
        <Button to="/#newsletter" variant="primary" className="mt-8">
          Notify me
        </Button>
      </div>
    )
  }

  return (
    <ul className="border-t border-ink/15">
      {upcoming.map((event) => (
        <li key={event.id} className="grid grid-cols-[5rem_1fr] gap-6 border-b border-ink/15 py-7">
          <time dateTime={event.date} className="text-center">
            <span className="block font-display text-5xl leading-none">{fmt(event.date, { day: 'numeric' })}</span>
            <span className="mt-1 block text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
              {fmt(event.date, { month: 'short', year: 'numeric' })}
            </span>
          </time>
          <div>
            <h3 className="font-display text-2xl">{event.title}</h3>
            {(event.time || event.location) && (
              <p className="mt-1 flex flex-wrap items-center gap-x-4 text-sm text-muted">
                {event.time && <span>{event.time}</span>}
                {event.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {event.location}
                  </span>
                )}
              </p>
            )}
            {event.description && <p className="mt-3 text-muted">{event.description}</p>}
            {event.link && (
              <Button href={event.link.href} variant="outline" className="mt-4 px-4! py-2.5!">
                {event.link.label}
              </Button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
