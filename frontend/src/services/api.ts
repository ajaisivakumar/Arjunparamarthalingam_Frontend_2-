import {
  isPortfolioBundle,
  type PortfolioRecord,
  type SectionKey,
  type SiteContentItem,
} from '../data/types';

const configuredBase = import.meta.env.VITE_API_BASE_URL?.trim();
const rawBase = configuredBase || (import.meta.env.DEV ? 'http://localhost:4000' : '');
export const API_BASE_URL = rawBase.replace(/\/+$/, '');

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const text = await res.text();
  let json: unknown = {};
  if (text) {
    try {
      json = JSON.parse(text);
    } catch {
      if (res.ok) {
        throw new ApiError('The server returned an invalid response.', 502);
      }
    }
  }

  if (!res.ok) {
    const responseError =
      typeof json === 'object' &&
      json !== null &&
      !Array.isArray(json) &&
      'error' in json &&
      typeof json.error === 'string'
        ? json.error
        : undefined;
    const message = responseError || `Request failed with status ${res.status}`;
    throw new ApiError(message, res.status);
  }

  if (typeof json !== 'object' || json === null || Array.isArray(json)) {
    throw new ApiError('The server returned an invalid response.', 502);
  }

  return json as T;
}

export const portfolioApi = {
  health: () => request<{ ok: boolean; status: string; database: string }>('/api/health'),
  getAllContent: async () => {
    const data = await request<unknown>('/api/content/all');
    if (!isPortfolioBundle(data)) {
      throw new ApiError('The portfolio API returned invalid content.', 502);
    }
    return data;
  },
  getSectionContent: (section: string) =>
    request<{ section: string; siteContent: Record<string, string>; records: Record<string, PortfolioRecord[]> }>(
      `/api/content/${encodeURIComponent(section)}`
    ),
};

export interface AdminOverviewResponse {
  sectionCounts: Record<SectionKey, number>;
  publicationBreakdown: Record<string, number>;
  totalRecords: number;
  siteContentCount: number;
}

export const adminApi = {
  login: (id: string, password: string) =>
    request<{ authenticated: boolean; admin: { id: string } }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ id, password }),
    }),

  logout: () =>
    request<{ authenticated: boolean }>('/api/admin/logout', {
      method: 'POST',
    }),

  me: () => request<{ authenticated: boolean; admin: { id: string } }>('/api/admin/me'),

  overview: () => request<AdminOverviewResponse>('/api/admin/overview'),

  listRecords: (section: SectionKey) =>
    request<{ section: SectionKey; records: PortfolioRecord[] }>(`/api/admin/records/${section}`),

  createRecord: (
    section: SectionKey,
    payload: { title: string; data: Record<string, unknown>; imagePath?: string | null; displayOrder?: number }
  ) =>
    request<{ record: PortfolioRecord }>(`/api/admin/records/${section}`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateRecord: (
    section: SectionKey,
    id: string,
    payload: { title: string; data: Record<string, unknown>; imagePath?: string | null; displayOrder?: number }
  ) =>
    request<{ record: PortfolioRecord }>(`/api/admin/records/${section}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteRecord: (section: SectionKey, id: string) =>
    request<{ deleted: boolean; id: string }>(`/api/admin/records/${section}/${id}`, {
      method: 'DELETE',
    }),

  listSiteContent: () => request<{ items: SiteContentItem[] }>('/api/admin/site-content'),

  updateSiteContent: (key: string, contentValue: string) =>
    request<{ item: SiteContentItem }>(`/api/admin/site-content/${encodeURIComponent(key)}`, {
      method: 'PUT',
      body: JSON.stringify({ contentValue }),
    }),
};
