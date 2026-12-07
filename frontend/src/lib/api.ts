const API_V1 = '/api/v1';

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
};
