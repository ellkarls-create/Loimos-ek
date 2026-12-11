import * as React from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { bookables } from '@/lib/data'
import { cn } from '@/lib/utils'
import { C, CheckItem, Hills, OfferCard, SectionHeading, Steps } from '@/components/blocks'
import { SubHero } from '@/components/sections'

export const Route = createFileRoute('/_site/upplevelsepaket')({
  head: () => ({ meta: [{ title: 'Upplevelsepaket – Loimos' }] }),
  component: Page,
})

const filters = ['Alla', 'Bastu', 'Mat', 'Övernattning', 'Grupp & företag'] as const
const match: Record<(typeof filters)[number], (tag: string, text: string) => boolean> = {
  Alla: () => true,
  Bastu: (_t, x) => /bastu/i.test(x),
  Mat: (_t, x) => /middag|lunch|picknick|soppa|fika/i.test(x),
  Övernattning: (t, x) => /övernatt|nätter/i.test(t + x),
  'Grupp & företag': (t) => /grupp|personer/i.test(t),
}

function Page() {
  const [filter, setFilter] = React.useState<(typeof filters)[number]>('Alla')
  const pkgs = bookables.filter((b) => b.category === 'upplevelsepaket' || b.category === 'hela-garden')
  const shown = pkgs.filter((p) => match[filter](p.tag, (p.includes ?? []).join(' ') + p.description))
  return (
    <>
      <SubHero crumb="Upplevelsepaket" eyebrow="Upplevelsepaket" title="Färdiga dagar på Loimos" intro="Bastu, mat och natur i ett och samma paket. Vi sköter planeringen – ni tar med sällskapet." image="/bilder/langbord-logen.webp" imageAlt="Dukat långbord med ljus och ängsblommor i logen" />
      <section className="bg-sand-50 pb-20">
        <div className="container-loimos flex flex-col gap-8">
          <div role="group" aria-label="Filtrera paket" className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-brown-700">Filtrera:</span>
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                className={cn('min-h-11 rounded-full border-[1.5px] px-5 font-bold', filter === f ? 'border-forest-800 bg-forest-800 text-sand-50' : 'border-brown-900/30 bg-sand-50 text-brown-900 hover:border-forest-800')}>
                {f}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">Visar {shown.length} paket</p>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.slug}>
                <OfferCard title={p.name} tag={p.tag} includes={p.includes} price={p.priceLabel} cta={p.price === null ? 'Skicka förfrågan' : 'Välj datum'} to={p.price === null ? '/boende' : '/boka'} search={p.price === null ? undefined : { tjanst: p.slug }} image={p.image} imageAlt={p.imageAlt} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Hills top={C.sand50} back={C.sage} front={C.sage} />
      <section className="bg-sage pb-20 pt-4">
        <div className="container-loimos flex flex-col gap-8">
          <SectionHeading eyebrow="Ingår i alla paket" title="Det här behöver du inte tänka på" />
          <ul className="grid gap-5 md:grid-cols-2">
            <CheckItem>Ved och tändning i bastun</CheckItem>
            <CheckItem>Kaffe och te vid elden</CheckItem>
            <CheckItem>Värdskap från oss på plats</CheckItem>
            <CheckItem>Fri avbokning upp till 48 h innan</CheckItem>
          </ul>
          <p className="text-brown-700">Handduk och badrock kan hyras till för 50 kr per person.</p>
        </div>
      </section>
      <section className="bg-sand-50 py-16 md:py-24">
        <div className="container-loimos flex flex-col gap-10">
          <SectionHeading eyebrow="Så går det till" title="Boka ett paket i fyra steg" />
          <Steps items={[
            { title: 'Val', text: 'Välj dag, tid och hur många ni är.' },
            { title: 'Detaljer', text: 'Lägg till tillval och skriv önskemål.' },
            { title: 'Uppgifter', text: 'Fyll i namn, e-post och telefon.' },
            { title: 'Bokning', text: 'Granska, godkänn villkoren och bekräfta.' },
          ]} />
        </div>
      </section>
      <section className="bg-forest-800 py-20 text-center">
        <div className="container-loimos flex flex-col items-center gap-6">
          <SectionHeading eyebrow="Något eget i tankarna?" title="Vi sätter ihop ett paket för er" intro="Kickoff, födelsedag eller möhippa – berätta vad ni drömmer om så återkommer vi med förslag." center tone="light" />
          <a href="mailto:hej@loimos.se" className="inline-flex min-h-12 items-center rounded-full bg-sand-50 px-6 font-bold text-forest-800">Kontakta oss</a>
        </div>
      </section>
    </>
  )
}

