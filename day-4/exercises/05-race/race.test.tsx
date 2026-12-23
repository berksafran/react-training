import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { team, type Member } from '../../shared/team';
import { useMemberSearch } from './useMemberSearch';

// Ağın yerine geçen sahte fetch: her istek, test “cevap ver” diyene kadar bekler.
// Böylece hangi cevabın önce geleceğine test karar verir. İptal edilen istek, gerçeği gibi AbortError ile biter.
type PendingRequest = {
  url: string;
  signal: AbortSignal | undefined;
  respond: (members: Member[]) => Promise<void>;
};

function fakeNetwork() {
  const requests: PendingRequest[] = [];
  vi.spyOn(globalThis, 'fetch').mockImplementation(
    (input, init) =>
      new Promise((resolve, reject) => {
        const signal = init?.signal ?? undefined;
        signal?.addEventListener('abort', () => reject(new DOMException('İstek iptal edildi', 'AbortError')));
        requests.push({
          url: String(input),
          signal,
          respond: (members) => act(async () => resolve(Response.json(members))),
        });
      }),
  );
  return requests;
}

const byName = (...names: string[]) => team.filter((member) => names.includes(member.name));
const names = (members: Member[]) => members.map((member) => member.name);

afterEach(() => {
  vi.restoreAllMocks();
});

describe('05-race: sıralı yazınca doğru sonuç', () => {
  it('sorgu değişince önceki istek iptal edilir', () => {
    const requests = fakeNetwork();
    const { rerender } = renderHook(({ query }) => useMemberSearch(query), { initialProps: { query: 'a' } });

    rerender({ query: 'ay' });

    expect(requests).toHaveLength(2);
    expect(requests[0]?.signal?.aborted).toBe(true);
    expect(requests[1]?.signal?.aborted).toBe(false);
  });

  it('geç gelen eski cevap yeni cevabın üstüne yazmaz', async () => {
    const requests = fakeNetwork();
    const { result, rerender } = renderHook(({ query }) => useMemberSearch(query), { initialProps: { query: 'a' } });
    rerender({ query: 'ay' });

    await requests[1]?.respond(byName('Ayşe Yılmaz'));
    await requests[0]?.respond(byName('Ayşe Yılmaz', 'Can Erdoğan', 'Cem Aslan'));

    expect(names(result.current.members)).toEqual(['Ayşe Yılmaz']);
  });

  it('iptal edilen istek hata olarak gösterilmez', async () => {
    const requests = fakeNetwork();
    const { result, rerender } = renderHook(({ query }) => useMemberSearch(query), { initialProps: { query: 'a' } });
    rerender({ query: 'ay' });
    await requests[1]?.respond(byName('Ayşe Yılmaz'));

    expect(result.current.error).toBeNull();
  });

  it('sorgu Türkçe harflerle adrese yazılır', () => {
    const requests = fakeNetwork();
    renderHook(() => useMemberSearch('şule'));

    expect(requests[0]?.url).toContain('q=%C5%9Fule');
  });
});
