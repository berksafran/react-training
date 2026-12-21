import { FavoriteCount } from './FavoriteCount';

export function Header({ favoriteCount }: { favoriteCount: number }) {
  return (
    <header>
      <h1>Ekip Dizini</h1>
      <FavoriteCount count={favoriteCount} />
    </header>
  );
}
