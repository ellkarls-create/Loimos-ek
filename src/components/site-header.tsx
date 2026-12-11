import * as React from 'react'
import { Link } from '@tanstack/react-router'

const sub = [
  { to: '/upplevelsepaket', label: 'Upplevelsepaket', text: 'Färdiga dagar med mat, bastu och aktiviteter' },
  { to: '/aktiviteter', label: 'Aktiviteter', text: 'Kajak, cykel, yoga med mera på ön' },
  { to: '/boende', label: 'Boende', text: 'Camping, lägenhet och tips på ön' },
] as const

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className={open ? 'rotate-180 transition-transform' : 'transition-transform'}>
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = React.useState(false) // undermeny desktop
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const menuRef = React.useRef<HTMLLIElement>(null)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setMobileOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [])

  const linkCls = 'rounded-md py-2 font-medium text-sage hover:text-sand-50'
  const activeProps = { className: 'text-sand-50 underline underline-offset-8' }

  return (
    <header className="bg-forest-800">
      <a href="#innehall" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sand-50 focus:px-4 focus:py-2 focus:font-bold focus:text-forest-800">
        Hoppa till innehållet
      </a>
      <div className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-3 md:px-8 md:py-4">
        <Link to="/" className="text-[2rem] font-medium tracking-tight text-sage" aria-label="Loimos – till startsidan">
          Loimos
        </Link>

        <nav aria-label="Huvudmeny" className="hidden md:block">
          <ul className="flex items-center gap-8">
            <li>
              <Link to="/bastutradgarden" className={linkCls} activeProps={activeProps}>
                Bastuträdgård
              </Link>
            </li>
            <li ref={menuRef} className="relative">
              <button
                type="button"
                className={`${linkCls} inline-flex items-center gap-1.5`}
                aria-expanded={menuOpen}
                aria-controls="undermeny"
                onClick={() => setMenuOpen((o) => !o)}
              >
                Aktiviteter på Loimos <Chevron open={menuOpen} />
              </button>
              {menuOpen && (
                <ul id="undermeny" className="absolute right-0 top-full z-40 mt-2 w-80 rounded-2xl border border-sage bg-sand-50 p-2 shadow-lg">
                  {sub.map((s) => (
                    <li key={s.to}>
                      <Link to={s.to} className="block rounded-xl px-4 py-3 hover:bg-mist" onClick={() => setMenuOpen(false)}>
                        <span className="block font-bold text-brown-900">{s.label}</span>
                        <span className="block text-sm text-brown-700">{s.text}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link to="/boende" hash="hela-garden" className={linkCls}>
                Hyr Loimos
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex size-12 items-center justify-center rounded-full text-sage md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobilmeny"
          aria-label={mobileOpen ? 'Stäng menyn' : 'Öppna menyn'}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobilmeny" aria-label="Huvudmeny" className="border-t border-forest-700 px-5 pb-6 md:hidden">
          <ul className="flex flex-col gap-1 pt-4">
            {[{ to: '/bastutradgarden', label: 'Bastuträdgård' }, ...sub, { to: '/boende', label: 'Hyr Loimos' }].map((l) => (
              <li key={l.label}>
                <Link to={l.to as never} className="block rounded-xl px-3 py-3 text-lg font-medium text-sand-50 hover:bg-forest-700" onClick={() => setMobileOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
