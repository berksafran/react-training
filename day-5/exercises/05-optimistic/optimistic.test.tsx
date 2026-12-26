import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FavoriteButton } from './FavoriteButton';

/**
 * Sunucunun cevabını verir, sonra bir zamanlayıcı turu bekler: işlem bitince React iyimser değeri
 * hemen değil, bir sonraki turda bırakır.
 */
async function answer(settle: () => void) {
  await act(async () => settle());
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

/** Sunucuyu testin kontrol ettiği bir Promise ile taklit eder: cevabın ne zaman geleceğine test karar verir. */
function fakeServer() {
  let finish: { resolve: () => void; reject: (error: Error) => void } | undefined;
  const save = vi.fn(
    () =>
      new Promise<void>((resolve, reject) => {
        finish = { resolve, reject };
      }),
  );
  return {
    save,
    succeed: () => answer(() => finish?.resolve()),
    fail: () => answer(() => finish?.reject(new Error('500'))),
  };
}

const star = () => screen.getByRole('button', { name: 'Ayşe Yılmaz favori' });

describe('FavoriteButton', () => {
  it('tıklayınca yıldız hemen dolar, sunucunun cevabını beklemez', async () => {
    const server = fakeServer();
    render(<FavoriteButton name="Ayşe Yılmaz" initialFavorite={false} save={server.save} />);
    fireEvent.click(star());
    expect(server.save).toHaveBeenCalledWith(true);
    expect(star()).toHaveAttribute('aria-pressed', 'true');
    // Her test işlemi bitirerek kapanır: React bekleyen bütün işlemleri birbirine bağlar, yarım kalan
    // bir işlem sonraki testin iyimser değerini de bekletir.
    await server.succeed();
  });

  it('sunucu onaylayınca yıldız dolu kalır', async () => {
    const server = fakeServer();
    render(<FavoriteButton name="Ayşe Yılmaz" initialFavorite={false} save={server.save} />);
    fireEvent.click(star());
    await server.succeed();
    expect(star()).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('sunucu hata verirse yıldız eski haline döner ve hata mesajı görünür', async () => {
    const server = fakeServer();
    render(<FavoriteButton name="Ayşe Yılmaz" initialFavorite={false} save={server.save} />);
    fireEvent.click(star());
    await server.fail();
    expect(star()).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('alert')).toHaveTextContent('Kaydedilemedi, tekrar deneyin.');
  });

  it('favoriden çıkarmak da aynı şekilde çalışır', async () => {
    const server = fakeServer();
    render(<FavoriteButton name="Ayşe Yılmaz" initialFavorite save={server.save} />);
    fireEvent.click(star());
    expect(server.save).toHaveBeenCalledWith(false);
    expect(star()).toHaveAttribute('aria-pressed', 'false');
    await server.succeed();
    expect(star()).toHaveAttribute('aria-pressed', 'false');
  });
});
