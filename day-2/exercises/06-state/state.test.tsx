import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { team, type Member } from '../../shared/team';
import { FavoriteButton } from './FavoriteButton';
import { MemberDetails } from './MemberDetails';

const ayse = team.find((m) => m.id === 'm01') as Member;

describe('FavoriteButton', () => {
  it('tıklayınca favori olur, tekrar tıklayınca çıkar', async () => {
    render(<FavoriteButton name="Ayşe Yılmaz" />);
    const button = screen.getByRole('button', { name: 'Ayşe Yılmaz favori' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveTextContent('☆');

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveTextContent('★');

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('her değişiklikte onChange’e yeni değeri verir', async () => {
    const onChange = vi.fn();
    render(<FavoriteButton name="Ayşe Yılmaz" onChange={onChange} />);
    const button = screen.getByRole('button');
    await userEvent.click(button);
    await userEvent.click(button);
    expect(onChange.mock.calls).toEqual([[true], [false]]);
  });

  it('her buton kendi state’ini tutar', async () => {
    render(
      <>
        <FavoriteButton name="Ayşe Yılmaz" />
        <FavoriteButton name="Mehmet Demir" />
      </>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Mehmet Demir favori' })).toHaveAttribute('aria-pressed', 'false');
  });
});

describe('MemberDetails', () => {
  it('başta kapalıdır', () => {
    render(<MemberDetails member={ayse} />);
    expect(screen.getByRole('button', { name: 'Detayları göster' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('butona basınca yetenekleri açar, tekrar basınca kapatır', async () => {
    render(<MemberDetails member={ayse} />);
    await userEvent.click(screen.getByRole('button', { name: 'Detayları göster' }));
    expect(screen.getByRole('list', { name: 'Ayşe Yılmaz yetenekleri' })).toBeVisible();
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['React', 'TypeScript', 'CSS']);
    const button = screen.getByRole('button', { name: 'Detayları gizle' });
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(button);
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
