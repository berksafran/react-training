import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import { RequestView } from './RequestView';
import { TeamSummary } from './TeamSummary';

const allActive = team.filter((m) => m.isActive);

describe('TeamSummary', () => {
  it('favori yoksa ekrana 0 yazmaz', () => {
    render(<TeamSummary members={allActive} favoriteIds={[]} />);
    expect(screen.queryByText('0')).not.toBeInTheDocument();
    expect(screen.queryByText(/favori/)).not.toBeInTheDocument();
    // İki "0" yan yana gelince tek bir "00" metni olur ve yukarıdaki sorgu onu bulamaz: bölgenin tüm metni kontrol edilir.
    expect(screen.getByRole('region', { name: 'Ekip özeti' })).toHaveTextContent(/^\d+ kişi$/);
  });

  it('favori varsa sayısını yazar', () => {
    render(<TeamSummary members={team} favoriteIds={['m01', 'm02', 'm03']} />);
    expect(screen.getByText('3 favori')).toBeInTheDocument();
  });

  it('herkes aktifse pasif satırını ve 0’ı göstermez', () => {
    render(<TeamSummary members={allActive} favoriteIds={['m01']} />);
    expect(screen.queryByText('0')).not.toBeInTheDocument();
    expect(screen.queryByText(/pasif/)).not.toBeInTheDocument();
  });

  it('pasif kişi varsa sayısını yazar', () => {
    render(<TeamSummary members={team} favoriteIds={[]} />);
    expect(screen.getByText('3 kişi pasif')).toBeInTheDocument();
  });
});

describe('RequestView', () => {
  it('idle durumunda hiçbir şey çizmez', () => {
    const { container } = render(<RequestView state={{ status: 'idle' }} onRetry={() => {}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('yüklenirken durum mesajı gösterir', () => {
    render(<RequestView state={{ status: 'loading' }} onRetry={() => {}} />);
    expect(screen.getByRole('status')).toHaveTextContent('Yükleniyor…');
  });

  it('hata mesajını gösterir ve "Tekrar dene" onRetry’ı çağırır', async () => {
    const onRetry = vi.fn();
    render(<RequestView state={{ status: 'error', message: 'Sunucuya ulaşılamadı' }} onRetry={onRetry} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Sunucuya ulaşılamadı');
    await userEvent.click(screen.getByRole('button', { name: 'Tekrar dene' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('liste boşsa boş durumu gösterir', () => {
    render(<RequestView state={{ status: 'success', data: [] }} onRetry={() => {}} />);
    expect(screen.getByText('Henüz ekip üyesi yok.')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('veri geldiyse her kişiyi listeler', () => {
    render(<RequestView state={{ status: 'success', data: team.slice(0, 2) }} onRetry={() => {}} />);
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Ayşe Yılmaz', 'Mehmet Demir']);
  });
});
