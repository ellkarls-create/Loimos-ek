import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/utils'
import { Arrow } from './ui/button'

/* ---------- Kullövergång (samma som Figma-komponenten) ---------- */
export function Hills({ top, back, front, pines = true, className }: { top: string; back: string; front: string; pines?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className={cn('block h-14 w-full md:h-[120px]', className)} style={{ background: top }}>
      <path d="M0 70 C 180 30, 360 34, 540 62 S 900 20, 1100 48 S 1340 40, 1440 30 V120 H0Z" fill={back} />
      {pines && (
        <g fill="#3e5132" opacity=".55">
          <path d="M1180 52l10 -28 10 28z" />
          <path d="M1196 50l8 -22 8 22z" />
          <path d="M210 64l9 -24 9 24z" />
          <path d="M226 62l7 -18 7 18z" />
        </g>
      )}
      <path d="M0 96 C 240 64, 460 70, 720 92 S 1150 62, 1440 82 V120 H0Z" fill={front} />
    </svg>
  )
}
export const C = {
  sand50: '#fbf7ef', sand100: '#f6efe2', sage: '#d6ddc4', meny: '#b2c29b', forest800: '#2f3e26', mist: '#e6ebdb',
}

/* ---------- Sektionsrubrik ---------- */
export function SectionHeading({ eyebrow, title, intro, center, as: H = 'h2', className, tone = 'dark' }: {
  eyebrow: string; title: string; intro?: string; center?: boolean; as?: 'h1' | 'h2'; className?: string; tone?: 'dark' | 'light'
}) {
  return (
    <div className={cn('flex max-w-[720px] flex-col gap-4', center && 'mx-auto items-center text-center', className)}>
      <p className={cn('eyebrow', tone === 'light' && 'text-meny')}>{eyebrow}</p>
      <H className={cn(H === 'h1' ? 'h-display' : 'h2', tone === 'light' && 'text-sand-50')}>{title}</H>
      {intro && <p className={cn('ingress', tone === 'light' && 'text-sand-100')}>{intro}</p>}
    </div>
  )
}

/* ---------- Bild eller platshållare ---------- */
export function Picture({ src, alt, label, className }: { src?: string; alt?: string; label?: string; className?: string }) {
  if (src) return <img src={src} alt={alt ?? ''} loading="lazy" className={cn('h-full w-full object-cover', className)} />
  return (
    <div role="img" aria-label={label ?? 'Bild kommer'} className={cn('flex h-full w-full items-end bg-[repeating-linear-gradient(135deg,#ece2cf_0_12px,#f6efe2_12px_24px)] p-3', className)}>
      {label && <span className="rounded-full bg-sand-50/90 px-3 py-1 text-xs text-brown-700">{label}</span>}
    </div>
  )
}

/* ---------- Länk som ser ut som knapp ---------- */
const btnCls = {
  primary: 'bg-forest-800 text-sand-50 hover:bg-forest-700',
  secondary: 'border-[1.5px] border-forest-800 bg-sage text-forest-800 hover:bg-meny',
  light: 'bg-sand-50 text-forest-800 hover:bg-sand-100',
}
export function ButtonLink({ to, hash, search, children, variant = 'primary', arrow = true, className }: {
  to: string; hash?: string; search?: Record<string, string>; children: React.ReactNode; variant?: keyof typeof btnCls; arrow?: boolean; className?: string
}) {
  return (
    <Link to={to as never} hash={hash} search={search as never} className={cn('inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold transition-colors', btnCls[variant], className)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  )
}

/* ---------- Tillbakaknapp: säger alltid vart den leder ---------- */
export function BackButton({ to, label, onClick }: { to?: string; label: string; onClick?: () => void }) {
  const cls = 'inline-flex min-h-11 items-center gap-2 self-start rounded-full border-[1.5px] border-forest-800 py-2 pl-3.5 pr-5 font-bold text-forest-800 hover:bg-sand-100'
  const icon = (
    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  )
  if (onClick) return <button type="button" onClick={onClick} className={cls}>{icon}{label}</button>
  return <Link to={to as never} className={cls}>{icon}{label}</Link>
}

/* ---------- Tagg ---------- */
export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('inline-block self-start rounded-full bg-sage px-3 py-1 text-[13px] font-semibold text-forest-800', className)}>{children}</span>
}

/* ---------- Kort för paket/aktivitet/boende ---------- */
export function OfferCard({ title, tag, text, includes, price, cta, to, search, image, imageAlt }: {
  title: string; tag: string; text?: string; includes?: string[]; price: string; cta: string; to: string; search?: Record<string, string>; image?: string; imageAlt?: string
}) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="aspect-[16/10]">
        <Picture src={image} alt={imageAlt} label={image ? undefined : `Bild: ${title.toLowerCase()}`} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <Tag>{tag}</Tag>
        <h3 className="text-xl font-bold">{title}</h3>
        {text && <p className="text-brown-700">{text}</p>}
        {includes && (
          <ul className="space-y-1 text-brown-700">
            {includes.map((i) => (
              <li key={i} className="flex gap-2"><span aria-hidden="true">✦</span>{i}</li>
            ))}
          </ul>
        )}
        <p className="mt-auto pt-2 text-lg font-bold">{price}</p>
        <ButtonLink to={to} search={search} variant="secondary" arrow={false} className="self-start">
          {cta}<span className="sr-only"> – {title}</span>
        </ButtonLink>
      </div>
    </article>
  )
}

/* ---------- Bockad lista ---------- */
export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-lg">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-meny" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" fill="none" stroke="#2f3e26" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      {children}
    </li>
  )
}

/* ---------- Numrerade steg ---------- */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-3">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-forest-800 text-xl font-bold text-sand-50" aria-hidden="true">{i + 1}</span>
          <h3 className="text-xl font-bold"><span className="sr-only">Steg {i + 1}: </span>{s.title}</h3>
          <p className="text-brown-700">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}
