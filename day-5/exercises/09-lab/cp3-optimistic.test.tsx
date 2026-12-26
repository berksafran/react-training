import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import { click, controlServer, renderDirectory } from './test-utils';

vi.mock('./services');

const [ayse] = team;
const star = () => screen.getByRole('button', { name: `${ayse!.name} favori` });

// Her test başlattığı kaydetme işlemini bitirerek kapanır: React bekleyen işlemleri birbirine bağlar.
describe('Kontrol noktası 3: useOptimistic', () => {
  it('yıldız tıklandığı anda dolar, sunucuyu beklemez', async () => {
    await renderDirectory();
    const server = controlServer();
    await click(star());
    expect(star()).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('1 favori')).toBeInTheDocument();
    await server.favoriteSucceeds();
  });

  it('sunucu onaylayınca dolu kalır', async () => {
    await renderDirectory();
    const server = controlServer();
    await click(star());
    await server.favoriteSucceeds();
    expect(star()).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('sunucu hata verirse yıldız geri döner ve uyarı görünür', async () => {
    await renderDirectory();
    const server = controlServer();
    await click(star());
    await server.favoriteFails();
    expect(star()).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('alert')).toHaveTextContent('Favori kaydedilemedi, tekrar deneyin.');
  });

  it('detay panelinden eklenen favori kartta da hemen görünür', async () => {
    await renderDirectory();
    await click(screen.getByRole('button', { name: ayse!.name }));
    const panel = screen.getByRole('region', { name: 'Seçili üye' });
    const server = controlServer();
    await click(within(panel).getByRole('button', { name: 'Favorilere ekle' }));
    expect(star()).toHaveAttribute('aria-pressed', 'true');
    expect(within(panel).getByRole('button', { name: 'Favorilerden çıkar' })).toBeInTheDocument();
    await server.favoriteSucceeds();
  });
});
