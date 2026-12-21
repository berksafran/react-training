import { useState } from 'react';
import type { Member } from '../../shared/team';

export function FavoritesBoard({ members }: { members: Member[] }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const toggle = (id: string) =>
    setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
  const clear = () => setFavoriteIds([]);
  const favoriteAll = () =>
    setFavoriteIds((ids) => [...ids, ...members.map((member) => member.id).filter((id) => !ids.includes(id))]);

  return (
    <section aria-label="Favoriler">
      <p role="status">{favoriteIds.length} favori</p>
      <button type="button" onClick={favoriteAll}>
        Hepsini favorile
      </button>
      <button type="button" onClick={clear} disabled={favoriteIds.length === 0}>
        Favorileri temizle
      </button>
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            <button
              type="button"
              aria-pressed={favoriteIds.includes(member.id)}
              aria-label={`${member.name} favori`}
              onClick={() => toggle(member.id)}
            >
              {favoriteIds.includes(member.id) ? '★' : '☆'}
            </button>{' '}
            {member.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
