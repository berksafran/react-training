import { useReducer } from 'react';
import type { Member } from '../../../shared/team';
import { favoritesReducer } from './favoritesReducer';

export function FavoritesBoard({ members }: { members: Member[] }) {
  // Bileşen artık "nasıl" değil "ne" olduğunu söylüyor: dispatch({ type: 'clear' }).
  const [favoriteIds, dispatch] = useReducer(favoritesReducer, []);

  return (
    <section aria-label="Favoriler">
      <p role="status">{favoriteIds.length} favori</p>
      <button type="button" onClick={() => dispatch({ type: 'favorite-all', ids: members.map((member) => member.id) })}>
        Hepsini favorile
      </button>
      <button type="button" onClick={() => dispatch({ type: 'clear' })} disabled={favoriteIds.length === 0}>
        Favorileri temizle
      </button>
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            <button
              type="button"
              aria-pressed={favoriteIds.includes(member.id)}
              aria-label={`${member.name} favori`}
              onClick={() => dispatch({ type: 'toggle', id: member.id })}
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
