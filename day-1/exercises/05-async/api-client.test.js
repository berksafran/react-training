import { describe, expect, inject, it } from 'vitest';
import { HttpError, fetchJson, getMember, getMemberProfile, getMemberSafe } from './api-client.js';

// Test API'si her isteğe 300 ms sonra yanıt verir (bkz. vitest.global-setup.js).
const API = inject('apiUrl');
const LATENCY = inject('apiLatency');

describe('fetchJson', () => {
  it('JSON gövdesini döndürür', async () => {
    const departments = await fetchJson(`${API}/api/departments`);
    expect(departments).toContain('Frontend');
  });

  it('404 durumunda HttpError fırlatır', async () => {
    await expect(fetchJson(`${API}/api/members/yok`)).rejects.toBeInstanceOf(HttpError);
  });

  it('hatanın status alanı sunucunun döndürdüğü koddur', async () => {
    await expect(fetchJson(`${API}/api/members?fail=503`)).rejects.toMatchObject({ status: 503 });
  });
});

describe('getMember', () => {
  it('üyeyi getirir', async () => {
    const member = await getMember(API, 'm05');
    expect(member.name).toBe('İlker Öztürk');
  });
});

describe('getMemberProfile', () => {
  it('üyeyi projeleriyle birleştirir', async () => {
    const profile = await getMemberProfile(API, 'm01');
    expect(profile.name).toBe('Ayşe Yılmaz');
    expect(profile.projects.map((p) => p.name)).toEqual(['Ekip Dizini', 'Tasarım Sistemi']);
  });

  it('iki isteği paralel atar (sıralı olsaydı iki kat sürerdi)', async () => {
    const started = performance.now();
    await getMemberProfile(API, 'm02');
    const elapsed = performance.now() - started;
    expect(elapsed).toBeLessThan(LATENCY * 1.8);
  });
});

describe('getMemberSafe', () => {
  it('başarılı sonuç', async () => {
    const result = await getMemberSafe(API, 'm03');
    expect(result).toEqual({ ok: true, member: expect.objectContaining({ name: 'Zeynep Kaya' }) });
  });

  it('bulunamadı', async () => {
    expect(await getMemberSafe(API, 'yok')).toEqual({ ok: false, error: 'not-found' });
  });

  it('sunucu hatası', async () => {
    // "?fail=500" mock API'nin 500 durum koduyla yanıt vermesini sağlar.
    expect(await getMemberSafe(API, 'm01?fail=500')).toEqual({ ok: false, error: 'server' });
  });

  it('ağ hatası', async () => {
    expect(await getMemberSafe('http://127.0.0.1:1', 'm01')).toEqual({ ok: false, error: 'network' });
  });
});
