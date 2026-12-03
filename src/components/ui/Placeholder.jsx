import { ImageIcon } from 'lucide-react'
import Twinkle from './Twinkle.jsx'

const tones = {
  ink: 'bg-ink-2 text-cream',
  sun: 'bg-sun text-ink',
  stone: 'bg-stone text-ink',
}

/**
 * Art-directed IMAGE PLACEHOLDER.
 * No photography is available from the current site, so these panels mark
 * where real images belong and describe the shot. Replace with:
 *   <img src="/images/…" alt="…" loading="lazy" className="h-full w-full object-cover" />
 */
export default function Placeholder({ label, tone = 'stone', ratio = 'aspect-[4/5]', className = '' }) {
  return (
    <figure
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={`grain relative overflow-hidden ${tones[tone]} ${ratio} ${className}`}
    >
      <div className="hairline-grid absolute inset-0 opacity-[0.07]" aria-hidden="true" />
      <Twinkle className="absolute -right-[12%] -top-[10%] h-[70%] w-[70%] opacity-15 animate-spin-slow" />
      <Twinkle className="absolute bottom-[22%] left-[14%] h-6 w-6 opacity-60 animate-twinkle" />
      <Twinkle
        className="absolute right-[28%] top-[38%] h-3 w-3 opacity-60 animate-twinkle"
        style={{ animationDelay: '1.2s' }}
      />
      <figcaption className="absolute inset-x-0 bottom-0 z-10 flex items-start gap-2 border-t border-current/15 p-4 text-xs leading-snug">
        <ImageIcon className="mt-px h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
        <span>
          <span className="font-bold uppercase tracking-[0.18em]">Image placeholder</span>
          <span className="block opacity-75">{label}</span>
        </span>
      </figcaption>
    </figure>
  )
}
