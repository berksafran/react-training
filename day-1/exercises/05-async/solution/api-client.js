// Alıştırma 05: Promise, async/await, fetch ve hata yönetimi.
// Uç noktaları tarayıcıda denemek için API `npm run api` ile başlar (testler kendi kopyalarını başlatır).
//
// /api/members/m01 bir kişi döndürür (04'teki team.json kayıtlarıyla aynı biçim):
//   { id: 'm01', name: 'Ayşe Yılmaz', email: 'ayse.yilmaz@example.com', title: '…', department: 'Frontend', … }
// /api/members/m01/projects kişinin projelerini döndürür:
//   [{ id: 'p01', name: 'Ekip Dizini', role: 'Teknik Sorumlu' }, …]

/** Sunucu 2xx dışında bir durum koduyla yanıt verdiğinde fırlatılır. Sizin için hazır. */
export class HttpError extends Error {
  constructor(status, url) {
    super(`HTTP ${status}: ${url}`);
    this.name = 'HttpError';
    this.status = status;
    this.url = url;
  }
}

/**
 * `url` adresine istek atar ve gövdedeki JSON'u ayrıştırıp döndürür.
 * fetch 404 ya da 500 geldiğinde reject ETMEZ: durum kodu elle kontrol edilip HttpError fırlatılmalı.
 */
export async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new HttpError(response.status, url);
  return response.json();
}

/** GET {baseUrl}/api/members/{id} */
export async function getMember(baseUrl, id) {
  return fetchJson(`${baseUrl}/api/members/${id}`);
}

/**
 * Kişiyi projeleriyle birlikte döndürür: { ...member, projects: [...] }.
 * Uç noktalar: /api/members/{id} ve /api/members/{id}/projects.
 * İki istek birbirine bağlı değil: Promise.all ile paralel çalışmalı.
 */
export async function getMemberProfile(baseUrl, id) {
  const [member, projects] = await Promise.all([
    getMember(baseUrl, id),
    fetchJson(`${baseUrl}/api/members/${id}/projects`),
  ]);
  return { ...member, projects };
}

/**
 * Hiçbir zaman hata fırlatmaz. Şunlardan birini döndürür:
 *   { ok: true, member }
 *   { ok: false, error: 'not-found' }   -> sunucu 404 döndü
 *   { ok: false, error: 'server' }      -> başka herhangi bir HTTP hatası
 *   { ok: false, error: 'network' }     -> fetch'in kendisi başarısız oldu (sunucuya ulaşılamadı)
 */
export async function getMemberSafe(baseUrl, id) {
  try {
    const member = await getMember(baseUrl, id);
    return { ok: true, member };
  } catch (error) {
    if (error instanceof HttpError) {
      return { ok: false, error: error.status === 404 ? 'not-found' : 'server' };
    }
    return { ok: false, error: 'network' };
  }
}
