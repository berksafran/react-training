/**
 * Favori işlemleri çoğaldıkça (ekle/çıkar, hepsini temizle, bir departmanın hepsini favorile)
 * her biri için ayrı bir fonksiyon yazmak yerine hepsini tek bir saf fonksiyonda toplayabiliriz:
 * reducer. Eski state ve bir eylem (action) alır, yeni state'i döndürür.
 *
 * TODO:
 * 1. favoritesReducer'ı yazın. Gelen diziye dokunmayın, her zaman yeni bir dizi döndürün.
 *    - toggle: id listede varsa çıkar, yoksa sona ekle
 *    - clear: boş liste
 *    - favorite-all: verilen id'lerden listede olmayanları sona ekle (tekrar yok)
 * 2. switch'in sonunda 1. gündeki `never` kontrolü: yeni bir eylem eklenip unutulursa derleyici uyarsın.
 * 3. FavoritesBoard.tsx'teki useState'i ve üç fonksiyonu useReducer ile değiştirin.
 *
 * Testler React'siz, yalnızca bu fonksiyon üzerinde çalışıyor: saf bir fonksiyonu test etmek bu kadar kolay.
 */
export type FavoritesAction =
  { type: 'toggle'; id: string } | { type: 'clear' } | { type: 'favorite-all'; ids: string[] };

export function favoritesReducer(state: string[], _action: FavoritesAction): string[] {
  return state;
}
