import { describe, expect, it } from 'vitest';
import type { Member } from '../../shared/team';
import { GET } from './app/api/search/route';

// Route Handler düz bir fonksiyon: Next'i çalıştırmadan, bir Request verip Response'unu okuyabiliriz.
async function search(query: string) {
  const response = await GET(new Request(`http://localhost/api/search${query}`));
  return { status: response.status, body: await response.json() };
}

const names = (members: Member[]) => members.map((member) => member.name);

describe('06-route-handler: sunucuda doğrulama ve tipli hata', () => {
  it('parametresiz istek bütün ekibi döndürür', async () => {
    const { status, body } = await search('');

    expect(status).toBe(200);
    expect(body).toHaveLength(20);
  });

  it('isme ve departmana göre süzer', async () => {
    const { status, body } = await search('?q=em&department=Mobil');

    expect(status).toBe(200);
    expect(names(body)).toEqual(['Emre Doğan']);
  });

  it('tek harflik arama 400 döner, alanı ve mesajı söyler', async () => {
    const { status, body } = await search('?q=a');

    expect(status).toBe(400);
    expect(body).toEqual({ error: { field: 'q', message: 'Aramak için en az 2 harf yazın.' } });
  });

  it('bilinmeyen departman 400 döner', async () => {
    const { status, body } = await search('?department=Muhasebe');

    expect(status).toBe(400);
    expect(body).toEqual({ error: { field: 'department', message: 'Bilinmeyen departman: Muhasebe' } });
  });

  it('Türkçe harfli departman adı geçerli', async () => {
    const { status, body } = await search(`?department=${encodeURIComponent('Tasarım')}`);

    expect(status).toBe(200);
    expect(body).toHaveLength(3);
  });
});
