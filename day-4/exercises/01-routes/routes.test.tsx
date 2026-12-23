import { render, screen } from '@testing-library/react';
import { notFound } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import MemberPage from './app/members/[id]/page';
import MembersPage from './app/members/page';

// Testlerde Next çalışmıyor. notFound'un yerine, çağrıldığını kaydeden ve gerçeği gibi akışı kesen bir sahtesi var.
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));

// Next, sayfaya adresin parçalarını böyle verir: /members/m05 → { id: 'm05' }.
const route = (id: string) => ({ params: Promise.resolve({ id }) });

describe('01-routes: liste ve detay sayfası', () => {
  it('liste her üyeyi kendi detay sayfasına bağlar', async () => {
    render(await MembersPage());

    expect(screen.getAllByRole('link')).toHaveLength(20);
    expect(screen.getByRole('link', { name: 'Ayşe Yılmaz' })).toHaveAttribute('href', '/members/m01');
    expect(screen.getByRole('link', { name: 'Ece Tunç' })).toHaveAttribute('href', '/members/m20');
  });

  it('detay sayfası adresteki üyeyi gösterir', async () => {
    render(await MemberPage(route('m05')));

    expect(screen.getByRole('heading', { level: 1, name: 'İlker Öztürk' })).toBeInTheDocument();
    expect(screen.getByText(/Frontend Takım Lideri/)).toBeInTheDocument();
  });

  it('detay sayfasından listeye dönülebilir', async () => {
    render(await MemberPage(route('m01')));

    expect(screen.getByRole('link', { name: 'Ekibe dön' })).toHaveAttribute('href', '/members');
  });

  it('olmayan bir üye için notFound çağrılır', async () => {
    await expect(MemberPage(route('m99'))).rejects.toThrow('NEXT_NOT_FOUND');
    expect(notFound).toHaveBeenCalledOnce();
  });
});
