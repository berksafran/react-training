import { useEffect } from 'react';

/**
 * Hata bildirimi: "Sekme başlığı ilk açılışta doğru, ama favori ekleyince değişmiyor."
 *
 * TODO: Effect, bağımlılık listesinde yazan değerler değişince yeniden çalışır. Bu effect hangi
 * değeri okuyor, listede ne yazıyor? `npm run day3:lint` de aynı şeyi söylüyor.
 */
export function FavoritesTitle({ count }: { count: number }) {
  useEffect(() => {
    document.title = `${count} favori · Ekip Dizini`;
  }, []);

  return null;
}
