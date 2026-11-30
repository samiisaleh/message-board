import { vi } from 'vitest'

type Handler = (init: RequestInit) => { status?: number; body?: unknown }

/**
 * Minimal fetch stub: route "METHOD /api/path" -> handler.
 * Unrouted calls fail the test loudly.
 */
export function mockFetch(routes: Record<string, Handler>) {
  const fn = vi.fn(async (url: string, init: RequestInit = {}) => {
    const key = `${init.method ?? 'GET'} ${url.split('?')[0]}`
    const handler = routes[key]
    if (!handler) throw new Error(`Unmocked request: ${key}`)
    const { status = 200, body } = handler(init)
    return new Response(status === 204 ? null : JSON.stringify(body), { status })
  })
  vi.stubGlobal('fetch', fn)
  return fn
}

export const page = <T,>(content: T[]) => ({
  content,
  page: { size: 20, number: 0, totalElements: content.length, totalPages: 1 },
})
