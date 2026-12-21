import type { ReactNode } from 'react';

/**
 * Favoriler şu an App'te tutuluyor ve dört katman boyunca prop olarak aşağı taşınıyor.
 * Layout, Header ve MemberList favorileri hiç kullanmıyor, yalnızca bir alttakine iletiyor.
 *
 * TODO:
 * 1. Burada bir Context kurun: favori id'leri, bir id'nin favori olup olmadığını söyleyen
 *    isFavorite ve toggle. State FavoritesProvider'ın içinde yaşasın.
 *    React 19'da Provider ayrı bir bileşen değil: <FavoritesContext value={...}>.
 * 2. useFavorites, Context'i okuyan küçük bir hook olsun. Provider dışında kullanılırsa
 *    şu hatayı fırlatsın: "useFavorites, FavoritesProvider içinde kullanılmalı"
 * 3. App favori state'ini bıraksın, uygulamayı FavoritesProvider ile sarsın.
 * 4. FavoriteCount ve MemberCard favorileri props'tan değil useFavorites'ten okusun.
 *    Aradaki bileşenlerden favori props'larını silin. Tip testi (context.test-d.ts) bunu kontrol eder.
 */
export type Favorites = {
  ids: string[];
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => void;
};

export function FavoritesProvider({ children }: { children: ReactNode }) {
  return children;
}

export function useFavorites(): Favorites {
  throw new Error('useFavorites henüz yazılmadı');
}
