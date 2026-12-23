import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FavoriteButton } from './FavoriteButton';
import { MemberProfile } from './MemberProfile';

// Bir dosyanın Client Component olup olmadığını ilk satırı söyler.
const source = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');
const isClient = (file: string) => /^\s*['"]use client['"]/.test(source(file));

describe('03-server-client: sınırı doğru çizmek', () => {
  it('profil bir Server Component: use client yok', () => {
    expect(isClient('./MemberProfile.tsx')).toBe(false);
  });

  it('FavoriteButton bir Client Component', () => {
    expect(isClient('./FavoriteButton.tsx')).toBe(true);
  });

  it('profil async: üyeyi kendisi okur ve gösterir', async () => {
    const profile = MemberProfile({ id: 'm03' });
    expect(profile).toBeInstanceOf(Promise);

    render(await profile);
    expect(screen.getByRole('heading', { name: 'Zeynep Kaya' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Yetenekler' })).toBeInTheDocument();
  });

  it('favori butonu profilin içinde çalışır', async () => {
    render(await MemberProfile({ id: 'm03' }));
    const button = screen.getByRole('button', { name: /Favori/ });

    expect(button).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
  });

  it('FavoriteButton tek başına da kullanılabilir', () => {
    render(<FavoriteButton />);
    fireEvent.click(screen.getByRole('button', { name: /Favori/ }));
    expect(screen.getByRole('button', { name: /Favorilerde/ })).toHaveAttribute('aria-pressed', 'true');
  });
});
