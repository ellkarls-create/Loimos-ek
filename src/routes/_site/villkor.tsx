import { createFileRoute } from '@tanstack/react-router'
import { BackButton } from '@/components/blocks'

export const Route = createFileRoute('/_site/villkor')({
  head: () => ({ meta: [{ title: 'Bokningsvillkor – Loimos' }] }),
  component: () => (
    <article className="container-loimos flex max-w-[760px] flex-col gap-6 py-12 md:py-16">
      <BackButton to="/" label="Tillbaka till startsidan" />
      <p className="eyebrow">Villkor</p>
      <h1 className="h2">Bokningsvillkor</h1>
      <p className="text-brown-700">Exempeltext – ersätts med Loimos riktiga villkor.</p>
      <h2 className="text-xl font-bold">Avbokning</h2>
      <p>Avbokning är kostnadsfri fram till 48 timmar före bokad tid. Därefter debiteras hela beloppet.</p>
      <h2 className="text-xl font-bold">Väder</h2>
      <p>Vid hårt väder eller inställd färja flyttar vi bokningen eller återbetalar hela beloppet.</p>
      <h2 className="text-xl font-bold">Säkerhet</h2>
      <p>Bastu och kallbad sker på egen risk. Barn badar alltid i sällskap med vuxen.</p>
      <h2 className="text-xl font-bold">Personuppgifter</h2>
      <p>Vi sparar namn, e-post och telefonnummer för att hantera din bokning och raderar dem senast 12 månader efter besöket.</p>
    </article>
  ),
})
