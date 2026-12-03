import { usePageMeta } from '../hooks/usePageMeta.js'
import Button from '../components/ui/Button.jsx'
import Starfield from '../components/ui/Starfield.jsx'

export default function NotFound() {
  usePageMeta({ title: 'Page not found' })
  return (
    <section className="grain relative flex min-h-[80svh] items-center overflow-hidden bg-ink text-cream">
      <Starfield />
      <div className="relative mx-auto max-w-7xl px-5 pt-32 pb-20 md:px-8">
        <p className="font-display text-8xl italic text-sun md:text-9xl">404</p>
        <h1 className="mt-6 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
          This star hasn’t appeared yet.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-cream/75">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/" variant="primary">
            Back to home
          </Button>
          <Button to="/contact" variant="outline-light">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  )
}
