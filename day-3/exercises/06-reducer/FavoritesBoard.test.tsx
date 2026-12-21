import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { FavoritesBoard } from './FavoritesBoard';

const members = team.slice(0, 4);

describe('FavoritesBoard', () => {
  it('yıldızla favoriye alır ve çıkarır', async () => {
    render(<FavoritesBoard members={members} />);
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(screen.getByRole('status')).toHaveTextContent('1 favori');
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(screen.getByRole('status')).toHaveTextContent('0 favori');
  });

  it('hepsini favoriler, sonra temizler', async () => {
    render(<FavoritesBoard members={members} />);
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    await userEvent.click(screen.getByRole('button', { name: 'Hepsini favorile' }));
    expect(screen.getByRole('status')).toHaveTextContent('4 favori');
    await userEvent.click(screen.getByRole('button', { name: 'Favorileri temizle' }));
    expect(screen.getByRole('status')).toHaveTextContent('0 favori');
    expect(screen.getByRole('button', { name: 'Favorileri temizle' })).toBeDisabled();
  });
});
