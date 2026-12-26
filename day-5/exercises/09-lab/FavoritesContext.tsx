import { createContext, useContext, useState, type ReactNode } from 'react';
import { saveFavorite } from './services';

export type Favorites = {
  ids: string[];
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => void;
  error: string | null;
};

const FavoritesContext = createContext<Favorites | null>(null);

/**
 * 3. kontrol noktası. Favoriler artık sunucuya kaydediliyor.
 *
 * Hata bildirimi: "Yıldıza basınca bir saniye bir şey olmuyor. Bazen de hiç dolmuyor ve nedenini
 * söylemiyor."
 *
 * TODO: useOptimistic ile yıldız tıklandığı anda dolsun. Kaydetmeyi startTransition içinde yapın;
 * sunucu hata verirse favori kendiliğinden geri dönsün ve error "Favori kaydedilemedi, tekrar deneyin."
 * olsun. Context'e iyimser listeyi verin: kart da detay paneli de aynı anda değişir.
 */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  const toggle = async (id: string) => {
    const next = !ids.includes(id);
    try {
      await saveFavorite(id, next);
      setIds((current) => (next ? [...current, id] : current.filter((other) => other !== id)));
    } catch {
      // Hata sessizce yutuluyor.
    }
  };

  const favorites: Favorites = {
    ids,
    isFavorite: (id) => ids.includes(id),
    toggle: (id) => void toggle(id),
    error: null,
  };

  return <FavoritesContext value={favorites}>{children}</FavoritesContext>;
}

export function useFavorites(): Favorites {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error('useFavorites, FavoritesProvider içinde kullanılmalı');
  return favorites;
}
