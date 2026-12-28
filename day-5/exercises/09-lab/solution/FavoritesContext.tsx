import { createContext, startTransition, useContext, useOptimistic, useState, type ReactNode } from 'react';
import { saveFavorite } from './services';

export type Favorites = {
  ids: string[];
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => void;
  error: string | null;
};

const FavoritesContext = createContext<Favorites | null>(null);

type Change = { id: string; next: boolean };

const apply = (ids: string[], { id, next }: Change) => (next ? [...ids, id] : ids.filter((other) => other !== id));

export function FavoritesProvider({ children }: { children: ReactNode }) {
  // Sunucunun onayladığı liste.
  const [ids, setIds] = useState<string[]>([]);
  // İşlemler sürerken gösterilen liste; her işlem bitince kendiliğinden ids'e döner.
  const [optimisticIds, addOptimistic] = useOptimistic(ids, apply);
  const [error, setError] = useState<string | null>(null);

  const toggle = (id: string) => {
    const change = { id, next: !optimisticIds.includes(id) };
    setError(null);
    startTransition(async () => {
      addOptimistic(change);
      try {
        await saveFavorite(id, change.next);
        startTransition(() => setIds((current) => apply(current, change)));
      } catch {
        setError('Favori kaydedilemedi, tekrar deneyin.');
      }
    });
  };

  // Kart da detay paneli de iyimser listeyi okur: ikisi aynı anda değişir.
  const favorites: Favorites = {
    ids: optimisticIds,
    isFavorite: (id) => optimisticIds.includes(id),
    toggle,
    error,
  };

  return <FavoritesContext value={favorites}>{children}</FavoritesContext>;
}

export function useFavorites(): Favorites {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error('useFavorites, FavoritesProvider içinde kullanılmalı');
  return favorites;
}
