import { useEffect } from 'react';

export function FavoritesTitle({ count }: { count: number }) {
  // Effect'in okuduğu her reaktif değer bağımlılıklarda: count değişince başlık da değişir.
  useEffect(() => {
    document.title = `${count} favori · Ekip Dizini`;
  }, [count]);

  return null;
}
