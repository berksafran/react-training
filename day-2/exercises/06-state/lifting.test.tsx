import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { team, type Member } from '../../shared/team';
import { FavoriteList } from './FavoriteList';
import { StarToggle } from './StarToggle';

const ayse = team.find((m) => m.id === 'm01') as Member;
const members = team.slice(0, 3);

describe('StarToggle (çocuk)', () => {
  it('tıklayınca onToggle’ı üyenin id’siyle çağırır', async () => {
    const onToggle = vi.fn();
    render(<StarToggle member={ayse} isFavorite={false} onToggle={onToggle} />);
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(onToggle).toHaveBeenCalledExactlyOnceWith('m01');
  });

  it('görünümünü isFavorite belirler, kendi state’i yoktur', async () => {
    render(<StarToggle member={ayse} isFavorite={false} onToggle={() => {}} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveTextContent('☆');

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('isFavorite true ise dolu yıldız gösterir', () => {
    render(<StarToggle member={ayse} isFavorite onToggle={() => {}} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button')).toHaveTextContent('★');
  });
});

describe('FavoriteList (ebeveyn)', () => {
  it('başta favori yoktur ve temizle butonu görünmez', () => {
    render(<FavoriteList members={members} />);
    expect(screen.getByRole('heading', { name: 'Favori yok' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Favorileri temizle' })).not.toBeInTheDocument();
  });

  it('yıldıza tıklayınca sayı artar, tekrar tıklayınca azalır', async () => {
    render(<FavoriteList members={members} />);
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(screen.getByRole('heading', { name: '1 favori' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' })).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(screen.getByRole('button', { name: 'Mehmet Demir favori' }));
    expect(screen.getByRole('heading', { name: '2 favori' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(screen.getByRole('heading', { name: '1 favori' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('“Favorileri temizle” bütün yıldızları sıfırlar', async () => {
    render(<FavoriteList members={members} />);
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    await userEvent.click(screen.getByRole('button', { name: 'Mehmet Demir favori' }));

    await userEvent.click(screen.getByRole('button', { name: 'Favorileri temizle' }));
    expect(screen.getByRole('heading', { name: 'Favori yok' })).toBeInTheDocument();
    for (const button of screen.getAllByRole('button')) {
      expect(button).toHaveAttribute('aria-pressed', 'false');
    }
    expect(screen.queryByRole('button', { name: 'Favorileri temizle' })).not.toBeInTheDocument();
  });
});
