import { site } from '../data/site.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import PendingNote from '../components/ui/PendingNote.jsx'

export default function Privacy() {
  usePageMeta({ title: 'Privacy notice', description: `How ${site.name} handles your personal information.` })

  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy notice" />
      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-5 py-20 md:px-8">
          <PendingNote>
            Kutitap’s privacy notice. The current website already publishes one at kutitap.org/privacy; carry that
            text over here, reviewed against how the new newsletter and contact forms will store data once a backend
            is connected.
          </PendingNote>
          <p className="mt-10 leading-relaxed text-muted">
            Questions about your data? Email{' '}
            <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-2">
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}
