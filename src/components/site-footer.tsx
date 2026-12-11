import { Link } from '@tanstack/react-router'
import { openCookieSettings } from './cookie-consent'

function IconCircle({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-meny text-forest-800">{children}</span>
}

export function SiteFooter() {
  return (
    <footer className="bg-night text-sand-100">
      <div className="container-loimos py-16 md:py-20">
        {/* Kontakta oss – högst upp i sidfoten */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-meny">Kontakta oss</p>
            <h2 className="mt-3 text-2xl font-semibold text-sand-50 md:text-[1.75rem]">Vi hjälper dig gärna</h2>
            <p className="mt-2 text-sand-100/85">Frågor om bokning, grupper eller att hyra hela gården? Ring eller mejla oss.</p>
          </div>
          <ul className="flex flex-col gap-5 sm:flex-row sm:gap-10">
            <li className="flex items-center gap-4">
              <IconCircle>
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z" fill="currentColor" /></svg>
              </IconCircle>
              <span>
                <span className="block text-sm text-sand-100/80">Ring oss</span>
                <a href="tel:+46701740650" className="text-xl font-bold text-sand-50 underline underline-offset-4">070-174 06 50</a>
              </span>
            </li>
            <li className="flex items-center gap-4">
              <IconCircle>
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
              </IconCircle>
              <span>
                <span className="block text-sm text-sand-100/80">Mejla oss</span>
                <a href="mailto:hej@loimos.se" className="text-xl font-bold text-sand-50 underline underline-offset-4">hej@loimos.se</a>
              </span>
            </li>
          </ul>
        </div>

        <hr className="my-10 border-sand-100/25" />

        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-xl font-bold text-sand-50">Loimos Bastuträdgård</h2>
            <p className="mt-3 text-sand-100/85">Loimos är finska och betyder ungefär ”i skenet av elden”. En mötesplats året runt för natur, mat, bastu och gemenskap.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-sand-50">Resa hit</h2>
            <p className="mt-3 text-sand-100/85">Kör till färjeläget i Norrfjärden norr om Umeå. Den avgiftsfria vägfärjan tar cirka 45 minuter.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-sand-50">Utforska</h2>
            <ul className="mt-3 space-y-2">
              {[
                ['/bastutradgarden', 'Bastuträdgården'],
                ['/upplevelsepaket', 'Upplevelsepaket'],
                ['/aktiviteter', 'Aktiviteter'],
                ['/boende', 'Boende'],
              ].map(([to, l]) => (
                <li key={to}>
                  <Link to={to as never} className="underline underline-offset-4 hover:text-sand-50">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="my-10 border-sand-100/25" />

        <div className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            <p className="text-sand-100/80">© {new Date().getFullYear()} Loimos · Holmön</p>
            <button type="button" onClick={openCookieSettings} className="underline underline-offset-4 hover:text-sand-50">
              Cookieinställningar
            </button>
          </div>
          <Link to="/admin/logga-in" className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-sand-50">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            Logga in (admin)
          </Link>
        </div>
      </div>
    </footer>
  )
}
