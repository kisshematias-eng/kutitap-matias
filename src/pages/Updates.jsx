import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { updateCategories, updates } from '../data/updates.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import Eyebrow from '../components/ui/Eyebrow.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import EventsList from '../components/sections/EventsList.jsx'
import UpdateItem from '../components/sections/UpdateItem.jsx'
import NewsletterSignup from '../components/sections/NewsletterSignup.jsx'

export default function Updates() {
  usePageMeta({
    title: 'Events & Updates',
    description: 'Upcoming events, announcements, community activities and programme news from Kutitap Collective.',
  })
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? updates : updates.filter((u) => u.category === category)

  return (
    <>
      <PageHero
        index="05 / Events & Updates"
        eyebrow="Events & updates"
        title={
          <>
            What’s happening at <em className="text-gold-deep">Kutitap.</em>
          </>
        }
        lead="Workshops, meet-ups, announcements and programme news, all in one place."
      />

      {/* Upcoming events */}
      <section aria-labelledby="events-title" className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Upcoming events</Eyebrow>
            <h2 id="events-title" className="mt-6 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] tracking-tight">
              Save the date.
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Activities to learn, network and unwind together. New dates are announced here and to our mailing list
              first.
            </p>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-7 lg:col-start-6">
            <EventsList />
          </Reveal>
        </div>
      </section>

      {/* News & announcements with category filter */}
      <section aria-labelledby="news-title" className="border-t border-line bg-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Latest</Eyebrow>
            <h2 id="news-title" className="mt-6 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] tracking-tight">
              Announcements &amp; programme news.
            </h2>
            <div role="group" aria-label="Filter updates by category" className="mt-8 flex flex-wrap gap-2">
              {updateCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`border px-4 py-2 text-sm font-semibold transition-colors ${
                    category === c ? 'border-ink bg-ink text-cream' : 'border-ink/25 hover:border-ink'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-ink/15" aria-live="polite">
              {visible.map((u) => (
                <UpdateItem key={u.id} update={u} />
              ))}
              {visible.length === 0 && <p className="py-10 text-muted">No updates in this category yet.</p>}
            </div>
          </div>
        </div>
      </section>

      {/* Community activities */}
      <section aria-labelledby="community-title" className="grain relative overflow-hidden bg-ink text-cream">
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Eyebrow tone="light">Community activities</Eyebrow>
              <h2 id="community-title" className="mt-6 font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1] tracking-tight">
                Networking meets <em className="text-sun">tambay.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-cream/75">
                Relaxed and friendly. Through the Weekend Palooza Initiative, creators learn, network and relax
                together.
              </p>
              <Link
                to="/programmes/weekend-palooza-initiative"
                className="group mt-6 inline-flex items-center gap-2 font-bold text-sun"
              >
                <span className="link-underline">Weekend Palooza Initiative</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <Placeholder tone="sun" ratio="aspect-[16/10]" label="Community meet-up: creators chatting and laughing" />
            </Reveal>
            <div className="grid gap-4 md:col-span-5">
              <Reveal delay={120}>
                <Placeholder tone="ink" ratio="aspect-[16/9]" className="border border-cream/15" label="Workshop moment: a creator presenting" />
              </Reveal>
              <Reveal delay={220}>
                <Placeholder tone="stone" ratio="aspect-[16/9]" label="Group photo from a Kutitap event" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </>
  )
}
