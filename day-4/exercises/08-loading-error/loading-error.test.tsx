import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import MemberNotFound from './app/members/[id]/not-found';
import MembersError from './app/members/error';
import Loading from './app/members/loading';

const isClient = (file: string) => /^\s*['"]use client['"]/.test(readFileSync(new URL(file, import.meta.url), 'utf8'));

describe('08-loading-error: bekleme, hata ve bulunamadı', () => {
  it('loading: ekran okuyucuya ekibin yüklendiğini söyler', () => {
    render(<Loading />);

    expect(screen.getByRole('status')).toHaveTextContent('Ekip yükleniyor');
  });

  it('loading: 6 kart iskeleti gösterir, ekran okuyucudan gizli', () => {
    render(<Loading />);
    const skeleton = screen.getByRole('status').querySelector('ul[aria-hidden="true"]');

    expect(skeleton?.querySelectorAll('li')).toHaveLength(6);
  });

  it('error: bir Client Component', () => {
    expect(isClient('./app/members/error.tsx')).toBe(true);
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
