import { createFileRoute } from '@tanstack/react-router'
import { bookables } from '@/lib/data'
import { ButtonLink, C, CheckItem, Hills, OfferCard, SectionHeading } from '@/components/blocks'
import { Faq, FarmMap, SubHero } from '@/components/sections'

export const Route = createFileRoute('/_site/boende')({
  head: () => ({ meta: [{ title: 'Boende – Loimos' }] }),
  component: Page,
})

function Page() {
  const stay = bookables.filter((b) => b.category === 'boende' || b.category === 'hela-garden')
  return (
    <>
      <SubHero crumb="Boende" eyebrow="Boende" title="Sov över på Loimos" intro="Vakna till havet och låt bastukvällen bli lång. Välj tältplats, lägenheten på gården eller hyr hela gården för ert sällskap." image="/bilder/lagenheten.webp" imageAlt="Ljust sovrum i trä med stort fönster mot tallar och hav"
        actions={<ButtonLink to="/boka" search={{ tjanst: 'lagenheten' }}>Välj datum</ButtonLink>} />
      <section className="bg-sand-50 pb-20">
        <div className="container-loimos flex flex-col gap-10">
          <SectionHeading eyebrow="Välj boende" title="Tre sätt att bo" />
          <ul className="grid gap-6 md:grid-cols-3">
            {stay.map((s) => (
              <li key={s.slug} id={s.slug}>
                <OfferCard title={s.name} tag={s.tag} includes={s.includes} price={s.priceLabel}
                  cta={s.price === null ? 'Skicka förfrågan' : 'Välj datum'} to={s.price === null ? '/boende' : '/boka'} search={s.price === null ? undefined : { tjanst: s.slug }} image={s.image} imageAlt={s.imageAlt} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Hills top={C.sand50} back={C.meny} front={C.sage} />
      <section className="bg-sage pb-16 pt-4">
        <div className="container-loimos flex flex-col gap-8">
          <SectionHeading eyebrow="Faciliteter" title="Det här finns på gården" />
          <ul className="grid gap-5 md:grid-cols-3">
            {['Servicehus med dusch och wc', 'Utekök med grill och eldstad', 'Wifi i logen', 'Sänglinne i lägenheten', 'Cykel- och kajakuthyrning', 'Husdjur välkomna på tältplatsen'].map((t) => <CheckItem key={t}>{t}</CheckItem>)}
          </ul>
        </div>
      </section>
      <Hills top={C.sage} back={C.sage} front={C.sand50} pines={false} />
      <FarmMap />
      <section className="bg-sand-50 pb-20">
        <div className="container-loimos flex flex-col gap-8">
          <SectionHeading eyebrow="Bo på ön" title="Fler boenden på Holmön" intro="Fullbokat hos oss? Här är några andra ställen att sova på ön." />
          <ul className="grid gap-6 md:grid-cols-2">
            {[['Berguddens fyr', 'Vandrarhem vid fyren längst ut på ön.'], ['Prästgården', 'Rum och lägenheter mitt i byn.']].map(([t, d]) => (
              <li key={t} className="rounded-[1.5rem] border border-sage bg-mist p-6">
                <h3 className="text-xl font-bold">{t}</h3>
                <p className="mt-1 text-brown-700">{d}</p>
                <a href="#" className="text-link mt-3">Till deras webbplats<span className="sr-only"> – {t} (öppnas i nytt fönster)</span> ↗</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Faq eyebrow="Vanliga frågor" title="Bra att veta om boendet" bg="bg-sand-100" items={[
        { q: 'När kan jag checka in?', a: 'Incheckning från kl. 15 och utcheckning senast kl. 11. Säg till om ni kommer med en senare färja.' },
        { q: 'Får jag ta med hund?', a: 'Ja, på tältplatsen. I lägenheten tar vi inte emot husdjur.' },
        { q: 'Finns det mat att köpa på ön?', a: 'Det finns en lanthandel på ön med begränsade öppettider. Middag kan bokas hos oss.' },
        { q: 'Hur tar jag mig hit med bagage?', a: 'Ta bilen på färjan eller ring oss – vi kan hämta vid färjeläget.' },
      ]} />
    </>
  )
}
