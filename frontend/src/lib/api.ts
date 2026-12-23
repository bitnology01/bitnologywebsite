function resolveApiV1(): string {
  const raw = (import.meta.env.VITE_API_BASE_URL || '/api/v1').trim().replace(/\/+$/, '');
  return raw.endsWith('/api/v1') ? raw : `${raw}/api/v1`;
}

const API_V1 = resolveApiV1();

export function getAccessToken(): string | null {
  return localStorage.getItem('bitnology_access_token');
}

export function setTokens(access: string, refresh?: string) {
  localStorage.setItem('bitnology_access_token', access);
  if (refresh) localStorage.setItem('bitnology_refresh_token', refresh);
}

export function clearTokens() {
  localStorage.removeItem('bitnology_access_token');
  localStorage.removeItem('bitnology_refresh_token');
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAccessToken();
  const headers: Record<string, string> = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {}),
  };

  const res = await fetch(`${API_V1}${path}`, { ...options, headers });

  if (res.status === 401 && localStorage.getItem('bitnology_refresh_token')) {
    const refreshRes = await fetch(`${API_V1}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        refresh_token: localStorage.getItem('bitnology_refresh_token'),
      }),
    });
    if (refreshRes.ok) {
      const data = await refreshRes.json();
      setTokens(data.access_token, data.refresh_token);
      headers.Authorization = `Bearer ${data.access_token}`;
      const retry = await fetch(`${API_V1}${path}`, { ...options, headers });
      if (!retry.ok) throw new Error(await retry.text());
      return retry.json();
    } else {
      clearTokens();
    }
  }

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  // Public
  submitContact: (payload: {
    name: string;
    email: string;
    phone?: string;
    service: string;
    budget_range: string;
    message: string;
    website_hp?: string;
    visitor_key?: string;
  }) =>
    apiFetch<{ id: number; message: string }>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getPublicCaseStudies: () => apiFetch<unknown[]>('/case-studies?published=true'),
  getPublicServices: () => apiFetch<unknown[]>('/services'),
  getPublicTestimonials: () => apiFetch<unknown[]>('/testimonials'),
  getPublicTeam: () => apiFetch<unknown[]>('/team'),

  // Auth
  login: (email: string, password: string) =>
    apiFetch<{
      access_token: string;
      refresh_token: string;
      user: { id: number; email: string; name: string; role: string };
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => apiFetch<{ id: number; email: string; name: string; role: string }>('/auth/me'),

  // Admin
  getAnalytics: (range = '30d') => apiFetch<Record<string, unknown>>(`/analytics?range=${range}`),
  getLeads: (params = '') => apiFetch<{ items: unknown[]; total: number }>(`/leads${params}`),
  updateLead: (id: number, data: Record<string, unknown>) =>
    apiFetch(`/leads/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  getProjects: () => apiFetch<unknown[]>('/projects'),
  createProject: (data: Record<string, unknown>) =>
    apiFetch('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id: number, data: Record<string, unknown>) =>
    apiFetch(`/projects/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteProject: (id: number) => apiFetch(`/projects/${id}`, { method: 'DELETE' }),

  // CMS
  getCaseStudies: () => apiFetch<unknown[]>('/case-studies'),
  createCaseStudy: (data: Record<string, unknown>) =>
    apiFetch('/case-studies', { method: 'POST', body: JSON.stringify(data) }),
  updateCaseStudy: (id: number, data: Record<string, unknown>) =>
    apiFetch(`/case-studies/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteCaseStudy: (id: number) => apiFetch(`/case-studies/${id}`, { method: 'DELETE' }),

  getTeam: () => apiFetch<unknown[]>('/team'),
  createTeamMember: (data: Record<string, unknown>) =>
    apiFetch('/team', { method: 'POST', body: JSON.stringify(data) }),

  uploadFile: (file: File) => {
    const fd = new FormData();
    fd.append('file', file);
    return apiFetch<{ url: string; filename: string }>('/uploads', {
      method: 'POST',
      body: fd,
    });
  },

  // Hidden Visitor Insights
  visitorInsightsAuth: (password: string) =>
    apiFetch<{ access_token: string; token_type: string }>('/visitor-insights/auth', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),

  getVisitorInsights: async (token: string, q = '') => {
    const qs = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : '';
    const res = await fetch(`${API_V1}/visitor-insights${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `HTTP ${res.status}`);
    }
    return res.json() as Promise<{
      summary: {
        total_visitors: number;
        total_visits: number;
        total_attention_seconds: number;
        avg_attention_seconds: number;
        identified_visitors: number;
        unique_countries: number;
      };
      visitors: Array<{
        id: number;
        visitor_key: string;
        name: string;
        email: string;
        ip_address: string;
        city: string;
        region: string;
        country: string;
        isp: string;
        device_label: string;
        visit_count: number;
        total_attention_seconds: number;
        last_path: string;
        pages_visited: string[];
        first_seen: string;
        last_seen: string;
        recent_sessions: Array<{
          session_key: string;
          entry_path: string;
          last_path: string;
          referrer: string;
          attention_seconds: number;
          started_at: string;
          last_active_at: string;
        }>;
      }>;
      messages: Array<{
        id: number;
        name: string;
        email: string;
        phone: string;
        service: string;
        budget_range: string;
        message: string;
        status: string;
        created_at: string;
      }>;
    }>;
  },

  clearVisitorLogs: async (token: string) => {
    const res = await fetch(`${API_V1}/visitor-insights/visitors`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `HTTP ${res.status}`);
    }
    return res.json() as Promise<{ ok: boolean; deleted_visitors: number; deleted_sessions: number }>;
  },

  clearContactMessages: async (token: string) => {
    const res = await fetch(`${API_V1}/visitor-insights/messages`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `HTTP ${res.status}`);
    }
    return res.json() as Promise<{ ok: boolean; deleted_messages: number }>;
  },
};
