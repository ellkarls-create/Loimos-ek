import type * as React from 'react'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { bookings, categoryLabel, findBookable, longDate } from '@/lib/data'
import { formatKr } from '@/lib/utils'
import { BackButton } from '@/components/blocks'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/status-badge'

export const Route = createFileRoute('/admin/_skyddad/bokningar/$id')({
  loader: ({ params }) => {
    const booking = bookings.find((b) => b.id === params.id)
    if (!booking) throw notFound()
    return { booking }
  },
  head: ({ params }) => ({ meta: [{ title: `Bokning ${params.id} – Loimos admin` }] }),
  notFoundComponent: () => (
    <div className="flex flex-col items-start gap-4">
      <BackButton to="/admin" label="Tillbaka till bokningar" />
      <h1 className="h2">Bokningen finns inte</h1>
    </div>
  ),
  component: BookingDetail,
})

function Rows({ title, rows }: { title: string; rows: [string, React.ReactNode][] }) {
  return (
    <section className="card px-7 py-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <dl className="mt-3">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1 border-t border-sage py-3 sm:flex-row sm:gap-6">
            <dt className="text-brown-700 sm:w-40 sm:shrink-0">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function BookingDetail() {
  const { booking: b } = Route.useLoaderData()
  const item = findBookable(b.slug)!
  const first = b.guestName.split(' ')[0]
  const created = new Date(b.createdAt)
  return (
    <>
      <BackButton to="/admin" label="Tillbaka till bokningar" />
      <div>
        <p className="eyebrow">Bokning {b.id}</p>
        <div className="mt-2 flex flex-wrap items-center gap-4"><h1 className="h2">{item.name}</h1><StatusBadge status={b.status} /></div>
        <p className="ingress mt-2 first-letter:uppercase">{longDate(b.date)} · {b.time} · {b.people}</p>
      </div>
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex flex-1 flex-col gap-6">
          <Rows title="Bokningen" rows={[
            ['Vad', item.name], ['Typ', categoryLabel[item.category]], ['Datum', <span className="capitalize">{longDate(b.date)}</span>], ['Tid', b.time], ['Antal', b.people],
            ['Tillval', b.extras.length ? b.extras.join(', ') : 'Inga'], ['Totalt', formatKr(b.total)], ['Betalning', b.payment],
            ['Bokad', `${created.toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' })} kl. ${created.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}`],
          ]} />
          <Rows title="Gäst" rows={[
            ['Namn', b.company ? `${b.guestName} · ${b.company}` : b.guestName],
            ['E-post', <a href={`mailto:${b.email}`} className="text-link font-normal">{b.email}</a>],
            ['Telefon', <a href={`tel:${b.phone.replace(/\D/g, '')}`} className="text-link font-normal">{b.phone}</a>],
            ['Meddelande', b.message ? `”${b.message}”` : '–'],
          ]} />
        </div>
        <aside className="flex flex-col gap-6 lg:w-[400px]">
          <section className="card flex flex-col gap-3 px-7 py-6">
            <h2 className="text-xl font-bold">Åtgärder</h2>
            <a href={`mailto:${b.email}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest-800 px-6 font-bold text-sand-50">Mejla {first}</a>
            <a href={`tel:${b.phone.replace(/\D/g, '')}`} className="inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] border-forest-800 bg-sage px-6 font-bold text-forest-800">Ring {first}</a>
            <Button variant="secondary" type="button">Ändra datum eller antal</Button>
            <hr className="border-sage" />
            <Button variant="secondary" type="button" disabled={b.status === 'Avbokad'}>Avboka bokningen</Button>
            <p className="text-sm text-brown-700">Du får bekräfta innan något händer. Gästen får ett mejl och pengarna återbetalas automatiskt.</p>
          </section>
          {b.message && (
            <section className="rounded-[1.5rem] border border-sage bg-mist px-7 py-6">
              <h2 className="text-xl font-bold">Att tänka på</h2>
              <p className="mt-2">{b.message}</p>
            </section>
          )}
        </aside>
      </div>
    </>
  )
}
