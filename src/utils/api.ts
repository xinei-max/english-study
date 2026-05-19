const BASE_URL = 'http://localhost:3001/api'

function getToken(): string | null {
  return localStorage.getItem('auth_token')
}

export function setToken(token: string) {
  localStorage.setItem('auth_token', token)
}

export function clearToken() {
  localStorage.removeItem('auth_token')
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || '请求失败')
  return data as T
}

export const api = {
  register: (body: { username: string; email: string; password: string }) =>
    request<{ token: string; user: { id: number; username: string; email: string } }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  login: (body: { username: string; password: string }) =>
    request<{ token: string; user: { id: number; username: string; email: string } }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  getProfile: () =>
    request<{ id: number; username: string; email: string; created_at: string }>('/user/profile'),

  uploadSync: (dataType: string, dataContent: unknown) =>
    request<{ success: boolean }>('/sync/upload', {
      method: 'POST',
      body: JSON.stringify({ dataType, dataContent }),
    }),

  downloadSync: (dataType?: string) =>
    request<Record<string, unknown>>(`/sync/download${dataType ? `?dataType=${dataType}` : ''}`),
}
