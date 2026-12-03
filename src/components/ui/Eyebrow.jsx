import Twinkle from './Twinkle.jsx'

/** Small uppercase label that introduces a section. */
export default function Eyebrow({ children, tone = 'dark', className = '' }) {
  const color = tone === 'light' ? 'text-sun' : 'text-gold-deep'
  return (
    <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] ${color} ${className}`}>
      <Twinkle className="h-3 w-3 text-gold" />
      {children}
    </p>
  )
}
