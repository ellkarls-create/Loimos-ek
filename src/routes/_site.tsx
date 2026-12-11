import { Outlet, createFileRoute } from '@tanstack/react-router'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CookieConsent } from '@/components/cookie-consent'

// Gemensam layout för den publika webbplatsen (sidhuvud, sidfot, cookieruta).
export const Route = createFileRoute('/_site')({
  component: SiteLayout,
})

function SiteLayout() {
  return (
    <>
      <SiteHeader />
      <main id="innehall">
        <Outlet />
      </main>
      <SiteFooter />
      <CookieConsent />
    </>
  )
}
