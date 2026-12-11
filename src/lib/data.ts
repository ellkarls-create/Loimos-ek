// Exempeldata. Byt mot Loimos riktiga utbud (eller en databas) senare.

export type Category = 'bastu' | 'upplevelsepaket' | 'aktivitet' | 'boende' | 'hela-garden'

export const categoryLabel: Record<Category, string> = {
  bastu: 'Bastu',
  upplevelsepaket: 'Upplevelsepaket',
  aktivitet: 'Aktiviteter',
  boende: 'Boende',
  'hela-garden': 'Hela gården',
}

export interface Bookable {
  slug: string
  category: Category
  name: string
  description: string
  includes?: string[]
  tag: string
  price: number | null // per enhet, null = pris på förfrågan
  unit: string // "person", "dag", "natt" …
  priceLabel: string
  image?: string
  imageAlt?: string
  times: { time: string; left: number }[]
}

export const bookables: Bookable[] = [
  // Bastu
  { slug: 'vedeldade-bastun', category: 'bastu', name: 'Vedeldade bastun', description: 'Umeås enda vedeldade bastu. Mjuk, fuktig värme och utsikt mot skogen.', tag: 'Vedeldad', price: 250, unit: 'person', priceLabel: 'Från 250 kr / person', image: '/bilder/bastun-i-skogen.webp', imageAlt: 'Röd vedeldad bastu i skogen en mörk kväll, med öppen eld och kallbad framför', times: [{ time: '12:00', left: 8 }, { time: '16:00', left: 6 }, { time: '19:00', left: 0 }] },
  { slug: 'tunnbastun', category: 'bastu', name: 'Tunnbastun', description: 'Liten och mysig för 2–6 personer. Perfekt för ett privat pass.', tag: 'Privat', price: 900, unit: 'tillfälle', priceLabel: 'Från 900 kr / tim', times: [{ time: '14:00', left: 1 }, { time: '17:00', left: 1 }, { time: '20:00', left: 0 }] },
  // Upplevelsepaket
  { slug: 'reset', category: 'upplevelsepaket', name: 'Reset', description: 'Två dagar för att landa.', includes: ['Övernattning på Prästgården', 'Focusing somatics & bastu', 'Picknick, middag och cykel'], tag: 'Max 10 personer', price: 2400, unit: 'person', priceLabel: '2 400 kr / person', times: [{ time: '10:00', left: 4 }] },
  { slug: 'bastu-och-middag', category: 'upplevelsepaket', name: 'Bastu & middag', description: 'Bastu, kallbad och middag över öppen eld.', includes: ['Bastu och kallbad', 'Middag över öppen eld', 'Fika vid elden'], tag: '2–12 personer', price: 895, unit: 'person', priceLabel: '895 kr / person', image: '/bilder/langbord-logen.webp', imageAlt: 'Dukat långbord med ljus och ängsblommor i en röd lada', times: [{ time: '12:00', left: 8 }, { time: '16:00', left: 6 }, { time: '19:00', left: 0 }] },
  { slug: 'vinterbad-och-norrsken', category: 'upplevelsepaket', name: 'Vinterbad & norrsken', description: 'Kvällsbastu, vak och soppa vid elden.', includes: ['Kvällsbastu och vak', 'Soppa vid elden', 'Norrskensspaning'], tag: 'December–mars', price: 650, unit: 'person', priceLabel: '650 kr / person', times: [{ time: '19:00', left: 5 }] },
  { slug: 'kickoff-i-logen', category: 'upplevelsepaket', name: 'Kickoff i logen', description: 'En heldag för arbetslaget.', includes: ['Heldag i logen', 'Bastu och kallbad', 'Lunch och långbordsmiddag'], tag: 'Grupp & företag', price: 1450, unit: 'person', priceLabel: 'Från 1 450 kr / person', times: [{ time: '09:00', left: 1 }] },
  { slug: 'helg-pa-holmon', category: 'upplevelsepaket', name: 'Helg på Holmön', description: 'Två nätter med bastu båda kvällarna.', includes: ['Två nätter i lägenheten', 'Bastu båda kvällarna', 'Cyklar och picknickkorg'], tag: 'Övernattning', price: 2400, unit: 'person', priceLabel: '4 800 kr / 2 personer', times: [{ time: '15:00', left: 1 }] },
  // Aktiviteter
  { slug: 'yoga-i-studion', category: 'aktivitet', name: 'Yoga i studion', description: 'Mjuk yoga i ljusa studion, gärna följt av bastu.', tag: 'Tis & lör', price: 180, unit: 'person', priceLabel: '180 kr / pass', times: [{ time: '09:00', left: 10 }, { time: '17:00', left: 4 }] },
  { slug: 'langbordsmiddag', category: 'aktivitet', name: 'Långbordsmiddag', description: 'Säsongens råvaror lagade över öppen eld i uteköket.', tag: 'Juni–augusti', price: 495, unit: 'person', priceLabel: '495 kr / person', times: [{ time: '18:00', left: 12 }] },
  { slug: 'cykel-med-picknickkorg', category: 'aktivitet', name: 'Cykel med picknickkorg', description: 'Trampa runt ön med fika i korgen.', tag: 'Hyr hos oss', price: 250, unit: 'cykel', priceLabel: '250 kr / dag', image: '/bilder/cykel-grusvag.webp', imageAlt: 'Grön cykel med picknickkorg vid en grusväg med havet i bakgrunden', times: [{ time: 'Heldag 10–17', left: 4 }, { time: 'Förmiddag 10–13', left: 2 }, { time: 'Eftermiddag 14–17', left: 0 }] },
  { slug: 'paddla-kajak', category: 'aktivitet', name: 'Paddla kajak', description: 'Paddla längs stränderna i Kvarkens skärgård.', tag: 'Hyr hos oss', price: 400, unit: 'kajak', priceLabel: '400 kr / halvdag', times: [{ time: 'Förmiddag 10–13', left: 3 }, { time: 'Eftermiddag 14–17', left: 3 }] },
  // Boende
  { slug: 'taltplats', category: 'boende', name: 'Tältplats', description: 'Plats för tält eller husbil nära stranden och bastun.', includes: ['Plats för tält eller husbil', 'Tillgång till servicehus', 'Nära stranden och bastun'], tag: 'Maj–september', price: 180, unit: 'person och dygn', priceLabel: '180 kr / person och dygn', times: [{ time: 'Incheckning 15:00', left: 6 }] },
  { slug: 'lagenheten', category: 'boende', name: 'Lägenheten på gården', description: 'Två sovrum, eget kök och en bastukväll.', includes: ['Två sovrum, fyra bäddar', 'Eget kök och badrum', 'En bastukväll ingår'], tag: 'Året runt', price: 1600, unit: 'natt', priceLabel: '1 600 kr / natt', image: '/bilder/lagenheten.webp', imageAlt: 'Ljust sovrum i trä med stort fönster mot tallar och hav', times: [{ time: 'Incheckning 15:00', left: 1 }] },
  // Hela gården
  { slug: 'hela-garden', category: 'hela-garden', name: 'Hela gården', description: 'Lägenhet, tältplatser, logen, bastu och uteköket – för bröllop, kickoff och fest.', includes: ['Lägenhet, tältplatser och logen', 'Bastu och uteköket', 'Värdskap från oss'], tag: 'Upp till 40 personer', price: null, unit: 'tillfälle', priceLabel: 'Pris på förfrågan', times: [] },
]

export const findBookable = (slug: string) => bookables.find((b) => b.slug === slug)

export const extras = [
  { id: 'handduk', name: 'Handduk och badrock', description: 'Hyr allt du behöver på plats', price: 50 },
  { id: 'fika', name: 'Fika vid elden', description: 'Kaffe, te och nybakat', price: 85 },
  { id: 'talt', name: 'Övernattning i tält', description: 'Sov kvar på tältplatsen', price: 180 },
] as const

export const events = [
  { date: '2026-12-12', day: '12 december', weekday: 'Lördag', title: 'Luciabastu', info: '16:00–20:00 · Vedeldade bastun · 295 kr', link: 'Anmäl dig', full: false },
  { date: '2026-12-31', day: '31 december', weekday: 'Torsdag', title: 'Nyårsdopp i vaken', info: '12:00–15:00 · Bryggan · Drop-in', link: 'Läs mer', full: false },
  { date: '2027-01-16', day: '16 januari', weekday: 'Lördag', title: 'Norrskensbastu', info: '19:00–23:00 · Bastuträdgården · Fullbokat', link: 'Väntelista', full: true },
  { date: '2027-02-13', day: '13 februari', weekday: 'Lördag', title: 'Skotervåffelkafé', info: '11:00–15:00 · Logen · Drop-in', link: 'Läs mer', full: false },
]

export const seasons = [
  { id: 'vinter', name: 'Vinter', text: 'Vinterbad i vaken, kvällsbastu och norrsken över Kvarken.' },
  { id: 'var', name: 'Vår', text: 'Fågelflytten över Holmön, sådd i odlingen och yoga i studion.' },
  { id: 'sommar', name: 'Sommar', text: 'Kajak, cykel runt ön och långbordsmiddagar i de ljusa nätterna.' },
  { id: 'host', name: 'Höst', text: 'Skörd, svamp och bär – och mörka, varma kvällar i bastun.' },
] as const

export const faq = [
  { q: 'Hur hittar jag hit?', a: 'Kör till färjeläget i Norrfjärden norr om Umeå. Den avgiftsfria vägfärjan tar cirka 45 minuter och är enda vägen ut till ön.' },
  { q: 'Hur går en bokning till?', a: 'Välj dag, tid och antal, lägg till tillval och fyll i dina uppgifter. Du får en bekräftelse direkt i mejlen.' },
  { q: 'Vad ska jag ta med till bastun?', a: 'Badkläder och vattenflaska. Handduk och badrock kan du hyra hos oss för 50 kr.' },
  { q: 'Kan jag avboka?', a: 'Ja, avbokningen är fri fram till 48 timmar innan. Använd länken i bekräftelsemejlet.' },
  { q: 'Kan jag komma utan att boka?', a: 'På våra drop-in-event går det bra. Bastun bokas i förväg så att vi hinner elda.' },
]

export type BookingStatus = 'Bekräftad' | 'Väntar på betalning' | 'Avbokad'

export interface Booking {
  id: string
  slug: string
  date: string // ISO
  time: string
  guestName: string
  company?: string
  email: string
  phone: string
  people: string
  extras: string[]
  total: number
  status: BookingStatus
  payment: string
  createdAt: string
  message?: string
}

export const bookings: Booking[] = [
  { id: 'LOI-2611-0412', slug: 'vedeldade-bastun', date: '2026-12-11', time: '16:00–18:00', guestName: 'Erik Holm', email: 'erik.holm@exempel.se', phone: '070-111 22 33', people: '3 pers.', extras: [], total: 750, status: 'Bekräftad', payment: 'Kort · betald 2 december', createdAt: '2026-12-02T18:20' },
  { id: 'LOI-2611-0415', slug: 'tunnbastun', date: '2026-12-11', time: '18:00–20:00', guestName: 'Maja Åkesson', email: 'maja.a@exempel.se', phone: '070-222 33 44', people: '2 pers.', extras: ['Handduk och badrock × 2 (+ 100 kr)'], total: 1000, status: 'Väntar på betalning', payment: 'Faktura · förfaller 18 december', createdAt: '2026-12-08T10:02' },
  { id: 'LOI-2612-0377', slug: 'cykel-med-picknickkorg', date: '2026-12-12', time: '10:00–17:00', guestName: 'Oskar Wik', email: 'oskar.wik@exempel.se', phone: '070-333 44 55', people: '2 cyklar', extras: [], total: 500, status: 'Bekräftad', payment: 'Swish · betald 9 december', createdAt: '2026-12-09T07:45' },
  { id: 'LOI-2612-0381', slug: 'bastu-och-middag', date: '2026-12-12', time: '16:00–20:00', guestName: 'Anna Lind', email: 'anna@exempel.se', phone: '070-123 45 67', people: '2 vuxna', extras: ['Handduk och badrock × 2 (+ 100 kr)'], total: 1890, status: 'Bekräftad', payment: 'Kort · betald 10 december', createdAt: '2026-12-10T09:12', message: 'Min sambo är allergisk mot nötter. Vi firar vår 10-årsdag!' },
  { id: 'LOI-2612-0383', slug: 'vedeldade-bastun', date: '2026-12-12', time: '16:00–20:00', guestName: 'Sara Nyström', email: 'sara.n@exempel.se', phone: '070-444 55 66', people: '4 pers.', extras: [], total: 1180, status: 'Bekräftad', payment: 'Kort · betald 1 december', createdAt: '2026-12-01T21:05' },
  { id: 'LOI-2618-0390', slug: 'kickoff-i-logen', date: '2026-12-18', time: '09:00–21:00', guestName: 'Lina Persson', company: 'Kvarken Konsult AB', email: 'lina@exempel.se', phone: '070-555 66 77', people: '18 pers.', extras: [], total: 26100, status: 'Väntar på betalning', payment: 'Faktura · förfaller 15 december', createdAt: '2026-11-20T13:30' },
  { id: 'LOI-2618-0392', slug: 'bastu-och-middag', date: '2026-12-18', time: '16:00–20:00', guestName: 'Karin Ek', email: 'karin.ek@exempel.se', phone: '070-666 77 88', people: '4 vuxna', extras: [], total: 3580, status: 'Bekräftad', payment: 'Kort · betald 5 december', createdAt: '2026-12-05T16:40' },
  { id: 'LOI-2618-0371', slug: 'vinterbad-och-norrsken', date: '2026-12-18', time: '19:00–22:00', guestName: 'Johan Berg', email: 'johan.berg@exempel.se', phone: '070-777 88 99', people: '2 pers.', extras: [], total: 1300, status: 'Avbokad', payment: 'Återbetald 6 december', createdAt: '2026-11-28T08:15' },
  { id: 'LOI-2619-0398', slug: 'bastu-och-middag', date: '2026-12-19', time: '16:00–20:00', guestName: 'Per Nilsson', email: 'per.n@exempel.se', phone: '070-888 99 00', people: '6 vuxna', extras: ['Fika vid elden × 6 (+ 510 kr)'], total: 5880, status: 'Bekräftad', payment: 'Kort · betald 7 december', createdAt: '2026-12-07T19:55' },
  { id: 'LOI-2620-0401', slug: 'lagenheten', date: '2026-12-20', time: 'Incheckning 15:00', guestName: 'Elin Sjöberg', email: 'elin.s@exempel.se', phone: '070-999 00 11', people: '2 vuxna · 2 nätter', extras: [], total: 3200, status: 'Bekräftad', payment: 'Kort · betald 3 december', createdAt: '2026-12-03T12:10' },
  { id: 'LOI-2702-0410', slug: 'hela-garden', date: '2027-02-06', time: 'Heldag', guestName: 'Mikael Strand', email: 'mikael@exempel.se', phone: '070-101 20 30', people: '35 pers.', extras: [], total: 48000, status: 'Väntar på betalning', payment: 'Faktura · förskott', createdAt: '2026-12-01T09:00' },
]

const weekdays = ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag']
const months = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']
export function longDate(iso: string) {
  const d = new Date(iso + 'T12:00:00')
  return `${weekdays[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`
}
export function shortDate(iso: string) {
  const d = new Date(iso + 'T12:00:00')
  return `${weekdays[d.getDay()].slice(0, 3)} ${d.getDate()} ${months[d.getMonth()].slice(0, 3)}`
}
