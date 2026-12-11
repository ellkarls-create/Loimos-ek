import * as React from 'react'
import { cn, formatKr } from '@/lib/utils'
import { categoryLabel, type Bookable } from '@/lib/data'

/* ---------------- Förloppsindikator ---------------- */
export const STEPS = ['Val', 'Detaljer', 'Uppgifter', 'Bokning'] as const

export function Progress({ step }: { step: number }) {
  const done = step > 4
  const pct = done ? 100 : ((step - 0.5) / 4) * 100
  const label = done ? 'Bokningen är klar' : `Steg ${step} av 4 · ${STEPS[step - 1]}`
  const left = done ? '100 %' : step === 4 ? 'Sista steget' : `Kvar: ${STEPS.slice(step).join(', ')}`
  return (
    <div className="w-full max-w-[560px]">
      <div className="flex items-end justify-between gap-4 text-sm">
        <p className="font-bold">{label}</p>
        <p className="text-brown-700">{left}</p>
      </div>
      <div
        role="progressbar"
        aria-label="Bokningens förlopp"
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuenow={done ? 4 : step}
        aria-valuetext={label}
        className="mt-3 h-2 overflow-hidden rounded-full bg-sand-200"
      >
        <div className="h-full rounded-full bg-forest-800 transition-[width]" style={{ width: `${pct}%` }} />
      </div>
      <ol className="mt-3 grid grid-cols-4 text-sm">
        {STEPS.map((s, i) => {
          const n = i + 1
          const isDone = n < step
          const cur = n === step
          return (
            <li key={s} className={cn('flex items-center gap-1.5', isDone || cur ? 'text-forest-800' : 'text-brown-700', cur && 'font-bold')} aria-current={cur ? 'step' : undefined}>
              {isDone && (
                <span className="inline-flex size-4 items-center justify-center rounded-full bg-forest-700" aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" fill="none" stroke="#fbf7ef" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              )}
              {s}
              {isDone && <span className="sr-only"> (klart)</span>}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ---------------- Kort ---------------- */
export function Card({ title, children, className }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('card flex flex-col gap-5 p-6 md:px-8 md:py-7', className)}>
      {title && <h2 className="font-bold">{title}</h2>}
      {children}
    </section>
  )
}

/* ---------------- Räknare ---------------- */
export function Counter({ label, hint, value, onChange, min = 0, max = 12 }: { label: string; hint?: string; value: number; onChange: (n: number) => void; min?: number; max?: number }) {
  const id = React.useId()
  const btn = 'inline-flex size-11 items-center justify-center rounded-full text-xl font-bold disabled:opacity-40'
  return (
    <div className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-sage bg-sand-50 px-4 py-3">
      <div>
        <p id={id} className="text-lg font-bold">{label}</p>
        {hint && <p className="text-sm text-brown-700">{hint}</p>}
      </div>
      <div className="flex items-center gap-3" role="group" aria-labelledby={id}>
        <button type="button" className={cn(btn, 'border-[1.5px] border-forest-800 text-forest-800')} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Minska ${label.toLowerCase()}`}>–</button>
        <output aria-live="polite" className="w-6 text-center text-lg font-bold">{value}</output>
        <button type="button" className={cn(btn, 'bg-forest-800 text-sand-50')} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`Öka ${label.toLowerCase()}`}>+</button>
      </div>
    </div>
  )
}

/* ---------------- Kryssruta / radioknapp som rad ---------------- */
export function OptionRow({ type, name, checked, onChange, title, description, price, invalid, describedBy, inputRef }: {
  type: 'checkbox' | 'radio'; name: string; checked: boolean; onChange: (c: boolean) => void; title: string; description?: React.ReactNode; price?: string; invalid?: boolean; describedBy?: string; inputRef?: React.Ref<HTMLInputElement>
}) {
  return (
    <label className={cn('flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sky-600',
      checked ? 'border-2 border-forest-800 bg-mist' : 'border-sage bg-sand-50 hover:border-forest-800', invalid && 'border-2 border-falu')}>
      <input ref={inputRef} type={type} name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} aria-invalid={invalid || undefined} aria-describedby={describedBy}
        className="size-5 shrink-0 accent-[#2f3e26]" />
      <span className="flex-1">
        <span className="block text-lg font-bold">{title}</span>
        {description && <span className="block text-sm text-brown-700">{description}</span>}
      </span>
      {price && <span className="font-bold">{price}</span>}
    </label>
  )
}

/* ---------------- Textfält ---------------- */
export function Field({ label, error, hint, className, ...props }: React.ComponentProps<'input'> & { label: string; error?: string; hint?: string }) {
  const id = React.useId()
  const describedBy = [error && `${id}-fel`, hint && `${id}-hjalp`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="font-bold">{label}</label>
      <input id={id} aria-invalid={!!error || undefined} aria-describedby={describedBy}
        className={cn('min-h-[52px] rounded-xl border-[1.5px] bg-sand-50 px-4 text-lg', error ? 'border-2 border-falu' : 'border-brown-700/60 focus:border-forest-800')} {...props} />
      {hint && !error && <p id={`${id}-hjalp`} className="text-sm text-brown-700">{hint}</p>}
      {error && <p id={`${id}-fel`} className="text-sm font-medium text-falu"><span aria-hidden="true">⚠ </span>{error}</p>}
    </div>
  )
}

/* ---------------- Sammanfattning ---------------- */
export interface SummaryData {
  bookable: Bookable
  dateLabel: string
  time?: string
  qtyLabel: string
  extras: { name: string; price: number }[]
  total: number
}
export function Summary({ data }: { data: SummaryData }) {
  const { bookable } = data
  return (
    <aside aria-label="Din bokning" className="card flex h-fit flex-col gap-4 p-6 md:sticky md:top-6 md:w-[368px] md:shrink-0">
      <span className="self-start rounded-full bg-sage px-3 py-1 text-[13px] font-semibold text-forest-800">{categoryLabel[bookable.category]}</span>
      <p className="eyebrow">Din bokning</p>
      <h2 className="h3">{bookable.name}</h2>
      <dl className="flex flex-col gap-3 text-[15px]">
        <div className="flex justify-between gap-4"><dt className="text-brown-700">Datum</dt><dd className="text-right">{data.dateLabel}</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-brown-700">Tid</dt><dd className="text-right">{data.time ?? 'Inte vald'}</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-brown-700">Antal</dt><dd className="text-right">{data.qtyLabel}</dd></div>
        <div>
          <dt className="text-brown-700">Tillval</dt>
          <dd>
            {data.extras.length === 0 ? (
              <p className="mt-1">Inga tillval valda</p>
            ) : (
              <ul className="mt-1 flex flex-col gap-1">
                {data.extras.map((e) => (
                  <li key={e.name} className="flex justify-between gap-4"><span>{e.name}</span><span>+ {formatKr(e.price)}</span></li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      </dl>
      <hr className="border-sage" />
      <p className="flex items-center justify-between text-lg font-bold"><span>Totalt</span><span>{formatKr(data.total)}</span></p>
      <p className="text-sm text-brown-700">Inkl. moms · Fri avbokning till 48 h innan</p>
    </aside>
  )
}
