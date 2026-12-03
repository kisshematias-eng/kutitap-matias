import Eyebrow from './Eyebrow.jsx'
import Twinkle from './Twinkle.jsx'

/**
 * Editorial page header for inner pages: oversized display type on warm paper,
 * a running index number and a single large twinkle.
 */
export default function PageHero({ index, eyebrow, title, lead, children }) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-paper pt-36 pb-16 md:pt-44 md:pb-24">
      <Twinkle className="pointer-events-none absolute -right-24 top-16 h-[26rem] w-[26rem] text-sun/35 animate-spin-slow md:-right-10" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center justify-between gap-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          {index && (
            <span className="font-display text-sm italic text-muted" aria-hidden="true">
              {index}
            </span>
          )}
        </div>
        <h1 className="mt-8 max-w-5xl font-display text-[clamp(2.75rem,7vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.02em]">
          {title}
        </h1>
        {lead && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{lead}</p>}
        {children}
      </div>
    </header>
  )
}
