import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Member } from '../../shared/team';
import { team } from '../../shared/team';
import { MemberPage } from './MemberPage';

const [ayse, mehmet] = team as [Member, Member];

/** Testin ne zaman ve nasıl biteceğine karar verdiği bir Promise. */
function deferred() {
  let resolve!: (member: Member) => void;
  let reject!: (error: Error) => void;
  const promise = new Promise<Member>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return {
    promise,
    resolve: (member: Member) => act(async () => resolve(member)),
    reject: (error: Error) => act(async () => reject(error)),
  };
}

// Bileşen askıya alınabildiği için render da beklenen bir act içinde: React yeniden denemeyi ancak o zaman planlar.
async function renderPage(promise: Promise<Member>) {
  let view!: ReturnType<typeof render>;
  await act(async () => {
    view = render(<MemberPage memberPromise={promise} />);
  });
  return {
    showOther: (next: Promise<Member>) =>
      act(async () => {
        view.rerender(<MemberPage memberPromise={next} />);
      }),
  };
}

const heading = (name: string) => screen.queryByRole('heading', { name });

afterEach(() => vi.restoreAllMocks());

describe('MemberPage', () => {
  it('beklerken "Yükleniyor…", sonra üyeyi gösterir', async () => {
    const request = deferred();
    await renderPage(request.promise);
    expect(screen.getByText('Yükleniyor…')).toBeInTheDocument();
    await request.resolve(ayse);
    expect(heading(ayse.name)).toBeInTheDocument();
  });

  it('yüklenemezse hata mesajı gösterir', async () => {
    // React yakaladığı hatayı konsola da yazar; testin çıktısını kirletmesin.
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const request = deferred();
    await renderPage(request.promise);
    await request.reject(new Error('Ağ hatası'));
    expect(screen.getByRole('alert')).toHaveTextContent('Üye yüklenemedi.');
  });

  it('başka birine geçerken önceki kişiyi değil "Yükleniyor…" gösterir', async () => {
    const first = deferred();
    const page = await renderPage(first.promise);
    await first.resolve(ayse);
    expect(heading(ayse.name)).toBeInTheDocument();

    const second = deferred();
    await page.showOther(second.promise);
    expect(heading(ayse.name)).not.toBeInTheDocument();
    expect(screen.getByText('Yükleniyor…')).toBeInTheDocument();
    await second.resolve(mehmet);
    expect(heading(mehmet.name)).toBeInTheDocument();
  });

  it('geç gelen eski cevap yeni kişinin üstüne yazmaz', async () => {
    const first = deferred();
    const page = await renderPage(first.promise);
    const second = deferred();
    await page.showOther(second.promise);

    await second.resolve(mehmet);
    await first.resolve(ayse);
    expect(heading(mehmet.name)).toBeInTheDocument();
    expect(heading(ayse.name)).not.toBeInTheDocument();
  });
});
