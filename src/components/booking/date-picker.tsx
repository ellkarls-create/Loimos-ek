import * as React from 'react'
import { cn } from '@/lib/utils'

const WD = ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön']
const WD_LONG = ['måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag', 'söndag']
const MONTHS = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']

export const toISO = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const fromISO = (s: string) => new Date(s + 'T12:00:00')
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
const mondayOf = (d: Date) => addDays(d, -((d.getDay() + 6) % 7))
export function isoWeek(d: Date) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const day = t.getUTCDay() || 7
  t.setUTCDate(t.getUTCDate() + 4 - day)
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1))
  return Math.ceil(((t.getTime() - y0.getTime()) / 86400000 + 1) / 7)
}
export function dateLabel(iso: string) {
  const d = fromISO(iso)
  return `${WD_LONG[(d.getDay() + 6) % 7]} ${d.getDate()} ${MONTHS[d.getMonth()]}`
}

export type DayState = { kind: 'ledig'; times: number } | { kind: 'fullbokad' } | { kind: 'stangt' } | { kind: 'passerat' }

/** Exempel på tillgänglighet – ersätts av riktig data senare. */
export function availability(iso: string, today: Date): DayState {
  const d = fromISO(iso)
  if (d < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return { kind: 'passerat' }
  const wd = (d.getDay() + 6) % 7
  if (wd === 0 || wd === 1) return { kind: 'stangt' }
  if ((d.getDate() * 7) % 11 === 3) return { kind: 'fullbokad' }
  return { kind: 'ledig', times: (d.getDate() % 3) + 1 }
}

const stateText = (s: DayState) => (s.kind === 'ledig' ? `${s.times} ${s.times === 1 ? 'tid' : 'tider'}` : s.kind === 'fullbokad' ? 'Fullbokat' : s.kind === 'stangt' ? 'Stängt' : 'Passerat')

export function DatePicker({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const today = React.useMemo(() => new Date(), [])
  const [view, setView] = React.useState<'vecka' | 'manad'>('vecka')
  const [anchor, setAnchor] = React.useState(() => fromISO(value))

  const weekStart = mondayOf(anchor)
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const monthStart = new Date(anchor.getFullYear(), anchor.getMonth(), 1)
  const monthDays = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0).getDate()
  const lead = (monthStart.getDay() + 6) % 7

  const move = (dir: 1 | -1) =>
    setAnchor((a) => (view === 'vecka' ? addDays(a, dir * 7) : new Date(a.getFullYear(), a.getMonth() + dir, 1)))

  const heading =
    view === 'vecka'
      ? { title: `Vecka ${isoWeek(weekStart)}`, sub: `${weekDays[0].getDate()} ${weekDays[0].getMonth() !== weekDays[6].getMonth() ? MONTHS[weekDays[0].getMonth()] + ' ' : ''}– ${weekDays[6].getDate()} ${MONTHS[weekDays[6].getMonth()]} ${weekDays[6].getFullYear()}` }
      : { title: `${MONTHS[anchor.getMonth()][0].toUpperCase()}${MONTHS[anchor.getMonth()].slice(1)} ${anchor.getFullYear()}`, sub: 'Lediga dagar är gröna' }

  const navBtn = 'inline-flex size-11 items-center justify-center rounded-full border-[1.5px] border-forest-800 text-forest-800 hover:bg-sand-100'

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button type="button" className={navBtn} onClick={() => move(-1)} aria-label={view === 'vecka' ? 'Föregående vecka' : 'Föregående månad'}>
            <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div aria-live="polite">
            <p className="text-lg font-bold">{heading.title}</p>
            <p className="text-sm text-brown-700">{heading.sub}</p>
          </div>
          <button type="button" className={navBtn} onClick={() => move(1)} aria-label={view === 'vecka' ? 'Nästa vecka' : 'Nästa månad'}>
            <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <div className="flex rounded-full bg-sand-100 p-1" role="group" aria-label="Välj vy">
          {(['vecka', 'manad'] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}
              className={cn('min-h-10 rounded-full px-4 font-bold', view === v ? 'bg-forest-800 text-sand-50' : 'text-brown-900')}>
              {v === 'vecka' ? 'Vecka' : 'Månad'}
            </button>
          ))}
        </div>
      </div>

      {view === 'vecka' ? (
        <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7" aria-label="Dagar i veckan">
          {weekDays.map((d) => {
            const iso = toISO(d)
            const s = availability(iso, today)
            const selected = iso === value
            const ok = s.kind === 'ledig'
            return (
              <li key={iso}>
                <button type="button" disabled={!ok} aria-pressed={selected} onClick={() => onChange(iso)}
                  aria-label={`${dateLabel(iso)}, ${selected ? 'vald' : stateText(s)}`}
                  className={cn('flex h-[104px] w-full flex-col items-center justify-center gap-0.5 rounded-2xl',
                    selected ? 'bg-forest-800 text-sand-50' : ok ? 'bg-mist hover:outline hover:outline-2 hover:outline-forest-800' : s.kind === 'fullbokad' ? 'bg-sand-200 text-brown-700' : 'border-[1.5px] border-dashed border-sand-200 text-brown-700')}>
                  <span className="text-sm">{WD[(d.getDay() + 6) % 7]}</span>
                  <span className={cn('text-2xl font-semibold', !ok && 'line-through opacity-60')}>{d.getDate()}</span>
                  <span className="text-sm">{selected ? 'Vald' : stateText(s)}</span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <div>
          <div className="grid grid-cols-7 gap-1 text-center text-sm text-brown-700" aria-hidden="true">
            {WD.map((w) => <span key={w}>{w}</span>)}
          </div>
          <ul className="mt-2 grid grid-cols-7 gap-1" aria-label="Dagar i månaden">
            {Array.from({ length: lead }).map((_, i) => <li key={`t${i}`} aria-hidden="true" />)}
            {Array.from({ length: monthDays }).map((_, i) => {
              const d = new Date(anchor.getFullYear(), anchor.getMonth(), i + 1)
              const iso = toISO(d)
              const s = availability(iso, today)
              const ok = s.kind === 'ledig'
              const selected = iso === value
              return (
                <li key={iso} className="flex justify-center">
                  <button type="button" disabled={!ok} aria-pressed={selected} onClick={() => onChange(iso)} aria-label={`${dateLabel(iso)}, ${selected ? 'vald' : stateText(s)}`}
                    className={cn('size-11 rounded-full font-bold md:size-12', selected ? 'bg-forest-800 text-sand-50' : ok ? 'bg-mist' : 'font-normal text-brown-700/60 line-through')}>
                    {i + 1}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
