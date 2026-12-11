import * as React from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { bookables, bookings, categoryLabel, findBookable, longDate, shortDate, type Booking, type BookingStatus, type Category } from '@/lib/data'
import { cn, formatKr } from '@/lib/utils'
import { BackButton } from '@/components/blocks'
import { StatusBadge } from '@/components/status-badge'
import { Arrow } from '@/components/ui/button'

export const Route = createFileRoute('/admin/_skyddad/')({
  head: () => ({ meta: [{ title: 'Bokningar – Loimos admin' }] }),
  component: AdminBookings,
})

// Exempeldatan ligger i december 2026. Byt till `new Date()` när riktiga bokningar finns.
const TODAY = '2026-12-11'

type Cat = 'alla' | Category
const cats: { id: Cat; label: string }[] = [{ id: 'alla', label: 'Allt' }, ...(['bastu', 'upplevelsepaket', 'aktivitet', 'boende', 'hela-garden'] as Category[]).map((c) => ({ id: c as Cat, label: categoryLabel[c] }))]

function AdminBookings() {
  const [cat, setCat] = React.useState<Cat>('alla')
  const [when, setWhen] = React.useState<'kommande' | 'idag' | 'tidigare'>('kommande')
  const [query, setQuery] = React.useState('')
  const [status, setStatus] = React.useState<'alla' | BookingStatus>('alla')
  const [picked, setPicked] = React.useState<string[]>([])

  const catOf = (b: Booking) => findBookable(b.slug)!.category
  const options = bookables.filter((b) => cat === 'alla' || b.category === cat)
  const countBy = (c: Cat) => bookings.filter((b) => b.date >= TODAY && (c === 'alla' || catOf(b) === c)).length

  const rows = bookings
    .filter((b) => (when === 'idag' ? b.date === TODAY : when === 'kommande' ? b.date >= TODAY : b.date < TODAY))
    .filter((b) => cat === 'alla' || catOf(b) === cat)
    .filter((b) => picked.length === 0 || picked.includes(b.slug))
    .filter((b) => status === 'alla' || b.status === status)
    .filter((b) => {
      const q = query.trim().toLowerCase()
      return !q || [b.guestName, b.email, b.id, b.company ?? ''].some((s) => s.toLowerCase().includes(q))
    })
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))

  const groups = rows.reduce<Record<string, Booking[]>>((acc, b) => ((acc[b.date] ||= []).push(b), acc), {})
  const todayRows = bookings.filter((b) => b.date === TODAY && b.status !== 'Avbokad')
  const unpaid = bookings.filter((b) => b.status === 'Väntar på betalning')

  const changeCat = (c: Cat) => { setCat(c); setPicked([]) }

  return (
    <>
      <BackButton to="/" label="Tillbaka till webbplatsen" />
      <div>
        <p className="eyebrow">{longDate(TODAY)} 2026</p>
        <h1 className="h2 mt-2">Bokningar</h1>
        <p className="mt-2 text-brown-700">Här ser du vad som är bokat, av vem och när. Öppna en bokning för alla detaljer.</p>
      </div>

      <ul className="grid gap-4 md:grid-cols-3">
        {[['Idag', `${todayRows.length} bokningar`, `${todayRows.reduce((s, b) => s + (parseInt(b.people) || 0), 0)} gäster`], ['Kommande', `${bookings.filter((b) => b.date >= TODAY && b.status !== 'Avbokad').length} bokningar`, 'Från idag och framåt'], ['Väntar på betalning', `${unpaid.length} bokningar`, formatKr(unpaid.reduce((s, b) => s + b.total, 0)) + ' totalt']].map(([l, v, s]) => (
          <li key={l} className="card px-6 py-5"><p className="text-sm text-brown-700">{l}</p><p className="h3 mt-1">{v}</p><p className="mt-1 text-sm text-brown-700">{s}</p></li>
        ))}
      </ul>

      {/* Kategori */}
      <div role="group" aria-label="Kategori" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-sage">
        {cats.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => changeCat(c.id)}
            className={cn('-mb-px flex items-center gap-2 border-b-[3px] pb-3 pt-2 font-bold', cat === c.id ? 'border-forest-800 text-forest-800' : 'border-transparent text-brown-700 hover:text-brown-900')}>
            {c.label}
            <span className={cn('rounded-full px-2 text-sm', cat === c.id ? 'bg-forest-800 text-sand-50' : 'bg-sand-200 text-brown-900')}>{countBy(c.id)}</span>
          </button>
        ))}
      </div>

      {/* Sök och filter */}
      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-wrap items-end gap-4">
        <div className="flex min-w-[260px] flex-1 flex-col gap-2">
          <label htmlFor="sok" className="font-bold">Sök bokning</label>
          <input id="sok" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Namn, e-post eller bokningsnummer" className="min-h-[52px] rounded-xl border-[1.5px] border-brown-700/60 bg-sand-50 px-4 text-lg" />
        </div>
        <div role="group" aria-label="Tidsperiod" className="flex rounded-full border border-sage bg-sand-50 p-1">
          {(['kommande', 'idag', 'tidigare'] as const).map((w) => (
            <button key={w} type="button" aria-pressed={when === w} onClick={() => setWhen(w)} className={cn('min-h-11 rounded-full px-5 font-bold capitalize', when === w ? 'bg-forest-800 text-sand-50' : 'text-brown-900')}>{w}</button>
          ))}
        </div>
        <details className="relative">
          <summary className="flex min-h-[52px] min-w-[240px] cursor-pointer list-none items-center justify-between gap-3 rounded-xl border-[1.5px] border-brown-700/60 bg-sand-50 px-4 text-lg [&::-webkit-details-marker]:hidden">
            <span><span className="block text-xs font-bold uppercase tracking-wide text-brown-700">{cat === 'alla' ? 'Aktivitet eller upplevelse' : categoryLabel[cat as Category]}</span>{picked.length ? `${picked.length} valda` : `Alla (${options.length} st)`}</span>
            <span aria-hidden="true">▾</span>
          </summary>
          <fieldset className="absolute z-20 mt-2 w-80 rounded-2xl border border-sage bg-sand-50 p-2 shadow-lg">
            <legend className="sr-only">Välj vad som ska visas</legend>
            {options.map((o) => {
              const n = bookings.filter((b) => b.slug === o.slug && b.date >= TODAY).length
              return (
                <label key={o.slug} className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-mist">
                  <input type="checkbox" className="size-5 accent-[#2f3e26]" checked={picked.includes(o.slug)} onChange={(e) => setPicked((p) => (e.target.checked ? [...p, o.slug] : p.filter((x) => x !== o.slug)))} />
                  <span className="flex-1">{o.name}</span>
                  <span className="text-sm text-brown-700">{n}</span>
                </label>
              )
            })}
            {picked.length > 0 && <button type="button" className="text-link px-3 py-2" onClick={() => setPicked([])}>Rensa</button>}
          </fieldset>
        </details>
        <div className="flex flex-col gap-2">
          <label htmlFor="status" className="font-bold">Status</label>
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className="min-h-[52px] rounded-xl border-[1.5px] border-brown-700/60 bg-sand-50 px-4 text-lg">
            <option value="alla">Alla statusar</option><option>Bekräftad</option><option>Väntar på betalning</option><option>Avbokad</option>
          </select>
        </div>
      </form>

      {picked.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-brown-700">Filtrerat på:</span>
          {picked.map((p) => (
            <button key={p} type="button" onClick={() => setPicked((x) => x.filter((y) => y !== p))} className="inline-flex items-center gap-2 rounded-full border border-forest-800 bg-mist px-3.5 py-1.5 font-bold text-forest-800">
              {findBookable(p)?.name}<span aria-hidden="true">✕</span><span className="sr-only">(ta bort filter)</span>
            </button>
          ))}
          <button type="button" className="text-link" onClick={() => setPicked([])}>Rensa alla filter</button>
        </div>
      )}

      <p className="sr-only" aria-live="polite">{rows.length} bokningar visas</p>

      {/* Tabell */}
      <div className="overflow-x-auto rounded-2xl border border-sage bg-sand-50">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <caption className="sr-only">Bokningar, sorterade efter datum</caption>
          <thead className="bg-sand-200 text-xs font-bold uppercase tracking-[0.14em]">
            <tr>
              {['Datum och tid', 'Vad', 'Bokad av', 'Antal', 'Status', 'Bokningsnr'].map((h) => <th key={h} scope="col" className="px-6 py-3">{h}</th>)}
              <th scope="col" className="px-6 py-3"><span className="sr-only">Öppna</span></th>
            </tr>
          </thead>
          {Object.keys(groups).length === 0 && (
            <tbody><tr><td colSpan={7} className="px-6 py-10 text-center text-brown-700">Inga bokningar matchar filtren.</td></tr></tbody>
          )}
          {Object.entries(groups).map(([date, list]) => (
            <tbody key={date}>
              <tr className="bg-mist"><th colSpan={7} scope="colgroup" className="px-6 py-2.5 font-bold capitalize">{date === TODAY ? `Idag · ${longDate(date)}` : longDate(date)}</th></tr>
              {list.map((b) => {
                const item = findBookable(b.slug)!
                return (
                  <tr key={b.id} className="border-b border-sage hover:bg-sand-100">
                    <td className="px-6 py-4"><span className="block capitalize">{shortDate(b.date)}</span><span className="text-sm text-brown-700">{b.time}</span></td>
                    <td className={cn('px-6 py-4', b.status === 'Avbokad' && 'opacity-60')}><span className="block font-bold">{item.name}</span><span className="text-sm text-brown-700">{categoryLabel[item.category]}</span></td>
                    <td className="px-6 py-4"><span className="block">{b.guestName}{b.company ? ` · ${b.company}` : ''}</span><span className="text-sm text-brown-700">{b.email}</span></td>
                    <td className="px-6 py-4">{b.people}</td>
                    <td className="px-6 py-4"><StatusBadge status={b.status} /></td>
                    <td className="px-6 py-4 text-sm text-brown-700">{b.id}</td>
                    <td className="px-6 py-4 text-right">
                      <Link to="/admin/bokningar/$id" params={{ id: b.id }} className="text-link">Öppna<span className="sr-only"> bokning {b.id}, {b.guestName}</span> <Arrow /></Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          ))}
        </table>
      </div>
      <p className="text-sm text-brown-700">Visar {rows.length} av {bookings.length} bokningar. Exempeldata – kopplas till en databas senare.</p>
    </>
  )
}
