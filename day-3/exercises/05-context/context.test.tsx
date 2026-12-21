import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { team, type Member } from '../../shared/team';
import { App } from './App';
import { FavoriteCount } from './FavoriteCount';
import { FavoritesProvider, useFavorites } from './FavoritesContext';
import { MemberCard } from './MemberCard';

const ayse = team.find((member) => member.id === 'm01') as Member;
const mehmet = team.find((member) => member.id === 'm02') as Member;

afterEach(() => vi.restoreAllMocks());

describe('uygulama', () => {
  it('kartta yıldıza basınca başlıktaki sayı artar, tekrar basınca azalır', async () => {
    render(<App members={team.slice(0, 3)} />);
    expect(screen.getByRole('status')).toHaveTextContent('0 favori');
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    await userEvent.click(screen.getByRole('button', { name: 'Mehmet Demir favori' }));
    expect(screen.getByRole('status')).toHaveTextContent('2 favori');
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(screen.getByRole('status')).toHaveTextContent('1 favori');
  });
});

describe('FavoritesContext', () => {
  it('FavoriteCount ve MemberCard props almadan aynı favorileri paylaşır', async () => {
    render(
      <FavoritesProvider>
        <FavoriteCount />
        <MemberCard member={ayse} />
        <MemberCard member={mehmet} />
      </FavoritesProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Mehmet Demir favori' }));
    expect(screen.getByRole('status')).toHaveTextContent('1 favori');
    expect(screen.getByRole('button', { name: 'Mehmet Demir favori' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('her Provider kendi favorilerini tutar', async () => {
    render(
      <>
        <FavoritesProvider>
          <MemberCard member={ayse} />
        </FavoritesProvider>
        <FavoritesProvider>
          <FavoriteCount />
        </FavoritesProvider>
      </>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(screen.getByRole('status')).toHaveTextContent('0 favori');
  });

  it('useFavorites Provider dışında anlaşılır bir hata fırlatır', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    function Orphan() {
      useFavorites();
      return null;
    }
    expect(() => render(<Orphan />)).toThrow('useFavorites, FavoritesProvider içinde kullanılmalı');
  });
});
