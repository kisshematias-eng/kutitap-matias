import { ArrowUpRight, Handshake, Mail, Share2 } from 'lucide-react'
import { site } from '../data/site.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import PendingNote from '../components/ui/PendingNote.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import ContactForm from '../components/forms/ContactForm.jsx'

export default function Contact() {
  usePageMeta({
    title: 'Contact',
    description: `Contact Kutitap Collective about creator services, programmes, partnerships and collaborations. Email ${site.email}.`,
  })

  return (
    <>
      <PageHero
        index="06 / Contact"
        eyebrow="Contact"
        title={
          <>
            Let’s make you <em className="text-gold-deep">shine.</em>
          </>
        }
        lead="Questions about our services or programmes, partnership ideas or press enquiries: we’d love to hear from you."
      />

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          {/* Contact details */}
          <aside className="space-y-12 lg:col-span-4">
            <Reveal>
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                <Mail className="h-4 w-4" aria-hidden="true" /> Email
              </h2>
              <a href={`mailto:${site.email}`} className="link-underline mt-3 inline-block font-display text-3xl break-all">
                {site.email}
              </a>
              {site.phone && <p className="mt-3 text-lg">{site.phone}</p>}
              {site.address && <address className="mt-3 not-italic text-muted">{site.address}</address>}
            </Reveal>

            <Reveal delay={100} className="border-t border-ink/15 pt-10">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                <Handshake className="h-4 w-4" aria-hidden="true" /> Partnerships &amp; collaboration
              </h2>
              <p className="mt-3 font-display text-2xl leading-snug">Brands, organisations and partners.</p>
              <p className="mt-3 leading-relaxed text-muted">
                Interested in collaborating with Kutitap or our creators? Choose “Partnership or collaboration” in the
                form, or email us directly.
              </p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent('Partnership enquiry')}`}
                className="group mt-4 inline-flex items-center gap-2 text-sm font-bold"
              >
                <span className="link-underline">Email a partnership enquiry</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>

            <Reveal delay={200} className="border-t border-ink/15 pt-10">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                <Share2 className="h-4 w-4" aria-hidden="true" /> Social media
              </h2>
              {site.socials.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {site.socials.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex border border-ink/25 px-4 py-2 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <PendingNote className="mt-4">
                  links to Kutitap’s official social media accounts. Add them in <code>src/data/site.js</code>.
                </PendingNote>
              )}
            </Reveal>

            <Reveal delay={300} className="border-t border-ink/15 pt-10 text-sm text-muted">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">Registered organisation</h2>
              <ul className="mt-4 space-y-2">
                {site.registrations.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
                      <span className="link-underline">
                        {r.label} · {r.linkLabel}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>

          {/* Form */}
          <Reveal delay={150} className="relative lg:col-span-8">
            <h2 className="sr-only">Send us a message</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
