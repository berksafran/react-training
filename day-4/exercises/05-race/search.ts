import type { Member } from '../../shared/team';

// Tarayıcıda çalışan arama: adres NEXT_PUBLIC_ ile başladığı için Next onu tarayıcıya gönderilen koda gömer.
const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:4000';

/** İsme göre arama. signal verilirse istek yarıda iptal edilebilir. Hazır, değiştirmeyin. */
export async function searchMembers(query: string, signal?: AbortSignal): Promise<Member[]> {
  const params = new URLSearchParams({ q: query });
  const response = await fetch(`${baseUrl}/api/members?${params}`, { signal });
  if (!response.ok) throw new Error(`Arama yapılamadı (${response.status})`);
  return response.json();
}
