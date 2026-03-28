import type { ApiResponse, PaginatedResponse, IdeaFilters, IdeaFormData } from '@/types';

const BASE_URL = '/api';

class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new ApiError(res.status, err.message);
  }

  return res.json();
}

// ─── Auth ────────────────────────────────────────────────────

export const authApi = {
  sendCode: (phone: string) =>
    request<ApiResponse<{ sent: boolean }>>('/auth/send-code', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    }),

  verify: (phone: string, code: string) =>
    request<ApiResponse<{ token: string }>>('/auth/verify', {
      method: 'POST',
      body: JSON.stringify({ phone, code }),
    }),

  me: () => request<ApiResponse<{ user: unknown; factory: unknown }>>('/auth/me'),

  logout: () => request<ApiResponse<null>>('/auth/logout', { method: 'POST' }),
};

// ─── Ideas ───────────────────────────────────────────────────

export const ideasApi = {
  list: (filters: IdeaFilters) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params.set(k, String(v));
    });
    return request<PaginatedResponse<unknown>>(`/ideas?${params}`);
  },

  get: (id: string) => request<ApiResponse<unknown>>(`/ideas/${id}`),

  create: (data: IdeaFormData) =>
    request<ApiResponse<unknown>>('/ideas', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<unknown>) =>
    request<ApiResponse<unknown>>(`/ideas/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  updateStatus: (id: string, status: string, note?: string) =>
    request<ApiResponse<unknown>>(`/ideas/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, note }),
    }),
};

// ─── Employees ───────────────────────────────────────────────

export const employeesApi = {
  list: (page = 1, pageSize = 20) =>
    request<PaginatedResponse<unknown>>(`/employees?page=${page}&pageSize=${pageSize}`),

  get: (id: string) => request<ApiResponse<unknown>>(`/employees/${id}`),

  create: (data: unknown) =>
    request<ApiResponse<unknown>>('/employees', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: unknown) =>
    request<ApiResponse<unknown>>(`/employees/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};

// ─── Analytics ───────────────────────────────────────────────

export const analyticsApi = {
  dashboard: () => request<ApiResponse<unknown>>('/analytics/dashboard'),

  departmentBreakdown: () =>
    request<ApiResponse<unknown>>('/analytics/departments'),

  savingsTimeline: (period: 'week' | 'month' | 'quarter' | 'year') =>
    request<ApiResponse<unknown>>(`/analytics/savings?period=${period}`),
};

// ─── AI ──────────────────────────────────────────────────────

export const aiApi = {
  generateIdeas: (problem: string, department: string) =>
    request<ApiResponse<unknown>>('/ai/generate', {
      method: 'POST',
      body: JSON.stringify({ problem, department }),
    }),

  checkDuplicate: (title: string, description: string) =>
    request<ApiResponse<unknown>>('/ai/duplicate-check', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    }),
};

// ─── ROI ─────────────────────────────────────────────────────

export const roiApi = {
  calculate: (data: {
    timeSavedHours: number;
    materialSavings: number;
    energySavings: number;
    laborCostPerHour?: number;
    materialCostUnit?: number;
    energyCostUnit?: number;
  }) =>
    request<ApiResponse<unknown>>('/roi/calculate', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ─── Campaigns ───────────────────────────────────────────────

export const campaignsApi = {
  list: () => request<PaginatedResponse<unknown>>('/campaigns'),

  get: (id: string) => request<ApiResponse<unknown>>(`/campaigns/${id}`),

  create: (data: unknown) =>
    request<ApiResponse<unknown>>('/campaigns', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: unknown) =>
    request<ApiResponse<unknown>>(`/campaigns/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};

// ─── Subscriptions ───────────────────────────────────────────

export const subscriptionsApi = {
  current: () => request<ApiResponse<unknown>>('/subscriptions/current'),

  upgrade: (tier: string) =>
    request<ApiResponse<unknown>>('/subscriptions/upgrade', {
      method: 'POST',
      body: JSON.stringify({ tier }),
    }),
};
