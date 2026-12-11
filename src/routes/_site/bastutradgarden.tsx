import { createFileRoute } from '@tanstack/react-router'
import { bookables } from '@/lib/data'
import { ButtonLink, C, Hills, OfferCard, Picture, SectionHeading, Steps } from '@/components/blocks'
import { Faq, SubHero, YearRound } from '@/components/sections'

export const Route = createFileRoute('/_site/bastutradgarden')({
  head: () => ({ meta: [{ title: 'Bastuträdgården – Loimos' }, { name: 'description', content: 'Umeås enda vedeldade bastu, kallbad i havet och lugn mellan passen på Holmön.' }] }),
  component: Page,
})

function Page() {
  const bastu = bookables.filter((b) => b.category === 'bastu')
  return (
    <>
      <SubHero
        crumb="Bastuträdgården"
        eyebrow="Bastuträdgården"
        title="En bastuträdgård i skenet av elden"
        intro="Vedeldad bastu, kallbad och lugn mellan passen – på en gård på Holmön, 45 minuter med färja från Umeå."
        image="/bilder/bastun-i-skogen.webp"
        imageAlt="Den röda bastun i skogen en kväll med lyktor, öppen eld och kallbad"
        actions={<>
          <ButtonLink to="/boka" search={{ tjanst: 'vedeldade-bastun' }}>Boka bastu</ButtonLink>
          <ButtonLink to="/upplevelsepaket" variant="secondary">Se upplevelsepaket</ButtonLink>
        </>}
      />
      <Hills top={C.sand50} back={C.meny} front={C.sage} />
      <section className="bg-sage pb-20 pt-8">
        <div className="container-loimos grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="aspect-[6/5] overflow-hidden rounded-[1.5rem]">
            <Picture src="/bilder/elden-bastuugn.webp" alt="Brasan i den vedeldade bastuugnen" />
          </div>
          <div className="flex flex-col gap-5">
            <SectionHeading eyebrow="Vår vision" title="Bastu som det var tänkt – vid elden, vid havet" />
            <p className="text-lg">Loimos är finska och betyder ”i skenet av elden”. På vår gård på Holmön bygger vi en bastuträdgård där man stannar upp.</p>
            <p className="text-lg">Här finns den enda vedeldade bastun i Umeå – med värme från riktig ved, kallbad i havet och lugn mellan passen. Vår vision är en plats för återhämtning och gemenskap året runt.</p>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-16 md:py-24">
        <div className="container-loimos flex flex-col gap-10">
          <SectionHeading eyebrow="Bastu & bad" title="Välj din värme" intro="Bastu och kallbad – med havet några steg bort." />
          <ul className="grid gap-6 md:grid-cols-3">
            {bastu.map((b) => (
              <li key={b.slug}><OfferCard title={b.name} tag={b.tag} text={b.description} price={b.priceLabel} cta="Välj tid" to="/boka" search={{ tjanst: b.slug }} image={b.image} imageAlt={b.imageAlt} /></li>
            ))}
            <li><OfferCard title="Kallbad i havet" tag="Året runt" text="Bryggan och vaken ligger nära bastun – sommar som vinter." price="Ingår i bastun" cta="Boka bastu" to="/boka" search={{ tjanst: 'vedeldade-bastun' }} /></li>
          </ul>
        </div>
      </section>

      <section className="bg-sand-100 py-16 md:py-24">
        <div className="container-loimos flex flex-col gap-10">
          <SectionHeading eyebrow="Första gången?" title="Så går ett bastubesök till" />
          <Steps items={[
            { title: 'Värm upp', text: 'Sitt i bastun 10–15 minuter. Ta det lugnt och lyssna på kroppen.' },
            { title: 'Svalka dig', text: 'Doppa dig i havet, vaken eller duschen – så länge det känns skönt.' },
            { title: 'Vila', text: 'Sätt dig vid elden, drick vatten och låt pulsen gå ner.' },
            { title: 'Upprepa', text: 'Två till fyra varv brukar räcka. Avsluta med vila och något varmt.' },
          ]} />
        </div>
      </section>

      <YearRound />
      <Faq eyebrow="Bastuetikett" title="Bra att veta innan du bastar" items={[
        { q: 'Vad ska jag ta med?', a: 'Badkläder och vattenflaska. Handduk och badrock kan du hyra hos oss för 50 kr.' },
        { q: 'Är bastun mixad?', a: 'Ja, bastun är gemensam och badkläder används. Privata pass går att boka.' },
        { q: 'Kan barn följa med?', a: 'Ja, i sällskap med vuxen. Kallbadet sker alltid under uppsikt.' },
        { q: 'Vad händer om det stormar?', a: 'Vid hårt väder flyttar vi eller återbetalar din bokning.' },
      ]} bg="bg-sand-100" />

      <section className="bg-forest-800 py-20 text-center">
        <div className="container-loimos flex flex-col items-center gap-6">
          <SectionHeading eyebrow="Redo för värmen?" title="Boka din tid i bastun" intro="Gemensam tid eller hela bastun för ditt sällskap." center tone="light" />
          <ButtonLink to="/boka" search={{ tjanst: 'vedeldade-bastun' }} variant="light">Välj tid</ButtonLink>
        </div>
      </section>
    </>
  )
}
