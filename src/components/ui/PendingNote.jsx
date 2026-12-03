import { PencilLine } from 'lucide-react'

/** Clearly labelled CONTENT PLACEHOLDER for information Kutitap still needs to supply. */
export default function PendingNote({ children, tone = 'light', className = '' }) {
  const colors =
    tone === 'dark' ? 'border-cream/30 text-cream/80' : 'border-ink/25 text-muted'
  return (
    <p className={`flex items-start gap-2.5 border border-dashed px-4 py-3 text-sm ${colors} ${className}`}>
      <PencilLine className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        <strong className="font-bold">Content to be supplied: </strong>
        {children}
      </span>
    </p>
  )
}
