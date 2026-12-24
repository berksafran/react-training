import type { Member } from '../../../shared/team';
import { useFavorites } from './FavoritesContext';

export function MemberCard({ member }: { member: Member }) {
  const { isFavorite, toggle } = useFavorites();
  const favorite = isFavorite(member.id);

  return (
    <article aria-label={member.name}>
      <h3>{member.name}</h3>
      <button
        type="button"
        aria-pressed={favorite}
        aria-label={`${member.name} favori`}
        onClick={() => toggle(member.id)}
      >
        {favorite ? '★' : '☆'}
      </button>
    </article>
  );
}
