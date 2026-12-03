import Button from '../ui/Button.jsx'
import Twinkle from '../ui/Twinkle.jsx'

/** Full-width sun-yellow call to action. */
export default function CtaBand({
  title = 'Want to be our next creator?',
  text = 'Get updates on applications, or tell us about yourself today.',
  primary = { label: 'Get application updates', to: '/#newsletter' },
  secondary = { label: 'Contact us', to: '/contact?topic=creator' },
}) {
  return (
    <section className="relative overflow-hidden bg-sun text-ink">
      <Twinkle className="pointer-events-none absolute -left-16 -bottom-24 h-80 w-80 text-ink/[0.07] animate-spin-slow" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-5 py-20 md:px-8 md:py-28 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] tracking-tight">{title}</h2>
          <p className="mt-5 text-lg text-ink/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to={primary.to} variant="dark">
            {primary.label}
          </Button>
          {secondary && (
            <Button to={secondary.to} variant="outline">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
