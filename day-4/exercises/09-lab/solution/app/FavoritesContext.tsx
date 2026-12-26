'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

// 3. günün favorileri. Context ve state tarayıcıda yaşar: dosya bir Client Component.

export type Favorites = {
  ids: string[];
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => void;
};

const FavoritesContext = createContext<Favorites | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  const favorites: Favorites = {
    ids,
    isFavorite: (id) => ids.includes(id),
    toggle: (id) =>
      setIds((current) => (current.includes(id) ? current.filter((other) => other !== id) : [...current, id])),
  };

  return <FavoritesContext value={favorites}>{children}</FavoritesContext>;
}

export function useFavorites(): Favorites {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error('useFavorites, FavoritesProvider içinde kullanılmalı');
  return favorites;
}
