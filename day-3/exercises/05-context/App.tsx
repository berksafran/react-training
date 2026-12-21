import { useState } from 'react';
import type { Member } from '../../shared/team';
import { Layout } from './Layout';

export function App({ members }: { members: Member[] }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const toggleFavorite = (id: string) =>
    setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));

  return <Layout members={members} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />;
}
