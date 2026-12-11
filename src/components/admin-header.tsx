import { Link, useRouter } from '@tanstack/react-router'
import { logout } from '@/server/auth'

export function AdminHeader({ email }: { email?: string }) {
  const router = useRouter()
  return (
    <header className="bg-forest-800">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3 md:px-16 md:py-4">
        <div className="flex items-center gap-3">
          <span className="text-[1.75rem] font-medium text-sage">Loimos</span>
          <span className="rounded-full bg-meny px-2.5 py-0.5 text-sm text-forest-800">Admin</span>
        </div>
        {email && (
          <nav aria-label="Adminmeny" className="flex flex-wrap items-center gap-6">
            <Link to="/admin" className="font-bold text-sand-50 underline underline-offset-8" activeOptions={{ exact: true }}>Bokningar</Link>
            <span className="text-sage">Inloggad som {email}</span>
            <button
              type="button"
              className="min-h-11 rounded-full bg-sand-50 px-5 font-bold text-forest-800"
              onClick={async () => {
                await logout()
                await router.navigate({ to: '/admin/logga-in' })
              }}
            >
              Logga ut
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
