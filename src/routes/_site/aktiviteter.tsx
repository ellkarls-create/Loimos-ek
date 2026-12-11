import { createFileRoute } from '@tanstack/react-router'
import { bookables } from '@/lib/data'
import { ButtonLink, C, Hills, OfferCard, SectionHeading } from '@/components/blocks'
import { EventCalendar, SubHero } from '@/components/sections'

export const Route = createFileRoute('/_site/aktiviteter')({
  head: () => ({ meta: [{ title: 'Aktiviteter – Loimos' }] }),
  component: Page,
})

function Page() {
  const acts = bookables.filter((b) => b.category === 'aktivitet')
  const onFarm = acts.filter((a) => !/Hyr/.test(a.tag))
  const island = acts.filter((a) => /Hyr/.test(a.tag))
  return (
    <>
      <SubHero crumb="Aktiviteter" eyebrow="Aktiviteter" title="Mer att göra på Loimos och Holmön" intro="Yoga och långbordsmiddagar på gården – och cykel, kajak och fågelskådning ute på ön." image="/bilder/cykel-grusvag.webp" imageAlt="Grön cykel med picknickkorg vid en grusväg" />
      <section className="bg-sand-50 pb-8">
        <div className="container-loimos flex flex-col gap-10">
          <SectionHeading eyebrow="På gården" title="Aktiviteter på Loimos" />
          <ul className="grid gap-6 md:grid-cols-3">
            {onFarm.map((a) => (
              <li key={a.slug}><OfferCard title={a.name} tag={a.tag} text={a.description} price={a.priceLabel} cta="Välj tid" to="/boka" search={{ tjanst: a.slug }} image={a.image} imageAlt={a.imageAlt} /></li>
            ))}
          </ul>
        </div>
      </section>
      <div id="kalender"><EventCalendar /></div>
      <Hills top={C.sand50} back={C.sage} front={C.meny} />
      <section className="bg-meny pb-20 pt-4">
        <div className="container-loimos flex flex-col gap-10">
          <div className="flex max-w-[720px] flex-col gap-4">
            <p className="eyebrow text-forest-800">Upptäck ön</p>
            <h2 className="h2">Hyr och upptäck Holmön</h2>
            <p className="ingress text-brown-900">Hyr utrustning hos oss och ge er ut på ön.</p>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {island.map((a) => (
              <li key={a.slug}><OfferCard title={a.name} tag={a.tag} text={a.description} price={a.priceLabel} cta="Välj datum" to="/boka" search={{ tjanst: a.slug }} image={a.image} imageAlt={a.imageAlt} /></li>
            ))}
            <li><OfferCard title="Fågelskådning" tag="Vår & höst" text="Holmön är en av Sveriges bästa platser för att se fågelflytten." price="Gratis" cta="Läs mer om ön" to="/bastutradgarden" /></li>
          </ul>
        </div>
      </section>
      <Hills top={C.meny} back={C.sage} front={C.sand50} />
      <section className="bg-sand-50 pb-20 pt-4 text-center">
        <div className="container-loimos flex flex-col items-center gap-6">
          <SectionHeading eyebrow="Vill du ha allt i ett?" title="Kombinera med ett upplevelsepaket" intro="Bastu, mat och aktiviteter – färdigt att boka." center />
          <ButtonLink to="/upplevelsepaket">Se upplevelsepaket</ButtonLink>
        </div>
      </section>
    </>
  )
}
