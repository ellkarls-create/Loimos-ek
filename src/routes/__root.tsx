/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import appCss from '@/styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Loimos Bastuträdgård – vedeldad bastu på Holmön' },
      { name: 'description', content: 'Vedeldad bastu, kallbad och havsluft på Holmön – 45 minuter med färja från Umeå. Boka bastu, upplevelsepaket, aktiviteter och boende.' },
      { name: 'theme-color', content: '#2f3e26' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
  component: () => <Outlet />,
  notFoundComponent: () => (
    <main className="container-loimos flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <p className="eyebrow">404</p>
      <h1 className="h2">Sidan finns inte</h1>
      <Link to="/" className="text-link">Tillbaka till startsidan</Link>
    </main>
  ),
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="sv">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
