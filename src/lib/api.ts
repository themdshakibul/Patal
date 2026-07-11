const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const headers: Record<string, string> = { 'Content-Type': 'application/json', ...(options.headers as Record<string, string>) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || 'Request failed');
  }
  return res.json();
}

export const api = {
  contact: {
    send: (data: { name: string; email: string; subject: string; message: string }) =>
      request<{ message: string }>('/contact', { method: 'POST', body: JSON.stringify(data) }),
  },
  auth: {
    register: (data: { name: string; email: string; password: string; phone?: string }) =>
      request<{ token: string; user: import('@/types').User }>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    login: (data: { email: string; password: string }) =>
      request<{ token: string; user: import('@/types').User }>('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    getProfile: () => request<{ user: import('@/types').User }>('/auth/profile'),
    updateProfile: (data: { name?: string; email?: string; phone?: string }) =>
      request<{ user: import('@/types').User }>('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),
  },
  items: {
    getAll: (params?: Record<string, string>) => {
      const qs = params ? '?' + new URLSearchParams(params).toString() : '';
      return request<{ items: import('@/types').Item[]; total: number; page: number; totalPages: number }>(`/items${qs}`);
    },
    getById: (id: string) => request<{ item: import('@/types').Item }>(`/items/${id}`),
    create: (data: Partial<import('@/types').Item>) =>
      request<{ item: import('@/types').Item }>('/items', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<import('@/types').Item>) =>
      request<{ item: import('@/types').Item }>(`/items/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => request<{ message: string }>(`/items/${id}`, { method: 'DELETE' }),
    getMine: () => request<{ items: import('@/types').Item[] }>('/items/mine'),
  },
  orders: {
    create: (data: unknown) => request<{ order: unknown }>('/orders', { method: 'POST', body: JSON.stringify(data) }),
    getMine: () => request<{ orders: unknown[] }>('/orders/mine'),
  },
};
