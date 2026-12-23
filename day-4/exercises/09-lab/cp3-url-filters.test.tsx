import { fireEvent, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Filters } from './app/members/Filters';
import MembersPage from './app/members/page';
import { navigation, resetNavigation } from './fake-navigation';
import { getMembers } from './fake-services';
import { renderInApp } from './test-utils';

vi.mock('./services/members', () => import('./fake-services'));
vi.mock('next/navigation', () => import('./fake-navigation'));
afterEach(resetNavigation);

const withParams = (params: Record<string, string | string[]>) => ({ searchParams: Promise.resolve(params) });
const cardNames = () => screen.queryAllByRole('article').map((card) => card.querySelector('h2')?.textContent);

describe('cp3: filtreler adreste', () => {
  it('sayfa adresteki filtreleri servis katmanına verir', async () => {
    renderInApp(await MembersPage(withParams({ q: 'ay', department: 'Frontend' })));

    expect(getMembers).toHaveBeenLastCalledWith({ q: 'ay', department: 'Frontend' });
    expect(cardNames()).toEqual(['Ayşe Yılmaz']);
  });

  it('bir parametre iki kez yazılırsa ilki alınır', async () => {
    renderInApp(await MembersPage(withParams({ department: ['Mobil', 'Backend'] })));

    expect(getMembers).toHaveBeenLastCalledWith({ department: 'Mobil' });
  });

  it('kimse eşleşmezse bunu söyler', async () => {
    renderInApp(await MembersPage(withParams({ q: 'zzz' })));

    expect(screen.getByText('Aramanızla eşleşen kimse yok.')).toBeInTheDocument();
  });

  it('aramaya yazınca adres güncellenir', () => {
    renderInApp(<Filters />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'İsimle ara' }), { target: { value: 'ay' } });

    expect(navigation.replace).toHaveBeenLastCalledWith('/members?q=ay');
  });

  it('bir filtre değişince öbürü adreste kalır', () => {
    navigation.search = 'q=ay';
    renderInApp(<Filters />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Departman' }), { target: { value: 'Tasarım' } });

    expect(navigation.replace).toHaveBeenLastCalledWith('/members?q=ay&department=Tasar%C4%B1m');
  });

  it('boşaltılan filtre adresten silinir', () => {
    navigation.search = 'q=ay&department=Frontend';
    renderInApp(<Filters />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'İsimle ara' }), { target: { value: '' } });

    expect(navigation.replace).toHaveBeenLastCalledWith('/members?department=Frontend');
  });

  it('alanlar ilk değerlerini adresten alır', () => {
    navigation.search = 'q=ece&department=Frontend';
    renderInApp(<Filters />);

    expect(screen.getByRole('searchbox', { name: 'İsimle ara' })).toHaveValue('ece');
    expect(screen.getByRole('combobox', { name: 'Departman' })).toHaveValue('Frontend');
  });
});
