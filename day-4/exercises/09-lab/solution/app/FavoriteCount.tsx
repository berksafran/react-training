'use client';

import { useFavorites } from './FavoritesContext';

export function FavoriteCount() {
  const { ids } = useFavorites();
  return <p className="favorite-count">★ {ids.length} favori</p>;
}
