import type { Member, Project } from '../../../../shared/team';

// Uygulamanın API ile konuştuğu tek yer (04-services'in tamamlanmış hali). Hazır, değiştirmeniz gerekmiyor.
// API_URL NEXT_PUBLIC_ ile başlamıyor: yalnızca sunucuda okunur. Bu dosyayı bir Client Component içe aktarırsa
// adres tarayıcıda boş kalır: servis katmanı sunucu tarafında kullanılmak için.
const baseUrl = () => process.env.API_URL ?? 'http://127.0.0.1:4000';

// `npm run day4:lab -- --delay=1500` ya da `--fail=500` ile başlatılınca her istek yavaşlar ya da hata döner.
// Bekleme ve hata ekranlarını tarayıcıda görmek için.
function simulation() {
  const params = new URLSearchParams();
  if (process.env.API_DELAY) params.set('delay', process.env.API_DELAY);
  if (process.env.API_FAIL) params.set('fail', process.env.API_FAIL);
  return params;
}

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

export type MemberFilters = {
  q?: string;
  department?: string;
};

async function request<T>(path: string, params = new URLSearchParams()): Promise<T> {
  for (const [name, value] of simulation()) params.set(name, value);
  const query = params.size > 0 ? `?${params}` : '';
  const response = await fetch(`${baseUrl()}${path}${query}`);
  if (!response.ok) {
    const body: ApiErrorBody = await response.json();
    throw new ApiError(response.status, body.error);
  }
  return response.json();
}

/** Ekip listesi. Süzme işini API yapar: /api/members?q=ay&department=Frontend */
export async function getMembers(filters: MemberFilters = {}): Promise<Member[]> {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.department) params.set('department', filters.department);
  return request<Member[]>('/api/members', params);
}

/** Tek bir üye. Yoksa null. */
export async function getMember(id: string): Promise<Member | null> {
  try {
    return await request<Member>(`/api/members/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

/** Üyenin projeleri. */
export async function getProjects(id: string): Promise<Project[]> {
  return request<Project[]>(`/api/members/${encodeURIComponent(id)}/projects`);
}
