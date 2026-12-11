import * as React from 'react'
import { Button } from './ui/button'

const KEY = 'loimos-cookies'
type Choice = 'alla' | 'nodvandiga'
const EVENT = 'loimos:cookie-settings'

/** Öppnar cookierutan igen (från länken i sidfoten). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(EVENT))
}

function readChoice(): Choice | null {
  try {
    return (localStorage.getItem(KEY) as Choice | null) ?? null
  } catch {
    return null
  }
}

/**
 * Cookieruta som måste besvaras vid första besöket.
 * "Godkänn alla" och "Endast nödvändiga" är lika tydliga (GDPR).
 */
export function CookieConsent() {
  const [open, setOpen] = React.useState(false)
  const firstButton = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (!readChoice()) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener(EVENT, reopen)
    return () => window.removeEventListener(EVENT, reopen)
  }, [])

  React.useEffect(() => {
    if (open) firstButton.current?.focus()
  }, [open])

  const choose = (c: Choice) => {
    try {
      localStorage.setItem(KEY, c)
    } catch {
      /* privat läge – inget sparas */
    }
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-night/55 p-4 md:p-8">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-rubrik"
        aria-describedby="cookie-text"
        className="w-full max-w-[560px] rounded-[1.5rem] border border-sage bg-sand-50 p-6 shadow-2xl md:p-8"
        onKeyDown={(e) => {
          // håll fokus inne i rutan
          if (e.key !== 'Tab') return
          const els = e.currentTarget.querySelectorAll<HTMLElement>('button, a[href]')
          const first = els[0]
          const last = els[els.length - 1]
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault()
            last.focus()
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault()
            first.focus()
          }
        }}
      >
        <h2 id="cookie-rubrik" className="h3">Vi använder kakor</h2>
        <p id="cookie-text" className="mt-3 text-brown-700">
          Nödvändiga kakor gör att bokningen fungerar. Med ditt godkännande använder vi även kakor för statistik, så att vi kan göra webbplatsen bättre.
          Du kan ändra ditt val när som helst längst ner på sidan.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Button ref={firstButton} onClick={() => choose('alla')}>Godkänn alla</Button>
          <Button onClick={() => choose('nodvandiga')}>Endast nödvändiga</Button>
        </div>
      </div>
    </div>
  )
}
