import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Filters } from './app/members/Filters';
import MembersPage from './app/members/page';

// Testlerde Next'in yönlendiricisi yok. Yerine sahteleri var: adres `navigation.search`'te,
// router.replace çağrıları `navigation.replace`'te birikir.
const navigation = vi.hoisted(() => ({ search: '', replace: vi.fn() }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: navigation.replace }),
  usePathname: () => '/members',
  useSearchParams: () => new URLSearchParams(navigation.search),
}));

afterEach(() => {
  navigation.search = '';
  navigation.replace.mockClear();
});

/** Sayfayı, adresi `search` olan bir istekle çizer. */
async function renderPage(search: string) {
  const searchParams = Object.fromEntries(new URLSearchParams(search));
  render(await MembersPage({ searchParams: Promise.resolve(searchParams) }));
  return screen.getAllByRole('listitem').map((item) => item.textContent?.split(' · ')[0]);
}

describe('07-search-params: filtre adreste', () => {
  it('filtresiz adres bütün ekibi gösterir', async () => {
    expect(await renderPage('')).toHaveLength(20);
    expect(screen.getByText('20 kişi')).toBeInTheDocument();
  });

  it('departman adresten süzülür', async () => {
    expect(await renderPage('department=Tasarım')).toEqual(['Zeynep Kaya', 'Özge Çelik', 'Gizem Kurt']);
  });

  it('arama Türkçe harflerle, büyük küçük harf fark etmeden süzülür', async () => {
    expect(await renderPage('q=İL')).toEqual(['İlker Öztürk']);
  });

  it('iki filtre birlikte çalışır', async () => {
    expect(await renderPage('q=em&department=Mobil')).toEqual(['Emre Doğan']);
  });

  it('aramaya yazınca adres güncellenir', () => {
    render(<Filters />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Ara' }), { target: { value: 'ay' } });

    expect(navigation.replace).toHaveBeenLastCalledWith('/members?q=ay');
  });

  it('bir filtre değişince öbürü adreste kalır', () => {
    navigation.search = 'department=Frontend';
    render(<Filters />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Ara' }), { target: { value: 'ay' } });

    expect(navigation.replace).toHaveBeenLastCalledWith('/members?department=Frontend&q=ay');
  });

  it('“Tümü” seçilince departman adresten silinir', () => {
    navigation.search = 'department=Frontend&q=ay';
    render(<Filters />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Departman' }), { target: { value: '' } });

    expect(navigation.replace).toHaveBeenLastCalledWith('/members?q=ay');
  });

  it('alanlar ilk değerlerini adresten alır', () => {
    navigation.search = 'q=ece&department=Frontend';
    render(<Filters />);

    expect(screen.getByRole('searchbox', { name: 'Ara' })).toHaveValue('ece');
    expect(screen.getByRole('combobox', { name: 'Departman' })).toHaveValue('Frontend');
  });
});
