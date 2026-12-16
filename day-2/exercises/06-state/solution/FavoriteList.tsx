import { useState } from 'react';
import type { Member } from '../../../shared/team';
import { StarToggle } from './StarToggle';

export function FavoriteList({ members }: { members: Member[] }) {
  // State ortak ataya çıkarıldı: hem yıldızlar hem sayaç hem de temizle butonu aynı listeyi okur.
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const toggle = (id: string) => {
    setFavoriteIds((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));
  };

  return (
    <section aria-label="Favoriler">
      <h2>{favoriteIds.length > 0 ? `${favoriteIds.length} favori` : 'Favori yok'}</h2>
      {favoriteIds.length > 0 && (
        <button type="button" onClick={() => setFavoriteIds([])}>
          Favorileri temizle
        </button>
      )}
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            {member.name} <StarToggle member={member} isFavorite={favoriteIds.includes(member.id)} onToggle={toggle} />
          </li>
        ))}
      </ul>
    </section>
  );
}
