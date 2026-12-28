import { startTransition, useOptimistic, useState } from 'react';

type FavoriteButtonProps = {
  name: string;
  initialFavorite: boolean;
  /** Yeni değeri sunucuya kaydeder. Sunucu hata verirse Promise reddedilir. */
  save: (isFavorite: boolean) => Promise<void>;
};

export function FavoriteButton({ name, initialFavorite, save }: FavoriteButtonProps) {
  // Sunucunun onayladığı değer.
  const [isFavorite, setIsFavorite] = useState(initialFavorite);
  // İşlem sürerken gösterilen değer; işlem bitince kendiliğinden isFavorite'e döner.
  const [optimisticFavorite, setOptimisticFavorite] = useOptimistic(isFavorite);
  const [error, setError] = useState<string | null>(null);

  const toggle = () => {
    const next = !optimisticFavorite;
    setError(null);
    startTransition(async () => {
      setOptimisticFavorite(next);
      try {
        await save(next);
        // await'ten sonraki güncelleme de transition'ın parçası olsun diye yeniden sarılıyor.
        startTransition(() => setIsFavorite(next));
      } catch {
        setError('Kaydedilemedi, tekrar deneyin.');
      }
    });
  };

  return (
    <div>
      <button type="button" aria-pressed={optimisticFavorite} aria-label={`${name} favori`} onClick={toggle}>
        {optimisticFavorite ? '★' : '☆'}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
