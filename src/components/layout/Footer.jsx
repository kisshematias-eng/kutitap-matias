import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import Button from '../ui/Button.jsx'
import Twinkle from '../ui/Twinkle.jsx'
import { navigation, site } from '../../data/site.js'
import { programmes } from '../../data/programmes.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="grain relative overflow-hidden border-t border-cream/10 bg-ink text-cream">
      {/* Closing statement */}
      <div className="relative mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <div className="grid gap-10 border-b border-cream/15 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] tracking-tight">
              Sa Kutitap, <em className="text-sun">ikaw ang bida.</em>
            </p>
            <p className="mt-4 text-lg text-cream/70">{site.mottoEnglish}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button to="/contact" variant="primary">
              Work with us
            </Button>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              {site.footerLine} {site.motto}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-sun">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-underline text-cream/80 hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-sun">Programmes</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {programmes.map((p) => (
                <li key={p.slug}>
                  <Link to={`/programmes/${p.slug}`} className="link-underline text-cream/80 hover:text-cream">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-sun">Contact</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-cream/80 hover:text-cream">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="link-underline">{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://izarconnect.com/jointinternship/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cream/80 hover:text-cream"
                >
                  <span className="link-underline">Internships with Izar Connect</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-cream/80 hover:text-cream">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream/15 py-8 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>{site.legalLine}</p>
          <p className="flex gap-6">
            <Link to="/privacy" className="link-underline hover:text-cream">
              Privacy notice
            </Link>
            <span>
              © {year} {site.name}
            </span>
          </p>
        </div>
      </div>

      {/* Oversized outlined wordmark */}
      <div className="relative select-none overflow-hidden" aria-hidden="true">
        <p className="text-outline translate-y-[18%] whitespace-nowrap text-center font-display text-[22vw] leading-none">
          Kutitap
        </p>
        <Twinkle className="absolute right-[9%] top-[8%] h-[5vw] w-[5vw] text-sun animate-twinkle" />
      </div>
    </footer>
  )
}
