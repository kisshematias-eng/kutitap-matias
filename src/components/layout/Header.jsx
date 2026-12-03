import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import Button from '../ui/Button.jsx'
import Twinkle from '../ui/Twinkle.jsx'
import { navigation, site } from '../../data/site.js'

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  const isHome = pathname === '/'
  const onDark = (isHome && !scrolled) || open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname])

  // Lock page scroll and support Escape while the menu is open
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500 ${
          onDark
            ? 'border-b border-transparent bg-transparent text-cream'
            : 'border-b border-line/80 bg-cream/90 text-ink backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
          <Logo tone={onDark ? 'light' : 'ink'} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navigation
                .filter((item) => item.to !== '/')
                .map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `relative py-2 text-sm font-semibold transition-opacity hover:opacity-100 ${
                          isActive ? 'opacity-100' : 'opacity-75'
                        } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 ${
                          isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Button to="/#newsletter" variant={onDark ? 'primary' : 'dark'} className="px-5! py-3!">
                Get updates
              </Button>
            </span>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-current/30 lg:hidden"
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={`grain fixed inset-0 z-40 flex flex-col overflow-hidden bg-ink text-cream transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        inert={!open}
      >
        <Twinkle className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 text-sun/10" />
        <nav aria-label="Mobile" className="relative mt-28 flex-1 overflow-y-auto px-6">
          <ul className="space-y-1">
            {navigation.map((item, i) => (
              <li
                key={item.to}
                className={`transition-all duration-700 ease-[var(--ease-out-expo)] ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
                style={{ transitionDelay: open ? `${80 + i * 55}ms` : '0ms' }}
              >
                <NavLink
                  to={item.to}
                  end={item.end}
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) =>
                    `flex items-baseline gap-4 border-b border-cream/10 py-4 font-display text-4xl sm:text-5xl ${
                      isActive ? 'italic text-sun' : ''
                    }`
                  }
                >
                  <span className="font-sans text-xs font-bold tracking-widest text-cream/50">0{i + 1}</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative border-t border-cream/10 px-6 py-6 text-sm">
          <p className="font-display text-lg italic text-sun">{site.motto}</p>
          <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="mt-1 inline-block text-cream/75 hover:text-cream">
            {site.email}
          </a>
          <Link
            to="/#newsletter"
            tabIndex={open ? 0 : -1}
            className="mt-4 flex w-full items-center justify-center bg-sun px-5 py-3.5 font-bold text-ink sm:hidden"
          >
            Get updates
          </Link>
        </div>
      </div>
    </>
  )
}
