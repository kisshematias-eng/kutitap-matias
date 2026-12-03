import { Link } from 'react-router-dom'
import Twinkle from './Twinkle.jsx'

/**
 * Wordmark. The original site uses a text logo with the twinkle star;
 * swap in an <img src="/logo.svg"> here if Kutitap supplies an official logo file.
 */
export default function Logo({ tone = 'ink', className = '' }) {
  const text = tone === 'light' ? 'text-cream' : 'text-ink'
  return (
    <Link
      to="/"
      aria-label="Kutitap Collective, home"
      className={`group inline-flex items-center gap-2.5 ${text} ${className}`}
    >
      <Twinkle className="h-6 w-6 text-gold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-90" />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span className="font-display text-2xl font-semibold tracking-tight">Kutitap</span>
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.28em] opacity-80">Collective</span>
      </span>
    </Link>
  )
}
