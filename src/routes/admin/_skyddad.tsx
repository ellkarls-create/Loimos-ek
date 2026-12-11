import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { getAdmin } from '@/server/auth'
import { AdminHeader } from '@/components/admin-header'

// Alla sidor under denna layout kräver inloggning. Kontrollen görs på servern.
export const Route = createFileRoute('/admin/_skyddad')({
  beforeLoad: async () => {
    const admin = await getAdmin()
    if (!admin) throw redirect({ to: '/admin/logga-in' })
    return { admin }
  },
  head: () => ({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] }),
  component: AdminLayout,
})

function AdminLayout() {
  const { admin } = Route.useRouteContext()
  return (
    <div className="min-h-screen bg-sand-100">
      <AdminHeader email={admin.email} />
      <main id="innehall" className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 md:px-16">
        <Outlet />
      </main>
    </div>
  )
}
