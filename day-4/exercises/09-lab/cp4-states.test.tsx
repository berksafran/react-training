import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import MemberNotFound from './app/members/[id]/not-found';
import MembersError from './app/members/error';
import Loading from './app/members/loading';
import { isClientComponent } from './test-utils';

// Bu üç dosya henüz yok: app/members/loading.tsx, app/members/error.tsx ve app/members/[id]/not-found.tsx.
// Onları siz oluşturacaksınız (08-loading-error'daki gibi). Oluşana kadar bu test dosyası açılmaz.

describe('cp4: bekleme, hata ve bulunamadı', () => {
  it('loading: ekran okuyucuya ekibin yüklendiğini söyler, 6 kart iskeleti gösterir', () => {
    render(<Loading />);
    const status = screen.getByRole('status');

    expect(status).toHaveTextContent('Ekip yükleniyor');
    expect(status.querySelectorAll('ul[aria-hidden="true"] li')).toHaveLength(6);
  });

  it('error: bir Client Component', () => {
    expect(isClientComponent('./app/members/error.tsx')).toBe(true);
  });

  it('error: anlaşılır bir mesaj gösterir, teknik ayrıntıyı göstermez', () => {
    render(<MembersError error={new Error('fetch failed: ECONNREFUSED 127.0.0.1:4000')} retry={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Ekip yüklenemedi' })).toBeInTheDocument();
    expect(screen.queryByText(/ECONNREFUSED/)).not.toBeInTheDocument();
  });

  it('error: “Tekrar dene” sayfayı yeniden ister', () => {
    const retry = vi.fn();
    render(<MembersError error={new Error('500')} retry={retry} />);
    fireEvent.click(screen.getByRole('button', { name: 'Tekrar dene' }));

    expect(retry).toHaveBeenCalledOnce();
  });

  it('not-found: başlık ve listeye dönüş', () => {
    render(<MemberNotFound />);

    expect(screen.getByRole('heading', { name: 'Üye bulunamadı' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ekibe dön' })).toHaveAttribute('href', '/members');
  });
});
