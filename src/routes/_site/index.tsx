import { createFileRoute } from '@tanstack/react-router'
import { bookables } from '@/lib/data'
import { ButtonLink, C, Hills, OfferCard, Picture, SectionHeading } from '@/components/blocks'
import { Carousel, EventCalendar, Faq, FarmMap, YearRound } from '@/components/sections'

export const Route = createFileRoute('/_site/')({
  component: Home,
})

const reviews = [
  { quote: 'Bastun, havet och maten – vi kom hem som nya människor.', name: 'Anna, Umeå', stars: 5 },
  { quote: 'Perfekt kickoff för teamet. Logen och långbordet var magiska.', name: 'Johan, Skellefteå', stars: 4 },
  { quote: 'Lugnet på ön går inte att beskriva. Vi kommer tillbaka!', name: 'Sara, Vasa', stars: 5 },
]

function Home() {
  const offers = ['vedeldade-bastun', 'bastu-och-middag', 'taltplats', 'cykel-med-picknickkorg'].map((s) => bookables.find((b) => b.slug === s)!)
  return (
    <>
      {/* Hero */}
      <section className="bg-mist">
        <div className="container-loimos flex flex-col items-center gap-6 pb-10 pt-12 text-center md:pt-16">
          <p className="eyebrow text-forest-800">Bastuträdgård på Holmön</p>
          <h1 className="h-display">I skenet av elden</h1>
          <p className="ingress max-w-[560px]">Vedeldad bastu, kallbad och havsluft – 45 minuter med färja från Umeå. Samla vännerna, kollegorna eller bara dig själv.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/boka" search={{ tjanst: 'vedeldade-bastun' }}>Boka bastu</ButtonLink>
            <a href="#karta-rubrik" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-forest-800 bg-sage px-6 font-bold text-forest-800">Utforska gården</a>
          </div>
        </div>
        <img src="/bilder/hero-landskap.webp" alt="" className="block h-[280px] w-full object-cover md:h-[488px]" />
      </section>

      {/* Planket */}
      <section aria-labelledby="planket-rubrik" className="relative bg-falu bg-[repeating-linear-gradient(90deg,rgba(0,0,0,.18)_0_3px,transparent_3px_44px,rgba(255,255,255,.05)_44px_48px,transparent_48px_96px)] pt-16 text-sand-50 md:pt-24">
        <div className="mx-auto max-w-[720px] px-5 md:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sand-100">Vad är Loimos?</p>
          <h2 id="planket-rubrik" className="h2 mt-4">I skenet av elden – hos Loimos</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-sand-50">
            <p>Tänk dig en plats där havet möter skogen, där elden värmer och det alltid finns tid för en stund till. Välkommen till Loimos på Holmön!</p>
            <p>Här väntar vedeldad bastu, svalkande dopp, god mat och upplevelser som låter dig komma lite närmare både naturen och människorna omkring dig. Utmana kompisarna på en aktivitet, upptäck ön på cykel, samla kollegorna för en dag tillsammans eller slå dig ner runt elden när kvällen tar sin tid.</p>
            <p>Oavsett om du söker äventyr, avkoppling eller bara en anledning att komma iväg finns det något för dig här.</p>
            <p className="font-bold">Lämna vardagen på fastlandet. Vi ses på Loimos!</p>
          </div>
        </div>
        <Hills top="transparent" back={C.sage} front={C.sand50} className="mt-16" />
      </section>

      {/* Välkommen */}
      <section className="bg-sand-50 py-16 md:py-24">
        <div className="container-loimos grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Picture src="/bilder/bastun-i-skogen.webp" alt="Den röda bastun i skogen en kväll, med öppen eld och kallbad framför" />
          </div>
          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Välkommen till Loimos" title="En bastuträdgård mitt i Kvarken" intro="Loimos är finska och betyder ”i skenet av elden”. Hos oss på gården på Holmön samlas vi kring vedeldad bastu, kallbad, mat över öppen eld och långa samtal – året runt." />
            <div>
              <h3 className="font-bold">Så hittar du hit</h3>
              <p className="mt-1 text-brown-700">Kör till färjeläget i Norrfjärden norr om Umeå. Den avgiftsfria vägfärjan tar cirka 45 minuter – sedan är du framme.</p>
            </div>
            <ButtonLink to="/bastutradgarden" className="self-start">Läs om bastuträdgården</ButtonLink>
          </div>
        </div>
      </section>

      <Hills top={C.sand50} back={C.meny} front={C.sage} />
      <YearRound />
      <EventCalendar />

      {/* Vad erbjuder vi? */}
      <Hills top={C.sand50} back={C.sage} front={C.meny} />
      <section aria-labelledby="erbjuder-rubrik" className="bg-meny pb-20 pt-8 md:pb-24">
        <div className="container-loimos flex flex-col gap-10">
          <div className="flex max-w-[720px] flex-col gap-4">
            <p className="eyebrow text-forest-800">Boka hos oss</p>
            <h2 id="erbjuder-rubrik" className="h2">Vad erbjuder vi?</h2>
            <p className="ingress text-brown-900">Bastu, färdiga upplevelsepaket, camping eller hela gården – välj det som passar ert sällskap.</p>
          </div>
          <Carousel label="Det här kan du boka">
            {offers.map((o) => (
              <OfferCard key={o.slug} title={o.name} tag={o.tag} text={o.description} price={o.priceLabel} cta="Välj tid" to="/boka" search={{ tjanst: o.slug }} image={o.image} imageAlt={o.imageAlt} />
            ))}
          </Carousel>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink to="/upplevelsepaket">Visa allt du kan boka</ButtonLink>
            <ButtonLink to="/aktiviteter" variant="light">Upptäck aktiviteter på ön</ButtonLink>
          </div>
        </div>
      </section>
      <Hills top={C.meny} back={C.sage} front={C.sand50} />

      <Faq />
      <FarmMap />

      {/* Omdömen */}
      <Hills top={C.sand50} back={C.sage} front={C.forest800} />
      <section aria-labelledby="omdomen-rubrik" className="bg-forest-800 pb-20 pt-8">
        <div className="container-loimos">
          <SectionHeading eyebrow="Omdömen" title="Vad tycker besökare?" intro="Exempel på omdömen – ersätts med riktiga recensioner från gäster." tone="light" />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.name}>
                <figure className="h-full rounded-[1.5rem] bg-[#eff4d6] p-6">
                  <p className="text-fire" aria-label={`${r.stars} av 5 stjärnor`}>
                    <span aria-hidden="true" className="text-[#b07a10]">{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</span>
                  </p>
                  <blockquote className="mt-3 text-lg">”{r.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-brown-700">{r.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
