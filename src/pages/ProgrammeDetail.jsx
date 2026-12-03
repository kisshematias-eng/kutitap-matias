import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { programmes, programmesIntro } from '../data/programmes.js'
import { services } from '../data/services.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import Button from '../components/ui/Button.jsx'
import Eyebrow from '../components/ui/Eyebrow.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import PendingNote from '../components/ui/PendingNote.jsx'
import Starfield from '../components/ui/Starfield.jsx'
import CtaBand from '../components/sections/CtaBand.jsx'
import NotFound from './NotFound.jsx'

export default function ProgrammeDetail() {
  const { slug } = useParams()
  const index = programmes.findIndex((p) => p.slug === slug)
  const programme = programmes[index]

  usePageMeta({
    title: programme ? programme.name : 'Programme not found',
    description: programme?.description
      ? `${programme.name}: ${programme.description} A Kutitap Collective programme.`
      : `${programme?.name ?? 'Programme'}: a Kutitap Collective programme. ${programmesIntro}`,
  })

  if (!programme) return <NotFound />

  const prev = programmes[(index - 1 + programmes.length) % programmes.length]
  const next = programmes[(index + 1) % programmes.length]
  const related = services.filter((s) => programme.relatedServices.includes(s.slug))

  return (
    <>
      <header className="grain relative overflow-hidden bg-ink pt-36 pb-20 text-cream md:pt-44 md:pb-28">
        <Starfield className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-cream/60">
              <li>
                <Link to="/programmes" className="link-underline hover:text-cream">
                  Programmes
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-cream">
                {programme.name}
              </li>
            </ol>
          </nav>
          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <Eyebrow tone="light">{programme.focus || 'A Kutitap programme'}</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(2.75rem,7.5vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.02em]">
                {programme.name}
              </h1>
            </div>
            <p className="font-display text-[clamp(5rem,12vw,10rem)] italic leading-none text-sun/90 lg:col-span-3 lg:text-right" aria-hidden="true">
              0{index + 1}
            </p>
          </div>
        </div>
      </header>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">About the programme</h2>
              {programme.description ? (
                <>
                  <p className="mt-6 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] tracking-tight">
                    {programme.description}
                  </p>
                  {programme.details?.map((paragraph, i) => (
                    <p key={i} className={`${i === 0 ? 'mt-8' : 'mt-4'} text-lg leading-relaxed text-muted`}>
                      {paragraph}
                    </p>
                  ))}
                </>
              ) : (
                <div className="mt-6 space-y-4">
                  <p className="font-display text-3xl leading-snug">
                    {programme.name} is one of Kutitap Collective’s programmes.
                  </p>
                  <PendingNote>
                    an overview of {programme.name}: who it is for, what participants do, and how to join. These
                    details are not published on the current website.
                  </PendingNote>
                </div>
              )}
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-10 border-l-2 border-gold pl-5 leading-relaxed text-muted">{programmesIntro}</p>
            </Reveal>

            <Reveal delay={200} className="mt-10 flex flex-wrap gap-3">
              {programme.link && (
                <Button href={programme.link.href} variant="dark">
                  {programme.link.label}
                </Button>
              )}
              <Button to={`/contact?topic=programme&programme=${programme.slug}`} variant={programme.link ? 'outline' : 'dark'}>
                Ask about this programme
              </Button>
            </Reveal>

            {programme.online?.length > 0 && (
              <Reveal delay={225} className="mt-14">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                  Find {programme.name} online
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {programme.online.map((o) => (
                    <li key={o.href}>
                      <a
                        href={o.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex border border-ink/25 px-4 py-2 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                      >
                        {o.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {related.length > 0 && (
              <Reveal delay={250} className="mt-14">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">Related service</h2>
                <ul className="mt-4 border-t border-ink/15">
                  {related.map((s) => (
                    <li key={s.slug} className="border-b border-ink/15">
                      <Link to={`/services#${s.slug}`} className="group flex items-center justify-between gap-4 py-5">
                        <span>
                          <span className="block font-display text-2xl">{s.title}</span>
                          <span className="mt-1 block text-sm text-muted">{s.summary}</span>
                        </span>
                        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
            <Placeholder tone="sun" ratio="aspect-[4/5]" label={`${programme.name}: programme photography or logo`} />
          </Reveal>
        </div>
      </section>

      {/* Previous / next programme */}
      <nav aria-label="More programmes" className="grid border-t border-line bg-paper md:grid-cols-2">
        <Link to={`/programmes/${prev.slug}`} className="group flex items-center gap-5 border-b border-line px-5 py-10 transition-colors hover:bg-stone md:border-b-0 md:border-r md:px-12">
          <ArrowLeft className="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          <span>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-muted">Previous</span>
            <span className="font-display text-2xl md:text-3xl">{prev.name}</span>
          </span>
        </Link>
        <Link to={`/programmes/${next.slug}`} className="group flex items-center justify-end gap-5 px-5 py-10 text-right transition-colors hover:bg-stone md:px-12">
          <span>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-muted">Next</span>
            <span className="font-display text-2xl md:text-3xl">{next.name}</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </nav>

      <CtaBand />
    </>
  )
}
