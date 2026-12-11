import * as React from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { bookables, extras as allExtras, findBookable } from '@/lib/data'
import { formatKr } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { BackButton } from '@/components/blocks'
import { Card, Counter, Field, OptionRow, Progress, Summary, type SummaryData } from '@/components/booking/parts'
import { DatePicker, availability, dateLabel, toISO } from '@/components/booking/date-picker'

type Search = { tjanst: string; steg?: number }

export const Route = createFileRoute('/_site/boka')({
  validateSearch: (s: Record<string, unknown>): Search => {
    const steg = Number(s.steg)
    return {
      tjanst: typeof s.tjanst === 'string' && findBookable(s.tjanst) ? s.tjanst : 'vedeldade-bastun',
      steg: steg >= 1 && steg <= 5 ? steg : undefined,
    }
  },
  head: () => ({ meta: [{ title: 'Boka – Loimos' }, { name: 'robots', content: 'noindex' }] }),
  component: Booking,
})

const plural: Record<string, string> = { cykel: 'cyklar', kajak: 'kajaker', natt: 'nätter', tillfälle: 'tillfällen', 'person och dygn': 'personer' }
const backTo: Record<string, string> = { bastu: '/bastutradgarden', upplevelsepaket: '/upplevelsepaket', aktivitet: '/aktiviteter', boende: '/boende', 'hela-garden': '/boende' }
const backLabel: Record<string, string> = { bastu: 'Tillbaka till bastuträdgården', upplevelsepaket: 'Tillbaka till paketet', aktivitet: 'Tillbaka till aktiviteter', boende: 'Tillbaka till boende', 'hela-garden': 'Tillbaka till boende' }

function firstFreeDate() {
  const d = new Date()
  for (let i = 0; i < 60; i++) {
    const iso = toISO(d)
    if (availability(iso, new Date()).kind === 'ledig') return iso
    d.setDate(d.getDate() + 1)
  }
  return toISO(new Date())
}

function Booking() {
  const { tjanst, steg = 1 } = Route.useSearch()
  const navigate = useNavigate({ from: Route.fullPath })
  const bookable = findBookable(tjanst) ?? bookables[0]
  const perPerson = bookable.unit === 'person'
  const headingRef = React.useRef<HTMLHeadingElement>(null)

  // Bokningens tillstånd (lever kvar mellan stegen)
  const [date, setDate] = React.useState(firstFreeDate)
  const [time, setTime] = React.useState<string | undefined>(bookable.times.find((t) => t.left > 0)?.time)
  const [adults, setAdults] = React.useState(2)
  const [children, setChildren] = React.useState(0)
  const [chosen, setChosen] = React.useState<string[]>([])
  const [message, setMessage] = React.useState('')
  const [form, setForm] = React.useState({ first: '', last: '', email: '', phone: '' })
  const [errors, setErrors] = React.useState<Partial<Record<keyof typeof form, string>>>({})
  const [payment, setPayment] = React.useState('Kort')
  const [terms, setTerms] = React.useState(false)
  const [termsError, setTermsError] = React.useState(false)
  const termsRef = React.useRef<HTMLInputElement>(null)
  const [bookingNo] = React.useState(() => `LOI-${String(Math.floor(1000 + Math.random() * 9000))}`)

  const go = (n: number) => navigate({ search: { tjanst, steg: n } })
  React.useEffect(() => { headingRef.current?.focus() }, [steg])

  const persons = adults + children
  const basePrice = bookable.price ?? 0
  const base = perPerson ? adults * basePrice + children * Math.round(basePrice / 2) : adults * basePrice
  const extraLines = allExtras.filter((e) => chosen.includes(e.id)).map((e) => ({ name: `${e.name} × ${persons}`, price: e.price * persons }))
  const total = base + extraLines.reduce((s, e) => s + e.price, 0)
  const qtyLabel = perPerson ? `${adults} vuxna${children ? `, ${children} barn` : ''}` : `${adults} ${plural[bookable.unit] ?? 'st'}`
  const summary: SummaryData = { bookable, dateLabel: dateLabel(date), time, qtyLabel, extras: extraLines, total }

  const titles = ['Välj dag, tid och antal', 'Tillval och önskemål', 'Dina uppgifter', 'Granska och boka', `Tack${form.first ? ', ' + form.first : ''}! Din bokning är bekräftad`]
  const backBtn =
    steg === 1 ? <BackButton to={backTo[bookable.category]} label={backLabel[bookable.category]} /> :
    steg <= 4 ? <BackButton onClick={() => go(steg - 1)} label={['', '', 'Tillbaka till val', 'Tillbaka till detaljer', 'Tillbaka till uppgifter'][steg]} /> : null

  const validate = () => {
    const e: typeof errors = {}
    if (!form.first.trim()) e.first = 'Skriv ditt förnamn'
    if (!form.last.trim()) e.last = 'Skriv ditt efternamn'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Ange en e-postadress i formatet namn@exempel.se'
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Ange ett mobilnummer med 10 siffror, t.ex. 070-123 45 67'
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      document.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus()
      return false
    }
    return true
  }

  if (bookable.price === null) {
    return (
      <div className="container-loimos flex flex-col items-start gap-6 py-16">
        <BackButton to="/boende" label="Tillbaka till boende" />
        <h1 className="h2">{bookable.name}</h1>
        <p className="ingress max-w-[640px]">{bookable.description} Priset sätter vi tillsammans – mejla eller ring oss så återkommer vi inom ett dygn.</p>
        <a href="mailto:hej@loimos.se?subject=Hyra hela gården" className="inline-flex min-h-12 items-center rounded-full bg-forest-800 px-6 font-bold text-sand-50">Skicka förfrågan</a>
      </div>
    )
  }

  return (
    <div className="bg-sand-100 py-8 md:pb-16">
      <div className="container-loimos flex flex-col gap-6">
        {backBtn && <div className="pt-0">{backBtn}</div>}
        <Progress step={steg} />
        <h1 ref={headingRef} tabIndex={-1} className="h2 outline-none">{titles[steg - 1]}</h1>

        <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-10">
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            {steg === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); if (time) go(2) }} className="flex flex-col gap-5">
                <Card>
                  <DatePicker value={date} onChange={setDate} />
                  <hr className="border-sage" />
                  <fieldset className="flex flex-col gap-3">
                    <legend className="mb-3 font-bold">Tider {dateLabel(date)}</legend>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {bookable.times.map((t) => {
                        const full = t.left === 0
                        const sel = time === t.time
                        return (
                          <label key={t.time} className={`flex cursor-pointer flex-col gap-1 rounded-2xl p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-sky-600 ${sel ? 'bg-forest-800 text-sand-50' : full ? 'cursor-not-allowed bg-sand-200 text-brown-700' : 'border-[1.5px] border-brown-700/40 bg-sand-50'}`}>
                            <input type="radio" name="tid" value={t.time} checked={sel} disabled={full} onChange={() => setTime(t.time)} className="sr-only" />
                            <span className={`text-lg font-bold ${full ? 'line-through opacity-60' : ''}`}>{t.time}</span>
                            <span className="text-sm">{full ? 'Fullbokat' : `${t.left} platser kvar`}</span>
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>
                  <hr className="border-sage" />
                  <fieldset>
                    <legend className="mb-3 font-bold">Antal</legend>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      {perPerson ? (
                        <>
                          <Counter label="Vuxna" hint="13 år och äldre" value={adults} onChange={setAdults} min={1} />
                          <Counter label="Barn" hint="3–12 år · halva priset" value={children} onChange={setChildren} />
                        </>
                      ) : (
                        <Counter label={`Antal ${plural[bookable.unit] ?? ''}`} value={adults} onChange={setAdults} min={1} max={10} />
                      )}
                    </div>
                  </fieldset>
                </Card>
                <div className="flex justify-end"><Button type="submit" arrow disabled={!time}>Fortsätt till detaljer</Button></div>
              </form>
            )}

            {steg === 2 && (
              <form onSubmit={(e) => { e.preventDefault(); go(3) }} className="flex flex-col gap-5">
                <Card>
                  <fieldset className="flex flex-col gap-3">
                    <legend className="mb-3 font-bold">Tillval <span className="font-normal text-brown-700">(kostar extra)</span></legend>
                    {allExtras.map((x) => (
                      <OptionRow key={x.id} type="checkbox" name="tillval" checked={chosen.includes(x.id)} onChange={(c) => setChosen((s) => (c ? [...s, x.id] : s.filter((i) => i !== x.id)))}
                        title={x.name} description={x.description} price={`+ ${x.price} kr / person`} />
                    ))}
                  </fieldset>
                  <hr className="border-sage" />
                  <div className="flex flex-col gap-2">
                    <label htmlFor="meddelande" className="font-bold">Meddelande till oss <span className="font-normal text-brown-700">(valfritt)</span></label>
                    <textarea id="meddelande" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Allergier, önskemål eller något att fira" className="rounded-xl border-[1.5px] border-brown-700/60 bg-sand-50 p-4 text-lg" />
                  </div>
                </Card>
                <div className="flex justify-between gap-3">
                  <Button type="button" variant="secondary" onClick={() => go(1)}>Tillbaka</Button>
                  <Button type="submit" arrow>Fortsätt till uppgifter</Button>
                </div>
              </form>
            )}

            {steg === 3 && (
              <form noValidate onSubmit={(e) => { e.preventDefault(); if (validate()) go(4) }} className="flex flex-col gap-5">
                {Object.keys(errors).length > 0 && (
                  <div role="alert" className="rounded-xl border-l-4 border-falu bg-sand-50 p-4">
                    <p className="font-bold">Några uppgifter saknas</p>
                    <p className="text-sm text-brown-700">Rätta fälten som är markerade nedan.</p>
                  </div>
                )}
                <Card>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {([['first', 'Förnamn', 'text', 'given-name'], ['last', 'Efternamn', 'text', 'family-name'], ['email', 'E-post', 'email', 'email'], ['phone', 'Telefon', 'tel', 'tel']] as const).map(([k, l, type, ac]) => (
                      <Field key={k} name={k} label={l} type={type} autoComplete={ac} required value={form[k]} error={errors[k]}
                        hint={k === 'email' ? 'Hit skickar vi bekräftelsen.' : undefined}
                        onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))} />
                    ))}
                  </div>
                  <p className="text-sm text-brown-700">Alla fält är obligatoriska.</p>
                </Card>
                <div className="flex justify-between gap-3">
                  <Button type="button" variant="secondary" onClick={() => go(2)}>Tillbaka</Button>
                  <Button type="submit" arrow>Fortsätt till bokning</Button>
                </div>
              </form>
            )}

            {steg === 4 && (
              <form onSubmit={(e) => { e.preventDefault(); if (!terms) { setTermsError(true); termsRef.current?.focus(); return } go(5) }} className="flex flex-col gap-5">
                <Card className="gap-0 py-2 md:py-2">
                  <dl>
                    {[['Datum och tid', `${dateLabel(date)} · ${time}`, 1], ['Antal och tillval', [qtyLabel, ...extraLines.map((e) => `${e.name} (+ ${formatKr(e.price)})`)].join(' · '), 2], ['Kontakt', `${form.first} ${form.last} · ${form.email} · ${form.phone}`, 3]].map(([k, v, s], i) => (
                      <div key={k as string} className={`flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:gap-4 ${i < 2 ? 'border-b border-sage' : ''}`}>
                        <dt className="text-brown-700 sm:w-40">{k}</dt>
                        <dd className="flex-1">{v}</dd>
                        <dd><button type="button" className="text-link" onClick={() => go(s as number)}>Ändra<span className="sr-only"> {String(k).toLowerCase()}</span></button></dd>
                      </div>
                    ))}
                  </dl>
                </Card>
                <Card>
                  <fieldset>
                    <legend className="mb-3 font-bold">Betalsätt</legend>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {[['Kort', 'Visa, Mastercard'], ['Swish', 'Betala i appen'], ['Faktura', 'För företag']].map(([p, d]) => (
                        <OptionRow key={p} type="radio" name="betalsatt" checked={payment === p} onChange={() => setPayment(p)} title={p} description={d} />
                      ))}
                    </div>
                  </fieldset>
                </Card>
                <OptionRow type="checkbox" name="villkor" inputRef={termsRef} checked={terms} invalid={termsError && !terms} describedBy="villkor-hjalp"
                  onChange={(c) => { setTerms(c); if (c) setTermsError(false) }}
                  title="Jag godkänner bokningsvillkoren (obligatoriskt)"
                  description={<a href="/villkor" target="_blank" rel="noreferrer" className="underline">Läs bokningsvillkoren och avbokningsreglerna – öppnas i nytt fönster</a>} />
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between gap-3">
                    <Button type="button" variant="secondary" onClick={() => go(3)}>Tillbaka</Button>
                    <Button type="submit" arrow aria-disabled={!terms}>Bekräfta bokning</Button>
                  </div>
                  {!terms && (
                    <p id="villkor-hjalp" className={`text-right text-sm ${termsError ? 'font-medium text-falu' : 'text-brown-700'}`} role={termsError ? 'alert' : undefined}>
                      {termsError ? '⚠ ' : 'ⓘ '}Godkänn bokningsvillkoren för att kunna boka.
                    </p>
                  )}
                </div>
              </form>
            )}

            {steg === 5 && (
              <div className="flex flex-col gap-5">
                <Card>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-14 items-center justify-center rounded-full bg-forest-800" aria-hidden="true">
                      <svg width="28" height="28" viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" fill="none" stroke="#fbf7ef" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                    <div>
                      <p className="text-lg font-bold">Bokningsnummer {bookingNo}</p>
                      <p className="text-brown-700">En bekräftelse har skickats till {form.email || 'din e-post'}.</p>
                    </div>
                  </div>
                  <hr className="border-sage" />
                  <dl className="flex flex-col gap-3">
                    {[['Resa hit', 'Ta färjan från Norrfjärden – cirka 45 minuter. Var på plats 15 minuter innan.'], ['Ta med', chosen.includes('handduk') ? 'Badkläder och vattenflaska. Din hyrda handduk och badrock ligger redo vid bastun.' : 'Badkläder, handduk och vattenflaska.'], ['Ändra eller avboka', 'Fritt fram till 48 timmar innan via länken i mejlet.']].map(([k, v]) => (
                      <div key={k} className="flex flex-col gap-1 sm:flex-row sm:gap-4"><dt className="font-bold sm:w-40">{k}</dt><dd className="flex-1 text-brown-700">{v}</dd></div>
                    ))}
                  </dl>
                </Card>
                <div className="flex flex-wrap gap-3">
                  <Button type="button" variant="secondary">Lägg till i kalendern</Button>
                  <Link to="/" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest-800 px-6 font-bold text-sand-50">Till startsidan</Link>
                </div>
              </div>
            )}
          </div>

          <Summary data={summary} />
        </div>
      </div>
    </div>
  )
}
