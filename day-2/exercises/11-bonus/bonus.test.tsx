import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { InitialsAvatar } from './InitialsAvatar';
import { MotifSkeletonList, SkeletonList } from './SkeletonList';
import { ThemeSwitch } from './ThemeSwitch';

describe('SkeletonList', () => {
  it('yükleniyor olduğunu ekran okuyuculara bildirir', () => {
    render(<SkeletonList />);
    const list = screen.getByRole('list', { name: 'Ekip yükleniyor' });
    expect(list).toHaveAttribute('aria-busy', 'true');
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
  });

  it('istenen sayıda yer tutucu çizer', () => {
    render(<SkeletonList count={5} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });

  it('MotifUI sürümü her satırda MotifUI’nin Skeleton bileşenini kullanır', () => {
    const { container } = render(<MotifSkeletonList count={4} />);
    expect(screen.getByRole('list', { name: 'Ekip yükleniyor' })).toHaveAttribute('aria-busy', 'true');
    expect(container.querySelectorAll('[class*="mtf-Skeleton"]').length).toBeGreaterThanOrEqual(4);
  });
});

describe('InitialsAvatar', () => {
  it('baş harfleri gösterir ve kişinin adıyla adlandırılır', () => {
    render(<InitialsAvatar name="Çağla Şahin" department="Ürün" />);
    expect(screen.getByRole('img', { name: 'Çağla Şahin' })).toHaveTextContent('ÇŞ');
  });

  it('rengini departmanın MotifUI token’ından alır', () => {
    render(<InitialsAvatar name="Zeynep Kaya" department="Tasarım" />);
    const color = screen.getByRole('img').style.backgroundColor;
    expect(color).toMatch(/^var\(--theme-color-semantic-/);
  });
});

describe('ThemeSwitch', () => {
  // Testlerde CSS işlenmediği için ?url import'u boş gelir: bu yüzden adrese değil, bağlantının kendisine bakılıyor.
  const papyrusLink = () => document.querySelector('link[rel="stylesheet"]');

  it('başta varsayılan temadadır', () => {
    render(<ThemeSwitch />);
    expect(screen.getByRole('button', { name: 'Varsayılan' })).toHaveAttribute('aria-pressed', 'true');
    expect(papyrusLink()).toBeNull();
  });

  it('Papyrus’a geçince papyrus stil dosyasını yükler, geri dönünce kaldırır', async () => {
    render(<ThemeSwitch />);
    await userEvent.click(screen.getByRole('button', { name: 'Papyrus' }));
    expect(papyrusLink()).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Papyrus' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Varsayılan' }));
    expect(papyrusLink()).toBeNull();
  });
});
