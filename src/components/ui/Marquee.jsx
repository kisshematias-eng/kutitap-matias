import Twinkle from './Twinkle.jsx'

/** Continuous ticker band. Content is duplicated for a seamless loop; the copy is hidden from screen readers. */
export default function Marquee({ items, className = '' }) {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 pr-8">
          <span className="font-display text-3xl italic md:text-5xl">{item}</span>
          <Twinkle className="h-5 w-5 md:h-7 md:w-7" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
