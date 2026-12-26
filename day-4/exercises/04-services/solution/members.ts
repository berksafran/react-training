import type { Department, Member } from '../../../shared/team';

const baseUrl = () => process.env.API_URL ?? 'http://127.0.0.1:4000';

export type ApiErrorBody = {
  error: string;
};

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Her istek aynı yoldan geçer: adres, durum kontrolü ve hata tek bir yerde. */
async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${baseUrl()}${path}`);
  if (!response.ok) {
    const body: ApiErrorBody = await response.json();
    throw new ApiError(response.status, body.error);
  }
  return response.json();
}

export async function getMembers(department?: Department): Promise<Member[]> {
  const params = new URLSearchParams();
  if (department) params.set('department', department);
  const query = params.size > 0 ? `?${params}` : '';
  return request<Member[]>(`/api/members${query}`);
}

export async function getMember(id: string): Promise<Member | null> {
  try {
    return await request<Member>(`/api/members/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
