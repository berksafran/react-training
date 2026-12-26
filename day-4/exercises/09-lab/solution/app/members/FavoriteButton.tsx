'use client';

import { useFavorites } from '../FavoritesContext';

type FavoriteButtonProps = {
  memberId: string;
  memberName: string;
  /** Kartta yalnızca yıldız, detay sayfasında yazılı buton. */
  variant?: 'icon' | 'text';
};

// Sınırın tarayıcı tarafı. Sunucudan yalnızca metin alıyor: id ve isim serileştirilebilir.
export function FavoriteButton({ memberId, memberName, variant = 'icon' }: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorites();
  const favorite = isFavorite(memberId);

  if (variant === 'text') {
    return (
      <button type="button" className="favorite-text" aria-pressed={favorite} onClick={() => toggle(memberId)}>
        {favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      </button>
    );
  }

  return (
    <button
      type="button"
      className="favorite-icon"
      aria-pressed={favorite}
      aria-label={`${memberName} favori`}
      onClick={() => toggle(memberId)}
    >
      {favorite ? '★' : '☆'}
    </button>
  );
}
