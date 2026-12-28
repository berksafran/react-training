import { act, fireEvent, render } from '@testing-library/react';
import { vi } from 'vitest';
import { team } from '../../../shared/team';
import { FavoritesProvider } from './FavoritesContext';
import { fetchMemberDetail, saveFavorite } from './services';
import { renderCounts } from './simulate-work';
import { TeamDirectory } from './TeamDirectory';

// Her kontrol noktası dosyası en üstte vi.mock('./services') çağırır: sahte sunucunun cevaplarını test yönetir.

/** Cevabı verir, sonra bir zamanlayıcı turu bekler: React bekleyen işlerini o turda bitirir. */
async function answer(settle: () => void) {
  await act(async () => settle());
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

type Pending = { id: string; resolve: () => void; reject: (error: Error) => void };

/**
 * Sunucuyu test yönetir: her istek bekler, test "geldi" ya da "hata" diyene kadar.
 * Varsayılan (bu fonksiyon çağrılmazsa): her istek hemen başarılı olur.
 */
export function controlServer() {
  const favorites: Pending[] = [];
  const details: Pending[] = [];
  vi.mocked(saveFavorite).mockImplementation(
    (id) => new Promise<void>((resolve, reject) => favorites.push({ id, resolve, reject })),
  );
  vi.mocked(fetchMemberDetail).mockImplementation(
    (id) =>
      new Promise((resolve, reject) =>
        details.push({ id, resolve: () => resolve(team.find((member) => member.id === id)!), reject }),
      ),
  );
  const take = (list: Pending[], id?: string) => {
    const index = id ? list.findIndex((request) => request.id === id) : 0;
    return index === -1 ? undefined : list.splice(index, 1)[0];
  };
  return {
    favoriteSucceeds: () => answer(() => take(favorites)?.resolve()),
    favoriteFails: () => answer(() => take(favorites)?.reject(new Error('500'))),
    detailArrives: (id: string) => answer(() => take(details, id)?.resolve()),
    detailFails: (id: string) => answer(() => take(details, id)?.reject(new Error('500'))),
  };
}

/** Dizini main.tsx'teki gibi, FavoritesProvider içinde ve bütün ekiple çizer. */
export async function renderDirectory() {
  renderCounts.clear();
  vi.mocked(saveFavorite).mockResolvedValue(undefined);
  vi.mocked(fetchMemberDetail).mockImplementation(async (id) => team.find((member) => member.id === id)!);
  // Bileşenler askıya alınabildiği için render da tıklamalar da beklenen bir act içinde yapılır.
  await act(async () => {
    render(
      <FavoritesProvider>
        <TeamDirectory members={team} />
      </FavoritesProvider>,
    );
  });
}

export const click = (element: Element) =>
  act(async () => {
    fireEvent.click(element);
  });

export const type = (input: Element, value: string) =>
  act(async () => {
    fireEvent.change(input, { target: { value } });
  });
