// Same contract as nutrack-landing/src/lib/api.ts so the real backend can be wired with no changes.
// Vite proxies /api -> http://localhost:5000 (see vite.config.ts).
export const API_BASE = '/api'

// VITE_USE_MOCK=true (.env.development) lets the forms run without the backend.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function apiFetch(path: string, options: RequestInit = {}, token?: string | null) {
  if (USE_MOCK) return mock(path, options)
  const headers: Record<string, string> = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {}),
  }
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw Object.assign(new Error(data.error || `Error ${res.status}`), { status: res.status, data })
  }
  return data
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function mock(path: string, options: RequestInit) {
  await wait(450)
  if (path === '/cities') {
    return ['Karachi', 'Lahore', 'Islamabad', 'Faisalabad'].map((city, id) => ({
      id: id + 1, city, bank_name: 'Sample Bank Ltd', account_title: 'NuTrack Foods (Sample)',
      account_number: 'PK00 SAMP 0000 0000 0000 ' + (1000 + id), easypaisa: '0300 0000000', jazzcash: id % 2 ? null : '0301 0000000',
    }))
  }
  if (path === '/settings/pricing') throw new Error('mock: use defaults')
  if (path === '/leads' && options.method === 'POST') return { ok: true }
  if (path === '/auth/login') throw new Error('Preview mode: sign in is not connected yet.')
  return {}
}
