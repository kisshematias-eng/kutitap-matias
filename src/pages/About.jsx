import { Link } from 'react-router-dom'
import { ArrowRight, UserRound } from 'lucide-react'
import { site } from '../data/site.js'
import { programmes } from '../data/programmes.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import Eyebrow from '../components/ui/Eyebrow.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import PendingNote from '../components/ui/PendingNote.jsx'
import Twinkle from '../components/ui/Twinkle.jsx'
import RegistrationStrip from '../components/sections/RegistrationStrip.jsx'
import CtaBand from '../components/sections/CtaBand.jsx'

const pillars = [
  {
    verb: 'Train',
    text: 'The technical side of streaming, audience engagement, and preparation for media interviews and press conferences.',
    to: '/services#creator-training',
  },
  {
    verb: 'Manage',
    text: 'We help turn your passion into a career: guidance, new opportunities, and a team in your corner at every step.',
    to: '/services#talent-management',
  },
  {
    verb: 'Connect',
    text: 'We connect creators with opportunities, and with each other through activities to learn, network and unwind together.',
    to: '/services#events',
  },
]

const audiences = [
  {
    title: 'Streamers & content creators',
    text: 'Live streamers and content creators, whether you game, perform or entertain.',
    to: '/contact?topic=creator',
    cta: 'Tell us about yourself',
  },
  {
    title: 'Brands & partners',
    text: 'Interested in working with Kutitap or our creators? Partnership and collaboration enquiries are welcome.',
    to: '/contact?topic=partnership',
    cta: 'Start a conversation',
  },
  {
    title: 'Parents & guardians',
    text: 'Questions about our training, programmes or accommodation on behalf of a young creator? We’re happy to help.',
    to: '/contact?topic=parent',
    cta: 'Ask us a question',
  },
]

export default function About() {
  usePageMeta({
    title: 'About us',
    description: site.about.paragraphs[0],
  })

  return (
    <>
      <PageHero index="02 / About" eyebrow="About us" title={site.about.heading} lead={site.about.paragraphs[0]} />

      {/* Story */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <Placeholder tone="ink" label="Kutitap creators and team together, warm and candid" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>Our name</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-tight">
                Kutitap means <em className="text-gold-deep">“to twinkle”.</em> We look for the spark in every creator.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 text-lg leading-relaxed text-muted">
                …then give them the skills, support and opportunities to shine. {site.motto}{' '}
                <span className="italic">{site.mottoEnglish}</span>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission, vision, values */}
      <section aria-labelledby="mvv-title" className="border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <Reveal>
            <Eyebrow>What guides us</Eyebrow>
            <h2 id="mvv-title" className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-tight">
              Mission, vision &amp; values.
            </h2>
          </Reveal>
          <dl className="mt-14 border-t border-ink/15">
            <Reveal className="grid gap-4 border-b border-ink/15 py-10 md:grid-cols-12">
              <dt className="font-display text-2xl italic text-gold-deep md:col-span-3">Mission</dt>
              <dd className="font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-tight md:col-span-9">
                {site.about.mission}
              </dd>
            </Reveal>
            <Reveal className="grid gap-4 border-b border-ink/15 py-10 md:grid-cols-12">
              <dt className="font-display text-2xl italic text-gold-deep md:col-span-3">Vision</dt>
              <dd className="md:col-span-9">
                <PendingNote>Kutitap’s vision statement. It is not published on the current website.</PendingNote>
              </dd>
            </Reveal>
            <Reveal className="grid gap-4 border-b border-ink/15 py-10 md:grid-cols-12">
              <dt className="font-display text-2xl italic text-gold-deep md:col-span-3">Values</dt>
              <dd className="md:col-span-9">
                <PendingNote>Kutitap’s organisational values (for example, three to five short values with a line each).</PendingNote>
              </dd>
            </Reveal>
          </dl>
        </div>
      </section>

      {/* How we help */}
      <section aria-labelledby="help-title" className="grain relative overflow-hidden bg-ink text-cream">
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <Reveal className="max-w-3xl">
            <Eyebrow tone="light">How we help</Eyebrow>
            <h2 id="help-title" className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-tight">
              We train, manage and <em className="text-sun">connect.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/75">{site.intro}</p>
          </Reveal>
          <div className="mt-16 grid border-t border-cream/15 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal
                key={p.verb}
                delay={i * 120}
                className={`py-10 md:px-8 ${i > 0 ? 'border-t border-cream/15 md:border-l md:border-t-0' : 'md:pl-0'}`}
              >
                <span className="font-display text-6xl italic text-sun/90">0{i + 1}</span>
                <h3 className="mt-6 font-display text-4xl">{p.verb}</h3>
                <p className="mt-4 leading-relaxed text-cream/75">{p.text}</p>
                <Link to={p.to} className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-sun">
                  <span className="link-underline">Related service</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community impact */}
      <section aria-labelledby="impact-title" className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Community impact</Eyebrow>
              <h2 id="impact-title" className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-tight">
                Helping creators level up.
              </h2>
            </Reveal>
            <div className="lg:col-span-7">
              <dl className="grid border-t border-ink/15 sm:grid-cols-3">
                {[
                  { k: 'Over a year', v: 'helping creators level up' },
                  { k: String(programmes.length), v: 'programmes, one team' },
                  { k: '2', v: 'countries of registration: the Philippines and the UK' },
                ].map((s, i) => (
                  <Reveal
                    key={s.v}
                    delay={i * 100}
                    className={`py-8 sm:px-6 ${i > 0 ? 'border-t border-ink/15 sm:border-l sm:border-t-0' : 'sm:pl-0'}`}
                  >
                    <dt className="font-display text-5xl tracking-tight">{s.k}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted">{s.v}</dd>
                  </Reveal>
                ))}
              </dl>
              <Reveal delay={300}>
                <PendingNote className="mt-6">
                  verified impact figures and stories (for example creators trained, events held or opportunities
                  secured). We only publish numbers Kutitap can stand behind.
                </PendingNote>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section aria-labelledby="audiences-title" className="border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <Reveal>
            <Eyebrow>Who we work with</Eyebrow>
            <h2 id="audiences-title" className="mt-6 max-w-3xl font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-tight">
              A partner for creators, and the people around them.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-ink/15 md:grid-cols-3">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 100} className="group flex flex-col bg-paper p-8 transition-colors duration-500 hover:bg-sun md:p-10">
                <Twinkle className="h-6 w-6 text-gold transition-transform duration-700 group-hover:rotate-90 group-hover:text-ink" />
                <h3 className="mt-8 font-display text-3xl">{a.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted group-hover:text-ink">{a.text}</p>
                <Link to={a.to} className="mt-8 inline-flex items-center gap-2 text-sm font-bold">
                  <span className="link-underline">{a.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* People */}
      <section aria-labelledby="team-title" className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Eyebrow>The people behind Kutitap</Eyebrow>
              <h2 id="team-title" className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-tight">
                A team in your corner.
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5">
              <PendingNote>
                names, roles, photos and short bios for the Kutitap team. None are published on the current website.
              </PendingNote>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n, i) => (
              <Reveal as="li" key={n} delay={i * 80}>
                <div className="grain relative flex aspect-[4/5] items-center justify-center bg-stone text-ink/30">
                  <UserRound className="h-16 w-16" aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-xl">Team member {n}</p>
                <p className="text-sm text-muted">Name and role to be supplied</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <RegistrationStrip />
      <CtaBand
        title="Let’s grow together."
        text="Whether you’re a creator, a brand or a partner, we’d love to hear from you."
        primary={{ label: 'Get in touch', to: '/contact' }}
        secondary={{ label: 'Explore programmes', to: '/programmes' }}
      />
    </>
  )
}
