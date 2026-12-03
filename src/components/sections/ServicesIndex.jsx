import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../../data/services.js'
import Reveal from '../ui/Reveal.jsx'

/**
 * Editorial "table of contents" of services. Each row is a link to its section on
 * the Services page; a sun-yellow wash rises behind the row on hover/focus.
 */
export default function ServicesIndex() {
  return (
    <ol className="border-t border-ink/15">
      {services.map((service, i) => {
        const Icon = service.icon
        return (
          <Reveal as="li" key={service.slug} delay={i * 60} className="border-b border-ink/15">
            <Link
              to={`/services#${service.slug}`}
              className="group relative isolate grid grid-cols-12 items-center gap-x-4 gap-y-3 overflow-hidden px-1 py-7 md:py-9"
            >
              <span
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-sun transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                aria-hidden="true"
              />
              <span className="col-span-2 font-display text-lg italic text-gold-deep transition-colors group-hover:text-ink md:col-span-1 md:pl-4">
                {service.number}
              </span>
              <span className="col-span-10 flex items-center gap-4 md:col-span-5">
                <Icon
                  className="hidden h-6 w-6 shrink-0 -translate-x-3 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block"
                  aria-hidden="true"
                />
                <span className="font-display text-3xl tracking-tight transition-transform duration-500 ease-[var(--ease-out-expo)] md:-ml-10 md:text-5xl md:group-hover:ml-0 md:group-hover:italic">
                  {service.title}
                </span>
              </span>
              <span className="col-span-10 col-start-3 text-sm leading-relaxed text-muted transition-colors group-hover:text-ink md:col-span-5 md:col-start-auto md:text-base">
                {service.summary}
              </span>
              <span className="col-span-12 hidden justify-end md:col-span-1 md:flex md:pr-4">
                <ArrowUpRight
                  className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        )
      })}
    </ol>
  )
}
