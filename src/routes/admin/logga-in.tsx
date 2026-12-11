import * as React from 'react'
import { createFileRoute, redirect, useRouter } from '@tanstack/react-router'
import { getAdmin, login } from '@/server/auth'
import { AdminHeader } from '@/components/admin-header'
import { BackButton } from '@/components/blocks'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/booking/parts'

export const Route = createFileRoute('/admin/logga-in')({
  beforeLoad: async () => {
    if (await getAdmin()) throw redirect({ to: '/admin' })
  },
  head: () => ({ meta: [{ title: 'Logga in – Loimos admin' }, { name: 'robots', content: 'noindex, nofollow' }] }),
  component: Login,
})

function Login() {
  const router = useRouter()
  const [show, setShow] = React.useState(false)
  const [error, setError] = React.useState(false)
  const [busy, setBusy] = React.useState(false)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    setBusy(true)
    const res = await login({ data: { email: String(fd.get('email')), password: String(fd.get('password')) } })
    setBusy(false)
    if (res.ok) await router.navigate({ to: '/admin' })
    else setError(true)
  }

  return (
    <div className="min-h-screen bg-sand-100">
      <AdminHeader />
      <main id="innehall" className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 md:px-16">
        <BackButton to="/" label="Tillbaka till webbplatsen" />
        <div className="mx-auto w-full max-w-[488px] rounded-[1.5rem] border border-sage bg-sand-50 p-8 md:p-12">
          <p className="eyebrow">Admin</p>
          <h1 className="h2 mt-2">Logga in</h1>
          <p className="mt-2 text-brown-700">Endast för personal på Loimos. Besökare kan inte se den här sidan utan inloggning.</p>
          {error && (
            <div role="alert" className="mt-6 rounded-lg border-l-4 border-falu bg-sand-100 p-4">
              <p className="font-bold">Inloggningen misslyckades</p>
              <p className="text-sm text-brown-700">E-post eller lösenord stämmer inte. Kontrollera och försök igen.</p>
            </div>
          )}
          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-5">
            <Field label="E-post" name="email" type="email" autoComplete="username" required />
            <Field label="Lösenord" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required error={error ? 'Fel e-post eller lösenord' : undefined} />
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} className="size-5 accent-[#2f3e26]" />
              Visa lösenord
            </label>
            <Button type="submit" disabled={busy}>{busy ? 'Loggar in …' : 'Logga in'}</Button>
            <a href="mailto:hej@loimos.se?subject=Glömt lösenord admin" className="text-link self-start">Glömt lösenordet?</a>
            <p className="text-sm text-brown-700">Du loggas ut automatiskt efter 60 minuter.</p>
          </form>
        </div>
      </main>
    </div>
  )
}
