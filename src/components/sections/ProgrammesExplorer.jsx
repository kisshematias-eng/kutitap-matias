import { useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { programmes } from '../../data/programmes.js'
import Twinkle from '../ui/Twinkle.jsx'
import PendingNote from '../ui/PendingNote.jsx'

/**
 * Accessible tab interface listing the six programmes on a dark "night sky" panel.
 * Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern).
 */
export default function ProgrammesExplorer() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const baseId = useId()
  const current = programmes[active]

  const focusTab = (index) => {
    const next = (index + programmes.length) % programmes.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      focusTab(active + 1)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      focusTab(active - 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      focusTab(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      focusTab(programmes.length - 1)
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div
        role="tablist"
        aria-label="Kutitap programmes"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="border-t border-cream/15 lg:col-span-7"
      >
        {programmes.map((p, i) => {
          const selected = i === active
          return (
            <button
              key={p.slug}
              ref={(el) => (tabRefs.current[i] = el)}
              id={`${baseId}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`group flex w-full items-baseline gap-5 border-b border-cream/15 py-5 text-left transition-colors duration-300 md:py-6 ${
                selected ? 'text-sun' : 'text-cream/65 hover:text-cream'
              }`}
            >
              <span className="w-7 shrink-0 font-sans text-xs font-bold tracking-widest opacity-70">
                0{i + 1}
              </span>
              <span
                className={`font-display text-2xl tracking-tight transition-transform duration-500 ease-[var(--ease-out-expo)] md:text-4xl ${
                  selected ? 'translate-x-2 italic' : ''
                }`}
              >
                {p.name}
              </span>
              <Twinkle
                className={`ml-auto h-4 w-4 shrink-0 self-center transition-all duration-500 ${
                  selected ? 'scale-100 rotate-45 opacity-100' : 'scale-50 opacity-0'
                }`}
              />
            </button>
          )
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="lg:col-span-5"
      >
        <div key={current.slug} className="relative border border-cream/15 p-7 md:p-10 lg:sticky lg:top-28">
          <span className="font-display text-7xl italic leading-none text-sun/90 md:text-8xl" aria-hidden="true">
            0{active + 1}
          </span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-cream/60">
            {current.focus || 'Programme'}
          </p>
          <h3 className="mt-2 font-display text-3xl leading-tight md:text-4xl">{current.name}</h3>

          {current.description ? (
            <p className="mt-4 text-lg leading-relaxed text-cream/80">{current.description}</p>
          ) : (
            <PendingNote tone="dark" className="mt-5">
              programme description for {current.name}.
            </PendingNote>
          )}

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold">
            <Link to={`/programmes/${current.slug}`} className="group inline-flex items-center gap-2 text-sun">
              <span className="link-underline">Programme page</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            {current.link && (
              <a
                href={current.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-cream"
              >
                <span className="link-underline">{current.link.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
