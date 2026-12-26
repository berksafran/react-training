import { render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import type { ReactNode } from 'react';
import { FavoritesProvider } from './app/FavoritesContext';

/** Kök layout'taki gibi FavoritesProvider içinde çizer. */
export function renderInApp(ui: ReactNode) {
  return render(ui, { wrapper: FavoritesProvider });
}

/** Dosya 'use client' ile mi başlıyor? Yol bu klasöre göre: './app/members/page.tsx' */
export function isClientComponent(file: string) {
  return /^\s*['"]use client['"]/.test(readFileSync(new URL(file, import.meta.url), 'utf8'));
}
