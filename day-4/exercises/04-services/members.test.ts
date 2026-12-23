import { afterEach, beforeAll, describe, expect, inject, it, vi } from 'vitest';
import { ApiError, getMember, getMembers } from './members';

// Testler sahte API'nin kendine ait bir kopyasıyla konuşuyor. Her yanıt bilerek 300 ms gecikiyor.
beforeAll(() => {
  process.env.API_URL = inject('apiUrl');
});

afterEach(() => {
  vi.restoreAllMocks();
});

/** Bir sonraki fetch'e API'nin vereceği hata yanıtı. */
function failNextRequest(status: number, error: string) {
  vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({ error }, { status }));
}

describe('04-services: tipli servis katmanı', () => {
  it('getMembers bütün ekibi döndürür', async () => {
    expect(await getMembers()).toHaveLength(20);
  });

  it('getMembers departmana göre süzer, Türkçe harflerle', async () => {
    const designers = await getMembers('Tasarım');

    expect(designers.map((member) => member.name)).toEqual(['Zeynep Kaya', 'Özge Çelik', 'Gizem Kurt']);
  });

  it('getMember tek bir üyeyi döndürür', async () => {
    const member = await getMember('m08');

    expect(member?.name).toBe('Özge Çelik');
  });

  it('getMember olmayan üye için null döndürür', async () => {
    expect(await getMember('m99')).toBeNull();
  });

  it('getMembers sunucu hatasında durumu ve mesajı taşıyan bir ApiError fırlatır', async () => {
    failNextRequest(500, 'Simüle edilen hata: 500');

    const error = await getMembers().catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 500, message: 'Simüle edilen hata: 500' });
  });

  it('getMember yalnızca 404’te null döndürür, sunucu hatasında fırlatır', async () => {
    failNextRequest(503, 'Servis şu an kullanılamıyor');

    await expect(getMember('m01')).rejects.toMatchObject({ status: 503 });
  });
});
