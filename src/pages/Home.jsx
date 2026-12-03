import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { site } from '../data/site.js'
import { services } from '../data/services.js'
import { programmesIntro } from '../data/programmes.js'
import { updates } from '../data/updates.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import Button from '../components/ui/Button.jsx'
import Eyebrow from '../components/ui/Eyebrow.jsx'
import Marquee from '../components/ui/Marquee.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Starfield from '../components/ui/Starfield.jsx'
import Twinkle from '../components/ui/Twinkle.jsx'
import ServicesIndex from '../components/sections/ServicesIndex.jsx'
import ProgrammesExplorer from '../components/sections/ProgrammesExplorer.jsx'
import EventsList from '../components/sections/EventsList.jsx'
import UpdateItem from '../components/sections/UpdateItem.jsx'
import RegistrationStrip from '../components/sections/RegistrationStrip.jsx'
import CtaBand from '../components/sections/CtaBand.jsx'
import NewsletterSignup from '../components/sections/NewsletterSignup.jsx'

export default function Home() {
  usePageMeta({})

  return (
    <>
      {/* ───────────── HERO: the night sky where every creator twinkles ───────────── */}
      <section className="grain relative flex min-h-[100svh] overflow-hidden bg-ink text-cream">
        <Starfield />
        <div
          className="pointer-events-none absolute -right-[20%] top-1/2 h-[80vmax] w-[80vmax] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(246,201,76,0.16),transparent)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-end px-5 pb-12 pt-32 md:px-8 md:pb-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <Reveal>
                <Eyebrow tone="light">{site.tagline}</Eyebrow>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="mt-8 font-display text-[clamp(3rem,8.4vw,8rem)] font-medium leading-[0.92] tracking-[-0.025em]">
                  Helping Filipino creators build careers that{' '}
                  <em className="relative whitespace-nowrap font-normal text-sun">
                    last.
                    <Twinkle className="absolute -right-[0.45em] -top-[0.1em] h-[0.32em] w-[0.32em] animate-twinkle" />
                  </em>
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/80 md:text-xl">{site.intro}</p>
              </Reveal>
              <Reveal delay={360} className="mt-10 flex flex-wrap gap-3">
                <Button to="/#newsletter" variant="primary">
                  Get updates
                </Button>
                <Button to="/services" variant="outline-light">
                  Our services
                </Button>
              </Reveal>
            </div>

            <Reveal delay={480} className="lg:col-span-3">
              <figure className="border-l border-sun/50 pl-6">
                <blockquote className="font-display text-3xl italic leading-tight text-sun">{site.motto}</blockquote>
                <figcaption className="mt-3 text-sm leading-relaxed text-cream/70">
                  {site.mottoEnglish} {site.meaning}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="mt-16 flex items-center justify-between border-t border-cream/15 pt-6 text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">
            <span>Registered in the Philippines &amp; the UK</span>
            <a href="#intro" className="group inline-flex items-center gap-2 hover:text-cream">
              Scroll
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── TICKER ───────────── */}
      <Marquee items={services.map((s) => s.title)} className="border-b border-ink bg-sun py-5 text-ink" />

      {/* ───────────── INTRO: dictionary entry + about ───────────── */}
      <section id="intro" className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-36 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative border border-ink/15 bg-paper p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-deep">Filipino</p>
              <p className="mt-4 font-display text-6xl tracking-tight md:text-7xl">
                ku·ti·tap
              </p>
              <p className="mt-6 border-t border-ink/15 pt-6 font-display text-2xl italic leading-snug">
                to twinkle.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                We look for the spark in every creator, then give them the skills, support and opportunities to shine.
              </p>
              <Twinkle className="absolute right-8 top-8 h-10 w-10 text-gold animate-twinkle" />
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>About us</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-tight">
                {site.about.heading}
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 text-lg leading-relaxed text-muted">{site.about.paragraphs[0]}</p>
              <p className="mt-5 text-lg leading-relaxed text-muted">{site.about.paragraphs[1]}</p>
            </Reveal>
            <Reveal delay={300} className="mt-10 grid grid-cols-3 border-y border-ink/15">
              {['Train', 'Manage', 'Connect'].map((verb, i) => (
                <div key={verb} className={`py-6 ${i > 0 ? 'border-l border-ink/15 pl-5' : ''}`}>
                  <span className="text-xs font-bold text-gold-deep">0{i + 1}</span>
                  <p className="mt-1 font-display text-2xl md:text-3xl">{verb}</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={400}>
              <Link to="/about" className="group mt-8 inline-flex items-center gap-2 font-bold">
                <span className="link-underline">More about Kutitap</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <RegistrationStrip />

      {/* ───────────── SERVICES ───────────── */}
      <section aria-labelledby="services-title" className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Reveal>
                <Eyebrow>What we do</Eyebrow>
              </Reveal>
              <Reveal delay={100}>
                <h2 id="services-title" className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-tight">
                  Support at every stage of a creator’s career.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <Button to="/services" variant="outline">
                All services
              </Button>
            </Reveal>
          </div>
          <ServicesIndex />
        </div>
      </section>

      {/* ───────────── PROGRAMMES ───────────── */}
      <section aria-labelledby="programmes-title" className="grain relative overflow-hidden bg-ink text-cream">
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
          <div className="mb-14 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow tone="light">Our programmes</Eyebrow>
              </Reveal>
              <Reveal delay={100}>
                <h2 id="programmes-title" className="mt-6 font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1] tracking-tight">
                  Many names, <em className="text-sun">one mission.</em>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200} className="lg:col-span-5 lg:self-end">
              <p className="text-lg leading-relaxed text-cream/75">{programmesIntro}</p>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <ProgrammesExplorer />
          </Reveal>
        </div>
      </section>

      {/* ───────────── EVENTS & UPDATES ───────────── */}
      <section aria-labelledby="updates-title" className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal>
                <Eyebrow>Events &amp; updates</Eyebrow>
              </Reveal>
              <Reveal delay={100}>
                <h2 id="updates-title" className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-tight">
                  On the horizon.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <Button to="/updates" variant="outline">
                All events &amp; updates
              </Button>
            </Reveal>
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-muted">Upcoming events</h3>
              <EventsList limit={3} />
            </Reveal>
            <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-muted">Latest</h3>
              <div className="border-t border-ink/15">
                {updates.slice(0, 3).map((u) => (
                  <UpdateItem key={u.id} update={u} headingLevel={4} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
      <NewsletterSignup />
    </>
  )
}
