import { createServerFn } from '@tanstack/react-start'
import { deleteCookie, getCookie, setCookie } from '@tanstack/react-start/server'

/*
 * Enkel, serverskyddad admininloggning.
 * - E-post, lösenord och hemlig nyckel läses från miljövariabler (se .env.example).
 * - Vid lyckad inloggning sätts en signerad, httpOnly-cookie som gäller i 60 minuter.
 * - Alla /admin-sidor kontrollerar cookien på servern innan de visas.
 */
const COOKIE = 'loimos_admin'
const MAX_AGE = 60 * 60 // sekunder

const enc = new TextEncoder()
const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET
  if (!s || s.length < 32) throw new Error('ADMIN_SESSION_SECRET saknas eller är kortare än 32 tecken')
  return s
}

async function sign(payload: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(payload)))
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

async function readSession() {
  const raw = getCookie(COOKIE)
  if (!raw) return null
  const [payload, sig] = raw.split('.')
  if (!payload || !sig || !safeEqual(sig, await sign(payload))) return null
  const [emailB64, exp] = atob(payload.replace(/-/g, '+').replace(/_/g, '/')).split('|')
  if (Number(exp) < Date.now()) return null
  return { email: emailB64 }
}

export const getAdmin = createServerFn({ method: 'GET' }).handler(async () => readSession())

export const login = createServerFn({ method: 'POST' })
  .inputValidator((d: { email: string; password: string }) => ({ email: String(d.email ?? '').trim().toLowerCase(), password: String(d.password ?? '') }))
  .handler(async ({ data }) => {
    const okEmail = (process.env.ADMIN_EMAIL ?? '').toLowerCase()
    const okPass = process.env.ADMIN_PASSWORD ?? ''
    // Samma svar oavsett vilket fält som är fel – avslöjar inte vilka konton som finns.
    if (!okEmail || !okPass || !safeEqual(data.email, okEmail) || !safeEqual(data.password, okPass)) {
      await new Promise((r) => setTimeout(r, 400)) // bromsar gissningsattacker något
      return { ok: false as const }
    }
    const payload = b64url(enc.encode(`${data.email}|${Date.now() + MAX_AGE * 1000}`))
    setCookie(COOKIE, `${payload}.${await sign(payload)}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: MAX_AGE,
    })
    return { ok: true as const }
  })

export const logout = createServerFn({ method: 'POST' }).handler(async () => {
  deleteCookie(COOKIE, { path: '/' })
  return { ok: true }
})
