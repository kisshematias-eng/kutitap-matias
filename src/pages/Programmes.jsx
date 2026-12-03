import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { programmes, programmesIntro } from '../data/programmes.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import CtaBand from '../components/sections/CtaBand.jsx'

export default function Programmes() {
  usePageMeta({
    title: 'Programmes',
    description: `${programmesIntro} Izar Connect Institute, Weekend Palooza Initiative, Alliance de GTK, Homing Heroes Mission, Elite Media Mentors Guild and Mother Tony Initiative.`,
  })

  return (
    <>
      <PageHero
        index="04 / Programmes"
        eyebrow="Our programmes"
        title={
          <>
            Many names, <em className="text-gold-deep">one mission.</em>
          </>
        }
        lead={programmesIntro}
      />

      <section aria-label="All programmes" className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <ol className="border-t border-ink/20">
            {programmes.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 60} className="border-b border-ink/20">
                <Link
                  to={`/programmes/${p.slug}`}
                  className="group relative isolate grid grid-cols-12 items-center gap-4 overflow-hidden px-2 py-10 transition-colors duration-500 hover:text-cream focus-visible:text-cream md:px-6 md:py-14"
                >
                  <span
                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="col-span-2 font-display text-xl italic text-gold-deep transition-colors group-hover:text-sun md:col-span-1">
                    0{i + 1}
                  </span>
                  <span className="col-span-10 md:col-span-7">
                    <span className="block font-display text-[clamp(2rem,5vw,4.25rem)] leading-[1] tracking-tight transition-all duration-500 group-hover:italic">
                      {p.name}
                    </span>
                  </span>
                  <span className="col-span-10 col-start-3 text-sm md:col-span-3 md:col-start-auto">
                    {p.description ? (
                      <>
                        <span className="block text-xs font-bold uppercase tracking-[0.2em] text-gold-deep group-hover:text-sun">
                          {p.focus}
                        </span>
                        <span className="mt-1 block leading-relaxed text-muted group-hover:text-cream/80">{p.description}</span>
                      </>
                    ) : (
                      <span className="inline-block border border-dashed border-current/40 px-3 py-1.5 text-xs font-semibold text-muted group-hover:text-cream/80">
                        Programme details coming soon
                      </span>
                    )}
                  </span>
                  <span className="col-span-12 hidden justify-end md:col-span-1 md:flex">
                    <ArrowUpRight className="h-8 w-8 transition-transform duration-500 group-hover:rotate-45 group-hover:text-sun" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Find the right programme for you."
        text="Not sure which programme fits? Tell us a little about yourself and we’ll help."
        primary={{ label: 'Ask about a programme', to: '/contact?topic=programme' }}
        secondary={{ label: 'Get updates', to: '/#newsletter' }}
      />
    </>
  )
}
