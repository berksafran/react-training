import { useFavorites } from './FavoritesContext';

export function FavoriteCount() {
  const { ids } = useFavorites();
  return <p role="status">{ids.length} favori</p>;
}
