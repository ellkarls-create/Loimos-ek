import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

// routeTree.gen.ts skapas automatiskt av TanStack Start när du kör `npm run dev` eller `npm run build`.
export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
