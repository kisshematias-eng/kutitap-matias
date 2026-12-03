import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const variants = {
  // Sun-yellow fill; ink sweeps in on hover
  primary: 'bg-sun text-ink before:bg-ink hover:text-cream',
  // Ink fill; sun sweeps in on hover
  dark: 'bg-ink text-cream before:bg-sun hover:text-ink',
  // Outline for light backgrounds
  outline: 'border border-ink/80 text-ink before:bg-ink hover:text-cream',
  // Outline for dark backgrounds
  'outline-light': 'border border-cream/50 text-cream before:bg-cream hover:text-ink',
}

/**
 * Button / link with a sweep-fill hover.
 * Pass `to` for internal routes, `href` for external links, otherwise renders <button>.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  icon = 'arrow',
  className = '',
  children,
  ...props
}) {
  const base =
    'group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden px-6 py-3.5 text-sm font-bold tracking-wide transition-colors duration-500 ' +
    'before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:before:scale-x-100 ' +
    'disabled:cursor-not-allowed disabled:opacity-60'
  const cls = `${base} ${variants[variant]} ${className}`
  const Icon = href ? ArrowUpRight : ArrowRight
  const iconEl =
    icon === 'arrow' ? (
      <Icon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
    ) : (
      icon || null
    )

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
        {iconEl}
      </Link>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
        {iconEl}
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    )
  }
  return (
    <button className={cls} {...props}>
      {children}
      {iconEl}
    </button>
  )
}
