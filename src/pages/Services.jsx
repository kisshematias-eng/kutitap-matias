import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { services } from '../data/services.js'
import { getProgramme } from '../data/programmes.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import PendingNote from '../components/ui/PendingNote.jsx'
import CtaBand from '../components/sections/CtaBand.jsx'

/** Tracks which service section is currently in the reading zone. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const ids = services.map((s) => s.slug)

export default function Services() {
  usePageMeta({
    title: 'Services',
    description:
      'Content creation, personal branding, creator training, talent management, events and accommodation for live streamers and content creators.',
  })
  const active = useActiveSection(ids)

  return (
    <>
      <PageHero
        index="03 / Services"
        eyebrow="What we do"
        title={
          <>
            Support at every stage of a creator’s <em className="text-gold-deep">career.</em>
          </>
        }
        lead="From your first stream to your next big opportunity: six ways Kutitap helps live streamers and content creators grow."
      />

      <div className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
          {/* Sticky in-page navigation */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Services" className="sticky top-28">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">On this page</p>
              <ol className="mt-5 border-l border-ink/15">
                {services.map((s) => {
                  const isActive = active === s.slug
                  return (
                    <li key={s.slug}>
                      <a
                        href={`#${s.slug}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`-ml-px flex items-baseline gap-3 border-l-2 py-2.5 pl-5 text-sm transition-colors ${
                          isActive ? 'border-gold font-bold text-ink' : 'border-transparent text-muted hover:text-ink'
                        }`}
                      >
                        <span className="font-display italic">{s.number}</span>
                        {s.title}
                      </a>
                    </li>
                  )
                })}
              </ol>
              <Button to="/contact" variant="dark" className="mt-10 w-full">
                Enquire
              </Button>
            </nav>
          </aside>

          {/* Service sections */}
          <div className="lg:col-span-9">
            {services.map((s, i) => {
              const Icon = s.icon
              const programme = s.relatedProgramme && getProgramme(s.relatedProgramme)
              return (
                <section
                  key={s.slug}
                  id={s.slug}
                  aria-labelledby={`${s.slug}-title`}
                  className="grid gap-10 border-b border-ink/15 py-16 first:pt-0 last:border-b-0 md:grid-cols-2 md:gap-12 md:py-24"
                >
                  <Reveal className={i % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="flex items-center gap-4">
                      <span className="font-display text-6xl italic leading-none text-gold">{s.number}</span>
                      <span className="flex h-12 w-12 items-center justify-center border border-ink/20">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h2 id={`${s.slug}-title`} className="mt-8 font-display text-4xl tracking-tight md:text-5xl">
                      {s.title}
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-muted">{s.summary}</p>

                    <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">What this covers</h3>
                    <ul className="mt-4 space-y-3">
                      {s.covers.map((c) => (
                        <li key={c} className="flex items-start gap-3">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>

                    {s.pendingDetails && (
                      <PendingNote className="mt-8">formats, schedules, eligibility and any fees for this service.</PendingNote>
                    )}

                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                      <Button to={s.cta.to} variant="primary">
                        {s.cta.label}
                      </Button>
                      {programme && (
                        <Link to={`/programmes/${programme.slug}`} className="group inline-flex items-center gap-2 text-sm font-bold">
                          <span className="link-underline">Related: {programme.name}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </Reveal>
                  <Reveal delay={150} className={i % 2 === 1 ? 'md:order-1' : ''}>
                    <Placeholder tone={['stone', 'ink', 'sun'][i % 3]} label={s.image} />
                  </Reveal>
                </section>
              )
            })}
          </div>
        </div>
      </div>

      <CtaBand
        title="Not sure where to start?"
        text="Tell us where you are in your creator journey and we’ll point you in the right direction."
        primary={{ label: 'Contact us', to: '/contact' }}
        secondary={{ label: 'Explore programmes', to: '/programmes' }}
      />
    </>
  )
}
