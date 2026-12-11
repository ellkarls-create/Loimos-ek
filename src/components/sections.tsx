import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { events, faq as defaultFaq, seasons } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Arrow } from './ui/button'
import { BackButton, Picture, SectionHeading } from './blocks'

/* ---------- Sidhuvud för undersidor ---------- */
export function SubHero({ crumb, eyebrow, title, intro, actions, image, imageAlt, imageLabel }: {
  crumb: string; eyebrow: string; title: string; intro: string; actions?: React.ReactNode; image?: string; imageAlt?: string; imageLabel?: string
}) {
  return (
    <section className="bg-sand-50 py-10 md:py-16">
      <div className="container-loimos flex flex-col gap-8">
        <BackButton to="/" label="Tillbaka till startsidan" />
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-6">
            <nav aria-label="Brödsmulor" className="text-sm text-brown-700">
              <ol className="flex gap-2">
                <li><Link to="/" className="underline underline-offset-4">Startsida</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{crumb}</li>
              </ol>
            </nav>
            <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
            {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
          </div>
          <div className="aspect-[5/4] overflow-hidden rounded-[1.5rem]">
            <Picture src={image} alt={imageAlt} label={imageLabel} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Eventkalender (datum i höjd med rubriken) ---------- */
export function EventCalendar({ className }: { className?: string }) {
  return (
    <section aria-labelledby="kalender-rubrik" className={cn('bg-sand-50 py-16 md:pb-24 md:pt-16', className)}>
      <div className="container-loimos">
        <div className="flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Kalender</p>
            <h2 id="kalender-rubrik" className="h2 mt-4">Kommande på Loimos</h2>
          </div>
          <Link to="/aktiviteter" hash="kalender" className="text-link">Visa hela kalendern <Arrow /></Link>
        </div>
        <ol className="border-t border-brown-900/20">
          {events.slice(0, 3).map((e) => (
            <li key={e.title} className="grid grid-cols-[72px_1fr] items-start gap-4 border-b border-brown-900/20 py-6 md:grid-cols-[160px_1fr_176px] md:gap-10">
              <p className="col-start-2 text-sm text-brown-700 md:col-start-1 md:row-start-1 md:pt-0.5 md:text-base">
                <time dateTime={e.date} className="mr-1.5 font-bold text-brown-900 md:mr-0 md:block md:text-xl md:font-semibold">{e.day}</time>
                {e.weekday}
              </p>
              <div className="col-start-2 md:row-start-1">
                <h3 className="text-xl font-semibold md:text-2xl">{e.title}</h3>
                <p className="mt-1.5 text-brown-700">{e.info}</p>
                <a href="#" className={cn('text-link mt-4', e.full && 'text-brown-700')}>
                  {e.link}<span className="sr-only"> – {e.title}</span> <Arrow />
                </a>
              </div>
              <div aria-hidden="true" className="col-start-1 row-span-2 row-start-1 size-[72px] overflow-hidden rounded-xl md:col-start-3 md:row-span-1 md:h-[120px] md:w-[176px]">
                <Picture label="" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Året runt (årstidskort) ---------- */
const seasonIcon: Record<string, React.ReactNode> = {
  vinter: (<g fill="none" stroke="#3f6e8c" strokeWidth="3.2" strokeLinecap="round"><path d="M32 8v48M11 20l42 24M11 44l42-24" /><path d="M26 12l6 6 6-6M26 52l6-6 6 6M12 28l8 2-2-8M52 36l-8-2 2 8M12 36l8-2-2 8M52 28l-8 2 2-8" /></g>),
  var: (<><path d="M8 36c8-2 14-8 20-16 4-6 12-8 18-4l6-2-3 6c2 8-2 16-10 20-8 4-18 4-26 0 6 0 11-2 14-5-6 2-13 3-19 1z" fill="#634c3b" /><circle cx="46" cy="20" r="1.8" fill="#ece2cf" /><path d="M24 48l-2 8M30 48l1 8" stroke="#634c3b" strokeWidth="2.4" strokeLinecap="round" /></>),
  sommar: (<><circle cx="32" cy="22" r="9" fill="#f2b84b" /><path d="M32 6v-2M46 22h3M15 22h3M43 11l2-2M21 11l-2-2" stroke="#f2b84b" strokeWidth="3" strokeLinecap="round" /><path d="M6 42c8 6 44 6 52 0-4 8-12 10-26 10S10 50 6 42z" fill="#3e5132" /><path d="M20 34l24 6" stroke="#634c3b" strokeWidth="3" strokeLinecap="round" /><path d="M4 58c6-3 10-3 16 0s10 3 16 0 10-3 16 0 8 2 10 0" fill="none" stroke="#3f6e8c" strokeWidth="2.6" strokeLinecap="round" /></>),
  host: (<><path d="M10 34c0-14 10-22 22-22s22 8 22 22z" fill="#9a2e21" /><circle cx="22" cy="26" r="3" fill="#fbf7ef" /><circle cx="36" cy="22" r="2.4" fill="#fbf7ef" /><circle cx="44" cy="29" r="2" fill="#fbf7ef" /><path d="M26 34h12l2 20c0 3-16 3-16 0z" fill="#f6efe2" stroke="#634c3b" strokeWidth="2.4" /><path d="M6 56h52" stroke="#3e5132" strokeWidth="2.6" strokeLinecap="round" /></>),
}
export function YearRound() {
  return (
    <section aria-labelledby="aret-rubrik">
      <div className="bg-sage pb-[60px] pt-12 md:pt-16">
        <div className="container-loimos">
          <p className="eyebrow text-center">Året runt på Loimos</p>
          <h2 id="aret-rubrik" className="h2 mt-4 text-center">Något att göra varje säsong</h2>
          <p className="ingress mx-auto mt-4 max-w-[640px] text-center">Bastun är varm året om. Runt den skiftar aktiviteterna med årstiderna – här är ett urval.</p>
        </div>
      </div>
      <div className="relative bg-sand-50 pb-8">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[60px] bg-sage" />
        <ul className="container-loimos relative grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 md:gap-12">
          {seasons.map((s) => (
            <li key={s.id} className="flex flex-col items-center text-center">
              <span className="mb-6 inline-flex size-[120px] items-center justify-center rounded-full border-[6px] border-sand-50 bg-sand-200">
                <svg width="68" height="68" viewBox="0 0 64 64" aria-hidden="true">{seasonIcon[s.id]}</svg>
              </span>
              <h3 className="text-xl font-medium uppercase tracking-[0.14em]">{s.name}</h3>
              <span aria-hidden="true" className="my-4 block h-[1.5px] w-12 bg-brown-900/25" />
              <p className="max-w-[240px] text-brown-700">{s.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-sm text-brown-700/80">Exempel – byts mot Loimos riktiga program.</p>
      </div>
    </section>
  )
}

/* ---------- Vanliga frågor (inbyggt <details> = tillgängligt utan JS) ---------- */
export function Faq({ eyebrow = 'Vanliga frågor', title = 'Bra att veta innan du kommer', items = defaultFaq, bg = 'bg-sand-50' }: {
  eyebrow?: string; title?: string; items?: { q: string; a: string }[]; bg?: string
}) {
  return (
    <section className={cn(bg, 'py-16 md:py-24')}>
      <div className="container-loimos grid gap-10 md:grid-cols-[448px_1fr] md:gap-20">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading eyebrow={eyebrow} title={title} intro="Hittar du inte svaret? Ring eller mejla oss." />
          <a href="mailto:hej@loimos.se" className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-forest-800 bg-sage px-6 font-bold text-forest-800">Kontakta oss <Arrow /></a>
        </div>
        <div className="border-t border-brown-900/20">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-brown-900/20 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-brown-900 group-open:border-forest-800 group-open:bg-forest-800 group-open:text-sand-50">
                  <span className="group-open:hidden">+</span><span className="hidden group-open:inline">–</span>
                </span>
              </summary>
              <p className="mt-3 text-brown-700">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Gårdskartan ---------- */
export function FarmMap() {
  return (
    <section aria-labelledby="karta-rubrik" className="bg-sand-50 pb-16 md:pb-24">
      <div className="container-loimos">
        <div className="rounded-[2rem] bg-forest-800 p-6 md:p-12">
          <p className="eyebrow text-meny">Utforska gården</p>
          <h2 id="karta-rubrik" className="h2 mt-4 text-sand-50">Kika runt på Loimos</h2>
          <p className="ingress mt-3 text-sand-100">Bastu, kallbad, odling och tältplatser – så hänger gården ihop.</p>
          <img src="/bilder/gardskarta-3d.webp" alt="Illustrerad karta över gården: logen och husen i mitten, bastun och kallbaden till höger vid vattnet, odlingen nere till vänster och tältplatsen uppe till vänster." className="mt-6 w-full" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

/* ---------- Karusell med pilar ---------- */
export function Carousel({ label, children }: { label: string; children: React.ReactNode[] }) {
  const ref = React.useRef<HTMLUListElement>(null)
  const [page, setPage] = React.useState(0)
  const pages = Math.max(1, children.length - 2)
  const scroll = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 24), behavior: 'smooth' })
  }
  const arrowBtn = 'hidden size-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-forest-800 bg-sand-50 text-forest-800 md:inline-flex'
  return (
    <div>
      <div className="flex items-center gap-4">
        <button type="button" className={arrowBtn} onClick={() => scroll(-1)} aria-label={`Föregående i ${label}`}>
          <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <ul
          ref={ref}
          aria-label={label}
          className="flex flex-1 snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none]"
          onScroll={(e) => {
            const el = e.currentTarget
            const card = el.querySelector('li')
            setPage(Math.round(el.scrollLeft / ((card?.clientWidth ?? 300) + 24)))
          }}
        >
          {children.map((c, i) => (
            <li key={i} className="w-[280px] shrink-0 snap-start md:w-[calc((100%-48px)/3)]">{c}</li>
          ))}
        </ul>
        <button type="button" className={arrowBtn} onClick={() => scroll(1)} aria-label={`Nästa i ${label}`}>
          <Arrow className="size-[18px]" />
        </button>
      </div>
      <div className="mt-6 flex flex-col items-center gap-3" aria-hidden="true">
        <div className="flex gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <span key={i} className={cn('h-3 rounded-full transition-all', i === Math.min(page, pages - 1) ? 'w-10 bg-forest-800' : 'w-3 bg-forest-800/30')} />
          ))}
        </div>
        <p className="text-sm text-brown-700">Visar {Math.min(page, pages - 1) + 1}–{Math.min(page, pages - 1) + 3} av {children.length}</p>
      </div>
    </div>
  )
}

