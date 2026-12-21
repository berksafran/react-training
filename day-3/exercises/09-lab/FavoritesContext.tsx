import type { ReactNode } from 'react';

/**
 * Kontrol noktası 4: favoriler Context'te.
 *
 * Şu an favoriler TeamDirectory'nin state'inde ve kartlara props ile gidiyor. Detay paneline de bir
 * favori butonu ekleyeceğiz; kartla panel aynı favorileri göstermeli.
 *
 * TODO:
 * 1. 05-context'teki gibi: ids, isFavorite ve toggle sunan bir Context, onu sağlayan FavoritesProvider
 *    ve Provider dışında "useFavorites, FavoritesProvider içinde kullanılmalı" hatası veren useFavorites.
 *    main.tsx ve testler uygulamayı zaten FavoritesProvider ile sarıyor.
 * 2. TeamDirectory favori state'ini bıraksın, başlıktaki sayıyı useFavorites'ten okusun.
 * 3. MemberCard favori props'larını bıraksın, useFavorites kullansın (tip testi cp4-favorites.test-d.ts).
 * 4. MemberDetail'e bir buton: "Favorilere ekle" / "Favorilerden çıkar", aria-pressed ile.
 *
 * Testler: `npm run day3 -- cp4`.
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
