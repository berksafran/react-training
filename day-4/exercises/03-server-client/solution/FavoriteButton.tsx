'use client';

import { useState } from 'react';

// Sınırın tarayıcı tarafı: yalnızca bu küçük bileşenin kodu tarayıcıya gider.
export function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button type="button" aria-pressed={isFavorite} onClick={() => setIsFavorite(!isFavorite)}>
      {isFavorite ? '★ Favorilerde' : '☆ Favorilere ekle'}
    </button>
  );
}
