import { fireEvent, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import MemberPage from './app/members/[id]/page';
import { MemberCard } from './app/members/MemberCard';
import { notFound, resetNavigation } from './fake-navigation';
import { renderInApp } from './test-utils';

vi.mock('./services/members', () => import('./fake-services'));
vi.mock('next/navigation', () => import('./fake-navigation'));
afterEach(resetNavigation);

const route = (id: string) => ({ params: Promise.resolve({ id }) });

describe('cp1: detay rotası', () => {
  it('karttaki isim üyenin detay sayfasına bağlanır', () => {
    renderInApp(<MemberCard member={team[0]!} />);

    expect(screen.getByRole('link', { name: 'Ayşe Yılmaz' })).toHaveAttribute('href', '/members/m01');
  });

  it('detay sayfası üyeyi gösterir', async () => {
    renderInApp(await MemberPage(route('m01')));

    expect(screen.getByRole('heading', { level: 1, name: 'Ayşe Yılmaz' })).toBeInTheDocument();
    expect(screen.getByText('Kıdemli Frontend Geliştirici · Frontend')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'ayse.yilmaz@example.com' })).toHaveAttribute(
      'href',
      'mailto:ayse.yilmaz@example.com',
    );
    expect(within(screen.getByRole('list', { name: 'Yetenekler' })).getByText('React')).toBeInTheDocument();
  });

  it('üyenin projelerini listeler', async () => {
    renderInApp(await MemberPage(route('m01')));
    const projects = within(screen.getByRole('list', { name: 'Projeler' })).getAllByRole('listitem');

    expect(projects.map((item) => item.textContent)).toEqual([
      'Ekip Dizini · Teknik Sorumlu',
      'Tasarım Sistemi · Katkıda Bulunan',
    ]);
  });

  it('projesi olmayan üyede bunu söyler', async () => {
    renderInApp(await MemberPage(route('m06')));

    expect(screen.getByText('Henüz proje yok.')).toBeInTheDocument();
  });

  it('detay sayfasında favori butonu ve listeye dönüş var', async () => {
    renderInApp(await MemberPage(route('m01')));
    fireEvent.click(screen.getByRole('button', { name: 'Favorilere ekle' }));

    expect(screen.getByRole('button', { name: 'Favorilerden çıkar' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('link', { name: 'Ekibe dön' })).toHaveAttribute('href', '/members');
  });

  it('olmayan bir üye için notFound çağrılır', async () => {
    await expect(MemberPage(route('m99'))).rejects.toThrow('NEXT_NOT_FOUND');
    expect(notFound).toHaveBeenCalledOnce();
  });
});
