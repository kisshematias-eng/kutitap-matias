import Twinkle from './Twinkle.jsx'

// Fixed positions so the composition is deliberate (and identical on every render).
const STARS = [
  { x: 6, y: 18, s: 10, d: 0 },
  { x: 14, y: 72, s: 6, d: 1.4 },
  { x: 22, y: 34, s: 4, d: 2.2 },
  { x: 31, y: 88, s: 8, d: 0.6 },
  { x: 41, y: 12, s: 5, d: 2.9 },
  { x: 48, y: 56, s: 4, d: 1.1 },
  { x: 57, y: 24, s: 7, d: 3.3 },
  { x: 63, y: 80, s: 5, d: 0.3 },
  { x: 71, y: 44, s: 12, d: 1.8 },
  { x: 78, y: 10, s: 4, d: 2.5 },
  { x: 84, y: 66, s: 6, d: 0.9 },
  { x: 91, y: 30, s: 9, d: 3.6 },
  { x: 95, y: 86, s: 4, d: 1.6 },
  { x: 36, y: 50, s: 3, d: 2.0 },
  { x: 87, y: 50, s: 3, d: 0.4 },
]

/** Decorative field of twinkling stars ("kutitap" = to twinkle). */
export default function Starfield({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {STARS.map((star, i) => (
        <Twinkle
          key={i}
          className="absolute text-sun animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.s * 2,
            height: star.s * 2,
            animationDelay: `${star.d}s`,
          }}
        />
      ))}
    </div>
  )
}
