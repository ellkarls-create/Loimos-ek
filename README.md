# Loimos Bastuträdgård

Responsiv webbplats för Jennies Loimos på Holmön – med fokus på den vedeldade bastun, ett bokningsflöde och en skyddad admin på `/admin`.

Byggd med **TanStack Start**, **React**, **Tailwind CSS v4** och komponenter i **shadcn**-stil. Deployas på **Vercel** via Nitro.

## Kom igång lokalt

```bash
npm install
cp .env.example .env    # fyll i e-post, lösenord och hemlig nyckel för admin
npm run dev             # öppnar http://localhost:3000
```

Första gången du kör `npm run dev` skapas `src/routeTree.gen.ts` automatiskt.

## Publicera på Vercel

1. Gå till [vercel.com/new](https://vercel.com/new) och importera det här GitHub-repot.
2. Vercel känner igen TanStack Start och Nitro – inga byggsteg behöver ändras.
3. Lägg in miljövariablerna `ADMIN_EMAIL`, `ADMIN_PASSWORD` och `ADMIN_SESSION_SECRET` under **Settings → Environment Variables**.
4. Klicka **Deploy**. Varje push till `main` publiceras sedan automatiskt.

## Sidor

| Sökväg | Innehåll |
|---|---|
| `/` | Startsida: hero, planket, välkommen, året runt, kalender, karusell med det som går att boka, vanliga frågor, gårdskarta, omdömen |
| `/bastutradgarden` | Vision, basturna, så går ett besök till, bastuetikett |
| `/upplevelsepaket` | Paket med filter |
| `/aktiviteter` | Aktiviteter på gården, kalender, hyr och upptäck ön |
| `/boende` | Tältplats, lägenhet, hela gården, faciliteter, karta |
| `/boka?tjanst=…` | Bokningsflöde i 4 steg: Val → Detaljer → Uppgifter → Bokning (+ bekräftelse) |
| `/villkor` | Bokningsvillkor |
| `/admin/logga-in` | Inloggning för personal (länk i sidfoten) |
| `/admin` | Vad som är bokat, av vem och när – med kategorier, sök och filter |
| `/admin/bokningar/:id` | En öppnad bokning |

## Struktur

```
src/
  routes/            sidor (filbaserad routing)
    _site.tsx        layout för den publika webbplatsen
    admin/_skyddad   allt här kräver inloggning (kontrolleras på servern)
  components/        sidhuvud, sidfot, kullövergång, kort, kalender, bokningsdelar
  lib/data.ts        exempeldata: utbud, tillval, event, bokningar
  server/auth.ts     inloggning med signerad httpOnly-cookie
  styles/app.css     designtokens (samma färger som i Figma)
public/bilder/       bilder (WebP)
```

## Tillgänglighet (WCAG 2.1 AA)

- Synlig fokusring överallt och länk för att hoppa till innehållet.
- Alla formulärfält har etiketter; fel visas med text och ikon, inte bara färg.
- Status (fullbokat, bekräftad, väntar på betalning) skrivs ut i text.
- Förloppsindikatorn i bokningen har `role="progressbar"`, och fokus flyttas till rubriken i varje nytt steg.
- Cookierutan är en modal dialog med fokus inuti, och ”Godkänn alla” och ”Endast nödvändiga” är lika tydliga.
- Respekterar `prefers-reduced-motion`.
- Responsiv med brytpunkt vid 768 px.

## Att göra härnäst

- **Databas:** bokningar från bokningsflödet sparas inte ännu, och admin visar exempeldata från `src/lib/data.ts`. Koppla t.ex. Vercel Postgres/Neon och spara bokningen i ett server function-anrop i steg 4.
- **Riktiga bilder** från Jennie i `public/bilder/` (flera av dagens är AI-genererade platshållare).
- **Betalning** (t.ex. Stripe eller Swish Handel).
- Byt exempeldatum (`TODAY` i `routes/admin/_skyddad/index.tsx`) mot `new Date()` när riktiga bokningar finns.
