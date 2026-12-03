import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react'
import { site } from '../../data/site.js'

/** Trust strip: time helping creators + official registrations (PH SEC, UK Companies House). */
export default function RegistrationStrip({ className = '' }) {
  return (
    <section aria-label="Registration" className={`border-y border-ink/15 bg-paper ${className}`}>
      <div className="mx-auto grid max-w-7xl md:grid-cols-3">
        <div className="flex items-center gap-4 border-b border-ink/15 px-5 py-7 md:border-b-0 md:border-r md:px-8">
          <Sparkles className="h-6 w-6 shrink-0 text-gold-deep" aria-hidden="true" />
          <p className="font-display text-xl leading-snug">{site.experience}</p>
        </div>
        {site.registrations.map((r, i) => (
          <a
            key={r.href}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-4 px-5 py-7 transition-colors hover:bg-stone md:px-8 ${
              i === 0 ? 'border-b border-ink/15 md:border-b-0 md:border-r' : ''
            }`}
          >
            <ShieldCheck className="h-6 w-6 shrink-0 text-gold-deep" aria-hidden="true" />
            <span className="flex-1">
              <span className="block font-bold">{r.label}</span>
              <span className="block text-sm text-muted">
                {r.body} · {r.linkLabel}
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
      </div>
    </section>
  )
}
