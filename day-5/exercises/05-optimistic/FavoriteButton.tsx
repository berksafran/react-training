import { useState } from 'react';

type FavoriteButtonProps = {
  name: string;
  initialFavorite: boolean;
  /** Yeni değeri sunucuya kaydeder. Sunucu hata verirse Promise reddedilir. */
  save: (isFavorite: boolean) => Promise<void>;
};

/**
 * Hata bildirimi: "Yıldıza basınca bir saniye hiçbir şey olmuyor, iki kez basıyorum. Bazen de hiç
 * dolmuyor ve nedenini söylemiyor."
 *
 * Düğme sunucunun cevabını bekleyip ancak ondan sonra yıldızı dolduruyor. Hata olursa sessizce yutuyor.
 *
 * TODO: useOptimistic ile yıldız tıklandığı anda dolsun. Sunucuya kaydetme işini startTransition
 * içinde yapın: işlem bitene kadar iyimser değer görünür, hata olursa kendiliğinden eski değere döner.
 * Hata olunca role="alert" ile "Kaydedilemedi, tekrar deneyin." yazın.
 */
export function FavoriteButton({ name, initialFavorite, save }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(initialFavorite);
  const [isSaving, setIsSaving] = useState(false);

  const toggle = async () => {
    setIsSaving(true);
    try {
      await save(!isFavorite);
      setIsFavorite(!isFavorite);
    } catch {
      // Hata sessizce yutuluyor: kullanıcı neden dolmadığını bilmiyor.
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        aria-pressed={isFavorite}
        aria-label={`${name} favori`}
        disabled={isSaving}
        onClick={toggle}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </div>
  );
}
